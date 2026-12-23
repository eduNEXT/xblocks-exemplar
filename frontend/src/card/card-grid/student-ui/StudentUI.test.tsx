import { ResponsiveContext } from '@openedx/paragon';
import { act, fireEvent } from '@testing-library/react';
import { render, screen } from '@opencraft/xblock-react-utils/testing';
import type { XBlockRuntime } from '@opencraft/xblock-react-utils';
import { describe, it, expect, vi, afterEach } from 'vitest';
import StudentUI from './StudentUI';
import type { CardData, ImageData } from '@/card/common/types';
import type { InitData } from '@/card/card-grid/types';

const mockRuntime: XBlockRuntime = { handlerUrl: vi.fn(), notify: vi.fn() };

const mockCards: Array<CardData> = [
  {
    id: 1,
    name: 'Card 1',
    title: 'Card 1',
    secondaryContent: {
      kind: 'IMAGE',
      location: '/photo.jpg',
      altText: 'Photo',
    },
  },
  {
    id: 2,
    name: 'Card 2',
    title: 'Card 2',
    secondaryContent: {
      kind: 'RICH_LIST',
      items: [
        { icon: 'help', title: 'Hello', description: 'Testing Rich List' },
      ],
    },
  },
  {
    id: 3,
    name: 'Card 3',
    title: 'Card 3',
    secondaryContent: {
      kind: 'HOVER_LIST',
      items: [
        {
          description: 'Original',
          hoverContent: 'Hover Content',
          icon: 'thinking',
        },
      ],
    },
  },
];

const makeInitData = (overrides: Partial<InitData> = {}): InitData => ({
  cards: mockCards,
  displayName: 'My Card Grid',
  description: 'Test description',
  orientation: 'VERTICAL',
  backgroundColor: '#ffffff',
  footerDescription: 'Footer goes here',
  ...overrides,
});

describe('Card Grid StudentUI', () => {
  describe('vertical image sizing', () => {
    type Measurements = Record<
      string,
      { width: number; textHeight: number; top: number }
    >;

    const imageCard = (id: number, size: ImageData['size']): CardData => ({
      id,
      name: `Card ${id}`,
      title: `Card ${id}`,
      secondaryContent: {
        kind: 'IMAGE',
        location: '/photo.svg',
        altText: `Artwork ${id}`,
        size,
      },
    });

    // JSDOM has no layout. Supply only the card width, natural content height
    // and visual-row position that the browser would measure.
    function mockMeasurements(measurements: Measurements) {
      vi.spyOn(
        HTMLElement.prototype,
        'getBoundingClientRect',
      ).mockImplementation(function (this: HTMLElement) {
        const card =
          this.closest('.complex-card') ?? this.querySelector('.complex-card');
        if (!card) return new DOMRect();
        const title = card.querySelector(
          '.pgn__card-header-title-md',
        )!.textContent!;
        const { width, textHeight, top } = measurements[title];
        const height = this.classList.contains('complex-card-body-content')
          ? textHeight
          : 0;
        return new DOMRect(0, top, width, height);
      });
    }

    function captureResizeObservers() {
      const observers: Array<{
        targets: Element[];
        update: () => void;
        disconnect: ReturnType<typeof vi.fn>;
      }> = [];
      vi.stubGlobal(
        'ResizeObserver',
        class {
          targets: Element[] = [];
          disconnect = vi.fn();
          unobserve() {}
          constructor(public update: () => void) {
            observers.push(this);
          }
          observe(target: Element) {
            this.targets.push(target);
          }
        },
      );
      return observers;
    }

    afterEach(() => {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    });

    it.each([
      {
        name: 'brief one-third',
        size: '1/3',
        text: 80,
        width: 400,
        height: '120px',
        panel: 40,
      },
      {
        name: 'brief two-thirds',
        size: '2/3',
        text: 80,
        width: 400,
        height: '240px',
        panel: 160,
      },
      {
        name: 'exact reference boundary',
        size: '2/3',
        text: 256,
        width: 384,
        height: '768px',
        panel: 512,
      },
    ] as const)('sizes $name', ({ size, text, width, height, panel }) => {
      mockMeasurements({ 'Card 1': { width, textHeight: text, top: 0 } });
      const { container } = render(
        <StudentUI
          runtime={mockRuntime}
          initData={makeInitData({ cards: [imageCard(1, size)] })}
        />,
      );
      const card = container.querySelector<HTMLElement>('.complex-card')!;
      expect(card.style.minHeight).toBe(height);
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(panel);
    });

    it('keeps rows independent and regroups cards after reflow', () => {
      const measurements = {
        'Card 1': { width: 400, textHeight: 80, top: 0 },
        'Card 2': { width: 400, textHeight: 80, top: 0 },
        'Card 3': { width: 400, textHeight: 1000, top: 272 },
      };
      mockMeasurements(measurements);
      const observers = captureResizeObservers();
      const { container } = render(
        <StudentUI
          runtime={mockRuntime}
          initData={makeInitData({
            cards: [
              imageCard(1, '1/3'),
              imageCard(2, '2/3'),
              imageCard(3, '2/3'),
            ],
          })}
        />,
      );
      const cards = [
        ...container.querySelectorAll<HTMLElement>('.complex-card'),
      ];
      expect(cards.map((c) => c.style.minHeight)).toEqual([
        '240px',
        '240px',
        '1200px',
      ]);
      expect(
        cards.map((c) =>
          parseFloat(c.style.getPropertyValue('--card-image-height')),
        ),
      ).toEqual([80, 160, 200]);

      measurements['Card 2'].top = 1232;
      measurements['Card 3'].top = 0;
      const row = container.querySelector('.card-grid-cards-row')!;
      act(() => observers.find((o) => o.targets.includes(row))!.update());
      expect(cards.map((c) => c.style.minHeight)).toEqual([
        '1200px',
        '240px',
        '1200px',
      ]);
    });

    it('updates sizing after edits, loading and resizing, then cleans up', () => {
      const measurements = {
        'Card 1': { width: 400, textHeight: 300, top: 0 },
      };
      mockMeasurements(measurements);
      let sourceHeight = 400;
      vi.spyOn(
        HTMLImageElement.prototype,
        'naturalWidth',
        'get',
      ).mockReturnValue(800);
      vi.spyOn(
        HTMLImageElement.prototype,
        'naturalHeight',
        'get',
      ).mockImplementation(() => sourceHeight);
      const observers = captureResizeObservers();
      const { container, rerender } = render(
        <StudentUI
          runtime={mockRuntime}
          initData={makeInitData({ cards: [imageCard(1, '1/3')] })}
        />,
      );
      const card = container.querySelector<HTMLElement>('.complex-card')!;
      expect(card.style.minHeight).toBe('450px');
      rerender(
        <StudentUI
          runtime={mockRuntime}
          initData={makeInitData({ cards: [imageCard(1, '2/3')] })}
        />,
      );
      expect(card.style.minHeight).toBe('800px');
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(500);
      const row = container.querySelector('.card-grid-cards-row')!;
      const observer = observers.filter((o) => o.targets.includes(row)).at(-1)!;

      sourceHeight = 1600;
      fireEvent.load(screen.getByAltText('Artwork 1'));
      expect(card.style.minHeight).toBe('800px');
      measurements['Card 1'].textHeight = 1000;
      act(() => observer.update());
      expect(card.style.minHeight).toBe('1200px');
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(200);
      measurements['Card 1'].width = 200;
      act(() => observer.update());
      expect(card.style.minHeight).toBe('1100px');
      measurements['Card 1'].width = 400;
      measurements['Card 1'].textHeight = 300;
      act(() => observer.update());
      expect(card.style.minHeight).toBe('800px');
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(500);

      rerender(
        <StudentUI
          runtime={mockRuntime}
          initData={makeInitData({
            orientation: 'HORIZONTAL',
            cards: [imageCard(1, '2/3')],
          })}
        />,
      );
      expect(observer.disconnect).toHaveBeenCalledOnce();
      expect(card.style.minHeight).toBe('');
      expect(card.style.getPropertyValue('--card-image-height')).toBe('');
    });
  });

  it.each([
    {
      name: 'omitted default',
      imageFields: {},
      orientation: 'VERTICAL',
      width: 1440,
      sized: true,
      twoThirds: false,
    },
    {
      name: 'explicit one-third',
      imageFields: { size: '1/3' },
      orientation: 'VERTICAL',
      width: 1440,
      sized: true,
      twoThirds: false,
    },
    {
      name: 'two-thirds on mobile',
      imageFields: { size: '2/3' },
      orientation: 'VERTICAL',
      width: 390,
      sized: true,
      twoThirds: true,
    },
    {
      name: 'horizontal stacked on mobile',
      imageFields: { size: '2/3' },
      orientation: 'HORIZONTAL',
      width: 390,
      sized: false,
      twoThirds: false,
    },
    {
      name: 'background',
      imageFields: { size: '2/3', useAsBackground: true },
      orientation: 'VERTICAL',
      width: 1440,
      sized: false,
      twoThirds: false,
    },
  ] as const)(
    'scopes vertical image sizing for $name',
    ({ imageFields, orientation, width, sized, twoThirds }) => {
      const cards: CardData[] = [
        {
          id: 1,
          name: 'Photo',
          title: 'Readable text',
          secondaryContent: {
            kind: 'IMAGE',
            location: '/photo.svg',
            altText: 'Artwork',
            ...imageFields,
          },
        },
      ];
      const { container } = render(
        <ResponsiveContext.Provider value={{ width }}>
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({ cards, orientation })}
          />
        </ResponsiveContext.Provider>,
      );
      const card = container.querySelector('.complex-card')!;
      expect(card.classList.contains('complex-card--sized-image')).toBe(sized);
      expect(card.classList.contains('complex-card--image-two-thirds')).toBe(
        twoThirds,
      );
    },
  );

  it.each([
    {
      name: 'legacy image',
      imageFields: {},
      expectedDocumentPosition: Node.DOCUMENT_POSITION_FOLLOWING,
      expectedEndMarkers: 0,
    },
    {
      name: 'Start image',
      imageFields: { position: 'start' },
      expectedDocumentPosition: Node.DOCUMENT_POSITION_FOLLOWING,
      expectedEndMarkers: 0,
    },
    {
      name: 'End image',
      imageFields: { position: 'end' },
      expectedDocumentPosition: Node.DOCUMENT_POSITION_PRECEDING,
      expectedEndMarkers: 1,
    },
  ] as const)(
    'keeps $name placement through layout and viewport changes',
    ({ imageFields, expectedDocumentPosition, expectedEndMarkers }) => {
      const cards: CardData[] = [
        {
          id: 1,
          name: 'Photo',
          title: 'Card text',
          secondaryContent: {
            kind: 'IMAGE',
            location: '/photo.jpg',
            altText: 'Landscape',
            ...imageFields,
          },
        },
      ];
      const ui = (orientation: InitData['orientation'], width: number) => (
        <ResponsiveContext.Provider value={{ width }}>
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({ cards, orientation })}
          />
        </ResponsiveContext.Provider>
      );
      const { container, rerender } = render(ui('VERTICAL', 1440));
      const checkLayout = (expectedOrientation: 'vertical' | 'horizontal') => {
        const image = screen.getByRole('img', { name: 'Landscape' });
        const body = container.querySelector('.complex-card-body')!;
        expect(image.compareDocumentPosition(body)).toBe(
          expectedDocumentPosition,
        );
        expect(image.parentElement).toHaveClass(expectedOrientation);
        expect(
          container.querySelectorAll('.complex-card--image-end'),
        ).toHaveLength(expectedEndMarkers);
      };
      checkLayout('vertical');
      rerender(ui('HORIZONTAL', 1440));
      checkLayout('horizontal');
      rerender(ui('HORIZONTAL', 767));
      checkLayout('vertical');
      rerender(ui('HORIZONTAL', 768));
      checkLayout('horizontal');
      rerender(ui('VERTICAL', 1440));
      checkLayout('vertical');
    },
  );

  it.each(['VERTICAL', 'HORIZONTAL'] as const)(
    'ignores End placement in %s background mode and restores it on exit',
    (orientation) => {
      const imageContent: ImageData = {
        kind: 'IMAGE',
        location: 'https://picsum.photos/600/400',
        altText: 'Landscape',
        position: 'end',
        useAsBackground: true,
      };
      const imageCard: CardData = {
        id: 1,
        name: 'Background photo',
        title: 'Card text',
        secondaryContent: imageContent,
      };
      const ui = (card: CardData) => (
        <ResponsiveContext.Provider value={{ width: 1440 }}>
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({ cards: [card], orientation })}
          />
        </ResponsiveContext.Provider>
      );
      const { container, rerender } = render(ui(imageCard));
      const card = container.querySelector('.complex-card')!;
      expect(card).toHaveClass('complex-card--image-background');
      expect(card).toHaveStyle(
        '--ccblk-card-background-image: url("https://picsum.photos/600/400")',
      );
      expect(card).not.toHaveClass('complex-card--image-end');
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
      expect(screen.getByText('Card text')).toBeInTheDocument();

      rerender(
        ui({
          ...imageCard,
          secondaryContent: {
            ...imageContent,
            useAsBackground: false,
          },
        }),
      );
      const image = screen.getByRole('img', { name: 'Landscape' });
      const body = container.querySelector('.complex-card-body')!;
      expect(card).not.toHaveClass('complex-card--image-background');
      expect(card).toHaveClass('complex-card--image-end');
      expect(image.compareDocumentPosition(body)).toBe(
        Node.DOCUMENT_POSITION_PRECEDING,
      );
      expect(screen.getAllByText('Card text')).toHaveLength(1);
    },
  );

  it.each([
    ['VERTICAL', undefined, false],
    ['VERTICAL', 'start', true],
    ['HORIZONTAL', 'start', true],
  ] as const)(
    'orders every highlight for %s / %s',
    (orientation, highlightPosition, first) => {
      const highlights = [4, 5].map(
        (id): CardData => ({
          id,
          name: 'Card ' + id,
          title: 'Body ' + id,
          secondaryContent: {
            kind: 'CONTENT_HIGHLIGHT',
            title: 'Detail ' + id,
            subtitle: '',
            description: '',
          },
        }),
      );
      const initData = makeInitData({
        cards: [...highlights, mockCards[1]],
        orientation,
        highlightPosition,
      });
      const { container } = render(
        <StudentUI runtime={mockRuntime} initData={initData} />,
      );
      expect(
        container.querySelector('.card-grid-xblock--highlight-start') !== null,
      ).toBe(first);
      for (const { id } of highlights) {
        const body = screen.getByText('Body ' + id);
        const detail = screen.getByText('Detail ' + id);
        expect(body.compareDocumentPosition(detail)).toBe(
          first
            ? Node.DOCUMENT_POSITION_PRECEDING
            : Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(
        screen
          .getByText('Card 2')
          .compareDocumentPosition(screen.getByText('Hello')),
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    },
  );

  it('marks highlights and updates the vertical layout scope when orientation changes', () => {
    const highlight: CardData = {
      id: 4,
      name: 'Highlight card',
      title: 'Highlight card',
      secondaryContent: {
        kind: 'CONTENT_HIGHLIGHT',
        title: 'Highlighted detail',
        subtitle: '',
        description: '',
      },
    };
    const initData = makeInitData({ cards: [...mockCards, highlight] });
    const { container, rerender } = render(
      <StudentUI runtime={mockRuntime} initData={initData} />,
    );
    expect(container.querySelector('.card-grid-xblock')).toHaveClass(
      'card-grid-xblock--vertical',
    );
    const highlightColumns = container.querySelectorAll(
      '.card-grid-card-column--highlight',
    );
    expect(highlightColumns).toHaveLength(1);
    expect(highlightColumns[0]).toContainElement(
      screen.getByText('Highlighted detail'),
    );
    rerender(
      <StudentUI
        runtime={mockRuntime}
        initData={{ ...initData, orientation: 'HORIZONTAL' }}
      />,
    );
    expect(container.querySelector('.card-grid-xblock')).not.toHaveClass(
      'card-grid-xblock--vertical',
    );
    expect(screen.getByText('Highlighted detail')).toBeInTheDocument();
  });

  it('renders the description', () => {
    render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({
          description: 'My test description for render.',
        })}
      />,
    );
    expect(
      screen.getByText('My test description for render.'),
    ).toBeInTheDocument();
  });

  it('renders one card per card in initData', () => {
    render(<StudentUI runtime={mockRuntime} initData={makeInitData()} />);
    expect(screen.getAllByText(/Card \d/)).toHaveLength(3);
  });

  it('renders the footer description', () => {
    render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ footerDescription: 'A helpful footer' })}
      />,
    );
    expect(screen.getByText('A helpful footer')).toBeInTheDocument();
  });

  it('sets the configured background color on the outer container', () => {
    const { container } = render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ backgroundColor: '#12FF23' })}
      />,
    );
    const wrapper = container.querySelector('.card-grid-xblock');
    expect(wrapper).toHaveStyle('background-color: rgb(18, 255, 35);');
  });

  it('uses three-column (lg) sizing for a VERTICAL layout', () => {
    const { container } = render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ orientation: 'VERTICAL' })}
      />,
    );
    expect(container.querySelectorAll('.col-lg-4').length).toBeGreaterThan(0);
    expect(container.querySelector('.col-lg-6')).not.toBeInTheDocument();
  });

  it('uses two-column (lg) sizing for a HORIZONTAL layout', () => {
    const { container } = render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ orientation: 'HORIZONTAL' })}
      />,
    );
    expect(container.querySelectorAll('.col-lg-6').length).toBeGreaterThan(0);
    expect(container.querySelector('.col-lg-4')).not.toBeInTheDocument();
  });

  it.each([
    {
      authoredOrientation: 'HORIZONTAL',
      viewportWidth: 1200,
      expectedContainedImage: true,
      expectedHorizontalLayout: true,
    },
    {
      authoredOrientation: 'HORIZONTAL',
      viewportWidth: 390,
      expectedContainedImage: true,
      expectedHorizontalLayout: false,
    },
    {
      authoredOrientation: 'VERTICAL',
      viewportWidth: 1200,
      expectedContainedImage: false,
      expectedHorizontalLayout: false,
    },
    {
      authoredOrientation: 'VERTICAL',
      viewportWidth: 390,
      expectedContainedImage: false,
      expectedHorizontalLayout: false,
    },
  ] as const)(
    'preserves image fitting for $authoredOrientation cards at $viewportWidth px',
    ({
      authoredOrientation,
      viewportWidth,
      expectedContainedImage,
      expectedHorizontalLayout,
    }) => {
      const { container } = render(
        <ResponsiveContext.Provider value={{ width: viewportWidth }}>
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({ orientation: authoredOrientation })}
          />
        </ResponsiveContext.Provider>,
      );
      const card = container.querySelector('.complex-card')!;
      expect(card.classList.contains('complex-card--contained-image')).toBe(
        expectedContainedImage,
      );
      expect(card.classList.contains('horizontal')).toBe(
        expectedHorizontalLayout,
      );
    },
  );

  it('renders no cards when the cards array is empty', () => {
    render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ cards: [] })}
      />,
    );
    expect(screen.queryAllByText(/Card \d/)).toHaveLength(0);
  });

  it('renders without error when displayName and footerDescription are empty', () => {
    render(
      <StudentUI
        runtime={mockRuntime}
        initData={makeInitData({ displayName: '', footerDescription: '' })}
      />,
    );
    expect(screen.getAllByText(/Card \d/)).toHaveLength(3);
  });
});
