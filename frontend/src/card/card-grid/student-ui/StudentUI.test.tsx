import { ResponsiveContext } from '@openedx/paragon';
import { act, fireEvent } from '@testing-library/react';
import { render, screen } from '@opencraft/xblock-react-utils/testing';
import type { XBlockRuntime } from '@opencraft/xblock-react-utils';
import { describe, it, expect, vi } from 'vitest';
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
  it('compacts short content and preserves the existing layout for denser text', () => {
    const measure = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        const height = this.classList.contains('complex-card-body-content')
          ? 300
          : 0;
        return {
          width: 400,
          height,
          top: 0,
          left: 0,
          bottom: height,
          right: 400,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      });
    try {
      const data = makeInitData({
        cards: [
          {
            ...mockCards[0],
            secondaryContent: {
              kind: 'IMAGE',
              location: '/photo.svg',
              altText: 'Artwork',
              size: '1/3',
            },
          },
        ],
      });
      const { container, rerender } = render(
        <StudentUI runtime={mockRuntime} initData={data} />,
      );
      const card = container.querySelector('.complex-card') as HTMLElement;
      expect(card).toHaveStyle({ minHeight: '450px' });
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBeCloseTo(150, 2);
      rerender(
        <StudentUI
          runtime={mockRuntime}
          initData={{
            ...data,
            cards: [
              {
                ...data.cards[0],
                secondaryContent: {
                  kind: 'IMAGE',
                  location: '/photo.svg',
                  altText: 'Artwork',
                  size: '2/3',
                },
              },
            ],
          }}
        />,
      );
      expect(card).toHaveStyle({ minHeight: '800px' });
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(500);
    } finally {
      measure.mockRestore();
    }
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
      name: 'moderate one-third',
      size: '1/3',
      text: 200,
      width: 400,
      height: '300px',
      panel: 100,
    },
    {
      name: 'moderate two-thirds',
      size: '2/3',
      text: 200,
      width: 400,
      height: '600px',
      panel: 400,
    },
    {
      name: 'reference boundary',
      size: '2/3',
      text: 256,
      width: 384,
      height: '768px',
      panel: 512,
    },
    {
      name: 'dense text',
      size: '2/3',
      text: 300,
      width: 400,
      height: '800px',
      panel: 500,
    },
    {
      name: 'long one-third',
      size: '1/3',
      text: 1000,
      width: 400,
      height: '1200px',
      panel: 200,
    },
    {
      name: 'long two-thirds',
      size: '2/3',
      text: 1000,
      width: 400,
      height: '1200px',
      panel: 200,
    },
  ] as const)(
    'adapts $name without imposing the reference height',
    ({ size, text, width, height, panel }) => {
      const measure = vi
        .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
        .mockImplementation(function (this: HTMLElement) {
          const naturalHeight = this.classList.contains(
            'complex-card-body-content',
          )
            ? text
            : 0;
          return {
            width,
            height: naturalHeight,
            top: 0,
            left: 0,
            bottom: naturalHeight,
            right: width,
            x: 0,
            y: 0,
            toJSON: () => ({}),
          };
        });
      try {
        const { container } = render(
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({
              cards: [
                {
                  ...mockCards[0],
                  secondaryContent: {
                    kind: 'IMAGE',
                    location: '/photo.svg',
                    altText: 'Artwork',
                    size,
                  },
                },
              ],
            })}
          />,
        );
        const card = container.querySelector('.complex-card') as HTMLElement;
        expect(card).toHaveStyle({ minHeight: height });
        expect(
          parseFloat(card.style.getPropertyValue('--card-image-height')),
        ).toBe(panel);
      } finally {
        measure.mockRestore();
      }
    },
  );

  it('uses a compact shared frame even when a neighbour has a tall portrait source', () => {
    const textHeights: Record<string, number> = { Alpha: 500, Beta: 300 };
    const imageHeights: Record<string, number> = {
      Landscape: 200,
      Portrait: 800,
    };
    const measure = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        const title =
          this.closest('.complex-card')?.querySelector('.pgn__card-header')
            ?.textContent ?? '';
        const height = this.classList.contains('complex-card-body-content')
          ? textHeights[title]
          : 0;
        return {
          width: 400,
          height,
          top: 0,
          left: 0,
          bottom: height,
          right: 400,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      });
    const naturalWidth = vi
      .spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get')
      .mockReturnValue(400);
    const naturalHeight = vi
      .spyOn(HTMLImageElement.prototype, 'naturalHeight', 'get')
      .mockImplementation(function (this: HTMLImageElement) {
        return imageHeights[this.alt];
      });
    try {
      const data = makeInitData({
        cards: [
          {
            id: 1,
            name: 'Alpha',
            title: 'Alpha',
            secondaryContent: {
              kind: 'IMAGE',
              location: '/landscape.svg',
              altText: 'Landscape',
              size: '1/3',
            },
          },
          {
            id: 2,
            name: 'Beta',
            title: 'Beta',
            secondaryContent: {
              kind: 'IMAGE',
              location: '/portrait.svg',
              altText: 'Portrait',
              size: '2/3',
            },
          },
        ],
      });
      const { container } = render(
        <StudentUI runtime={mockRuntime} initData={data} />,
      );
      const cards = container.querySelectorAll<HTMLElement>('.complex-card');
      expect(cards[0]).toHaveStyle({ minHeight: '800px' });
      expect(cards[1]).toHaveStyle({ minHeight: '800px' });
      expect(
        parseFloat(cards[0].style.getPropertyValue('--card-image-height')),
      ).toBeCloseTo(266.6667, 2);
      expect(
        parseFloat(cards[1].style.getPropertyValue('--card-image-height')),
      ).toBe(500);
    } finally {
      measure.mockRestore();
      naturalWidth.mockRestore();
      naturalHeight.mockRestore();
    }
  });

  it('keeps the frame after image loading, responds to content and width changes, and cleans up', () => {
    let width = 400;
    let textHeight = 300;
    let sourceHeight = 400;
    const measure = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        const height = this.classList.contains('complex-card-body-content')
          ? textHeight
          : 0;
        return {
          width,
          height,
          top: 0,
          left: 0,
          bottom: height,
          right: width,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      });
    const naturalWidth = vi
      .spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get')
      .mockReturnValue(800);
    const naturalHeight = vi
      .spyOn(HTMLImageElement.prototype, 'naturalHeight', 'get')
      .mockImplementation(() => sourceHeight);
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
    try {
      const data = makeInitData({
        cards: [
          {
            ...mockCards[0],
            secondaryContent: {
              kind: 'IMAGE',
              location: '/photo.svg',
              altText: 'Artwork',
              size: '2/3',
            },
          },
        ],
      });
      const { container, rerender } = render(
        <StudentUI runtime={mockRuntime} initData={data} />,
      );
      const card = container.querySelector('.complex-card') as HTMLElement;
      const observer = observers.find((o) =>
        o.targets.some((t) =>
          t.classList.contains('complex-card-body-content'),
        ),
      )!;
      expect(card).toHaveStyle({ minHeight: '800px' });
      sourceHeight = 1600;
      fireEvent.load(screen.getByAltText('Artwork'));
      expect(card).toHaveStyle({ minHeight: '800px' });
      textHeight = 1000;
      act(() => observer.update());
      expect(card).toHaveStyle({ minHeight: '1200px' });
      expect(
        parseFloat(card.style.getPropertyValue('--card-image-height')),
      ).toBe(200);
      width = 200;
      act(() => observer.update());
      expect(card).toHaveStyle({ minHeight: '1100px' });
      width = 400;
      textHeight = 300;
      sourceHeight = 400;
      act(() => observer.update());
      expect(card).toHaveStyle({ minHeight: '800px' });
      rerender(
        <StudentUI
          runtime={mockRuntime}
          initData={{ ...data, orientation: 'HORIZONTAL' }}
        />,
      );
      expect(observer.disconnect).toHaveBeenCalledOnce();
      expect(card.style.minHeight).toBe('');
      expect(card.style.getPropertyValue('--card-image-height')).toBe('');
    } finally {
      measure.mockRestore();
      naturalWidth.mockRestore();
      naturalHeight.mockRestore();
      vi.unstubAllGlobals();
    }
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
      expect(screen.getByText('Readable text')).toBeVisible();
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
