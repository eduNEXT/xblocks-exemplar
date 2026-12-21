import { ResponsiveContext } from '@openedx/paragon';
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
