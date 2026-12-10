import { ResponsiveContext } from '@openedx/paragon';
import { render, screen } from '@opencraft/xblock-react-utils/testing';
import type { XBlockRuntime } from '@opencraft/xblock-react-utils';
import { describe, it, expect, vi } from 'vitest';
import StudentUI from './StudentUI';
import { type CardData } from '@/card/common/types';
import type { InitData } from '@/card/card-grid/types';

const mockRuntime: XBlockRuntime = { handlerUrl: vi.fn(), notify: vi.fn() };

const mockCards: Array<CardData> = [
  {
    id: 1,
    name: 'Card 1',
    title: 'Card 1',
    secondaryContent: { kind: 'IMAGE', location: '', altText: '' },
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

describe('StudentUI', () => {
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
    const marked = container.querySelectorAll(
      '.card-grid-card-column--highlight',
    );
    expect(marked).toHaveLength(1);
    expect(marked[0]).toContainElement(screen.getByText('Highlighted detail'));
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
    ['HORIZONTAL', 1200, true, true],
    ['HORIZONTAL', 390, true, false],
    ['VERTICAL', 1200, false, false],
    ['VERTICAL', 390, false, false],
  ] as const)(
    'preserves the %s image policy at %s px',
    (orientation, width, contained, horizontal) => {
      const { container } = render(
        <ResponsiveContext.Provider value={{ width }}>
          <StudentUI
            runtime={mockRuntime}
            initData={makeInitData({ orientation })}
          />
        </ResponsiveContext.Provider>,
      );
      const card = container.querySelector('.complex-card')!;
      expect(card.classList.contains('complex-card--contained-image')).toBe(
        contained,
      );
      expect(card.classList.contains('horizontal')).toBe(horizontal);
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
