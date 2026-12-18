import { render, screen } from '@opencraft/xblock-react-utils/testing';
import {
  RuntimeContext,
  saveStudioBlock,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import type { ReactElement } from 'react';
import userEvent from '@testing-library/user-event';
import { within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import StudioUI from './StudioUI';
import type { InitData } from '@/card/card-carousel/types';
import { XBlockConfigContext } from '@/lib/context';
import type { XBlockConfig } from '@/types';

vi.mock('@opencraft/xblock-react-utils', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@opencraft/xblock-react-utils')>();
  return { ...actual, saveStudioBlock: vi.fn() };
});

const mockRuntime: XBlockRuntime = {
  handlerUrl: vi.fn(
    (_element: Element | null, handler: string) => `/${handler}`,
  ),
  notify: vi.fn(),
};

const defaultInitData: InitData = {
  cards: [],
  displayName: 'Carousel Editor',
};

const defaultConfig = {
  enable_json_editing: true,
} as XBlockConfig;

const renderWithConfig = (
  ui: ReactElement,
  config: XBlockConfig | null = defaultConfig,
) =>
  render(
    <RuntimeContext.Provider
      value={{ runtime: mockRuntime, element: document.createElement('div') }}
    >
      <XBlockConfigContext.Provider value={config}>
        {ui}
      </XBlockConfigContext.Provider>
    </RuntimeContext.Provider>,
  );

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Studio UI', () => {
  it.each([
    {
      name: 'legacy default',
      placement: {},
      expectedInitialPosition: 'start',
      selectedPosition: 'end',
    },
    {
      name: 'saved End',
      placement: { imagePosition: 'end' },
      expectedInitialPosition: 'end',
      selectedPosition: 'start',
    },
  ] as const)(
    'loads $name and saves a carousel-wide choice',
    async ({ placement, expectedInitialPosition, selectedPosition }) => {
      const user = userEvent.setup();
      const initData: InitData = { ...defaultInitData, ...placement };
      renderWithConfig(<StudioUI initData={initData} />);
      await user.click(screen.getByRole('tab', { name: 'Settings' }));
      const selector = screen.getByRole('combobox', { name: 'Image position' });
      expect(selector).toHaveValue(expectedInitialPosition);
      expect(
        within(selector)
          .getAllByRole('option')
          .map((option) => option.textContent),
      ).toEqual(['Start', 'End']);
      await user.selectOptions(selector, selectedPosition);
      await user.click(screen.getByRole('tab', { name: 'Content' }));
      await user.click(screen.getByRole('button', { name: /Add Card/i }));
      await user.click(screen.getByRole('tab', { name: 'Settings' }));
      expect(
        screen.getByRole('combobox', { name: 'Image position' }),
      ).toHaveValue(selectedPosition);
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(saveStudioBlock).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            imagePosition: selectedPosition,
            cards: expect.any(Array),
          }),
        }),
      );
    },
  );

  it('retains carousel placement across background and orientation changes', async () => {
    const user = userEvent.setup();
    renderWithConfig(
      <StudioUI
        initData={{
          ...defaultInitData,
          imagePosition: 'end',
          cards: [
            {
              id: 1,
              name: 'Photo',
              title: 'Photo',
              orientation: 'HORIZONTAL',
              secondaryContent: {
                kind: 'IMAGE',
                location: '/photo.jpg',
                altText: 'Photo',
              },
            },
          ],
        }}
      />,
    );
    await user.click(
      screen.getByRole('checkbox', { name: 'Use image as card background' }),
    );
    await user.click(screen.getByRole('button', { name: /Vertical Card/ }));
    await user.click(screen.getByRole('tab', { name: 'Settings' }));
    expect(
      screen.getByRole('combobox', { name: 'Image position' }),
    ).toHaveValue('end');
    await user.click(screen.getByRole('tab', { name: 'Content' }));
    await user.click(
      screen.getByRole('checkbox', { name: 'Use image as card background' }),
    );
    await user.click(screen.getByRole('button', { name: /Horizontal Card/ }));
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(saveStudioBlock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          imagePosition: 'end',
          cards: [
            expect.objectContaining({
              orientation: 'HORIZONTAL',
              secondaryContent: expect.objectContaining({
                useAsBackground: false,
              }),
            }),
          ],
        }),
      }),
    );
  });

  it('does not offer Grid image placement in the Carousel editor', () => {
    renderWithConfig(
      <StudioUI
        initData={{
          ...defaultInitData,
          cards: [
            {
              id: 1,
              name: 'Photo',
              title: 'Photo',
              orientation: 'HORIZONTAL',
              secondaryContent: {
                kind: 'IMAGE',
                location: '/photo.jpg',
                altText: 'Landscape',
                position: 'end',
              },
            },
          ],
        }}
      />,
    );
    expect(
      screen.getByRole('checkbox', { name: 'Use image as card background' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('combobox', { name: 'Image position' }),
    ).not.toBeInTheDocument();
  });

  it('shows the Content tab with the carousel editor by default', () => {
    renderWithConfig(<StudioUI initData={defaultInitData} />);

    expect(
      screen.getByRole('heading', { name: 'Carousel Editor' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Content' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    expect(screen.getByRole('tab', { name: 'JSON' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    expect(
      screen.getByRole('button', { name: /Add Card/i }),
    ).toBeInTheDocument();
  });

  it('renders a filled, correctly labelled panel for every tab', () => {
    renderWithConfig(<StudioUI initData={defaultInitData} />);

    const panels = Array.from(
      document.querySelectorAll<HTMLElement>('[role="tabpanel"]'),
    );
    expect(panels).toHaveLength(3);
    panels.forEach((panel) => {
      expect(panel).not.toBeEmptyDOMElement();

      const labelledBy = panel.getAttribute('aria-labelledby');
      expect(labelledBy).toBeTruthy();

      const tab = document.getElementById(labelledBy as string);
      expect(tab).not.toBeNull();
      expect(tab).toHaveAttribute('aria-controls', panel.id);
    });

    const visiblePanel = screen.getByRole('tabpanel', { name: 'Content' });
    expect(
      within(visiblePanel).getByRole('button', { name: /Add Card/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  });

  it('supports arrow-key navigation between tabs', async () => {
    const user = userEvent.setup();
    renderWithConfig(<StudioUI initData={defaultInitData} />);

    const contentTab = screen.getByRole('tab', { name: 'Content' });
    contentTab.focus();
    await user.keyboard('{ArrowRight}');

    const settingsTab = screen.getByRole('tab', { name: 'Settings' });
    expect(settingsTab).toHaveAttribute('aria-selected', 'true');
    expect(settingsTab).toHaveFocus();
  });

  it('shows the carousel settings in the Settings tab', async () => {
    const user = userEvent.setup();
    renderWithConfig(<StudioUI initData={defaultInitData} />);

    await user.click(screen.getByRole('tab', { name: 'Settings' }));

    expect(screen.getByRole('textbox', { name: 'Display Name' })).toHaveValue(
      'Carousel Editor',
    );
    expect(screen.getByText('Background Color')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Add Card/i }),
    ).not.toBeInTheDocument();
  });

  it('keeps display name changes in sync with the Settings tab', async () => {
    const user = userEvent.setup();
    renderWithConfig(<StudioUI initData={defaultInitData} />);

    await user.click(screen.getByRole('button', { name: 'Edit display name' }));
    const titleInput = screen.getByRole('textbox', { name: 'Display name' });
    await user.clear(titleInput);
    await user.type(titleInput, 'Renamed Carousel{Enter}');

    await user.click(screen.getByRole('tab', { name: 'Settings' }));
    expect(screen.getByRole('textbox', { name: 'Display Name' })).toHaveValue(
      'Renamed Carousel',
    );
  });

  it('adds new cards using the fixed horizontal default orientation', async () => {
    const user = userEvent.setup();
    renderWithConfig(
      <StudioUI
        initData={{
          displayName: 'Legacy',
          cards: [
            {
              id: 1,
              name: 'Old card',
              title: '',
              orientation: 'VERTICAL',
              secondaryContent: null,
            },
          ],
        }}
      />,
    );
    expect(screen.getByRole('button', { name: /Vertical Card/ })).toHaveClass(
      'btn-outline-success',
    );
    await user.click(screen.getByRole('button', { name: /Horizontal Card/ }));
    await user.click(screen.getByRole('button', { name: /Add Card/i }));
    expect(screen.getByRole('button', { name: /Horizontal Card/ })).toHaveClass(
      'btn-outline-success',
    );
    await user.click(screen.getByText('Old card'));
    expect(screen.getByRole('button', { name: /Horizontal Card/ })).toHaveClass(
      'btn-outline-success',
    );
  });

  it('saves per-card orientation without root orientation', async () => {
    const user = userEvent.setup();
    const card = {
      id: 1,
      name: 'Legacy',
      title: '',
      orientation: 'VERTICAL' as const,
      secondaryContent: null,
    };
    renderWithConfig(
      <StudioUI
        initData={{
          displayName: 'Legacy',
          cards: [card],
        }}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(saveStudioBlock).toHaveBeenCalledWith(
      expect.objectContaining({
        saveUrl: '/studio_save',
        data: {
          displayName: 'Legacy',
          cards: [card],
        },
      }),
    );
    expect(card.orientation).toBe('VERTICAL');
  });

  it.each([
    { text: 'Scenario', icon: '' },
    { text: '', icon: 'book' },
  ])(
    'saves an eyebrow with text $text and icon $icon',
    async ({ text, icon }) => {
      const user = userEvent.setup();
      renderWithConfig(
        <StudioUI
          initData={{
            ...defaultInitData,
            cards: [
              {
                id: 1,
                name: 'Hiring panel',
                title: 'The panel',
                orientation: 'HORIZONTAL',
                secondaryContent: { kind: 'TEXT_ONLY' },
                eyebrow: { text, icon },
              },
            ],
          }}
        />,
      );

      await user.click(screen.getByRole('button', { name: 'Save' }));

      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(saveStudioBlock).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            cards: [expect.objectContaining({ eyebrow: { text, icon } })],
          }),
        }),
      );
    },
  );

  it('selects an eyebrow icon and saves both fields, then removes the eyebrow', async () => {
    const user = userEvent.setup();
    renderWithConfig(
      <StudioUI
        initData={{
          ...defaultInitData,
          cards: [
            {
              id: 1,
              name: 'Card #1',
              title: 'The panel',
              orientation: 'HORIZONTAL',
              secondaryContent: { kind: 'TEXT_ONLY' },
            },
          ],
        }}
      />,
    );

    const textInput = screen.getByRole('textbox', { name: 'Eyebrow text' });
    await user.type(textInput, 'Scenario');
    await user.click(screen.getByRole('button', { name: 'Eyebrow icon' }));
    const book = screen.getByRole('button', { name: 'book' });
    expect(book).toHaveAttribute('aria-pressed', 'false');
    await user.click(book);
    expect(
      screen.getByRole('button', { name: 'Eyebrow icon' }),
    ).toHaveAccessibleDescription('Selected icon: book');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(saveStudioBlock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          cards: [
            expect.objectContaining({
              eyebrow: { text: 'Scenario', icon: 'book' },
            }),
          ],
        }),
      }),
    );

    await user.click(screen.getByRole('button', { name: 'Remove icon' }));
    expect(textInput).toHaveValue('Scenario');
    expect(
      screen.getByRole('button', { name: 'Eyebrow icon' }),
    ).not.toHaveAccessibleDescription();
    await user.click(screen.getByRole('button', { name: 'Remove eyebrow' }));
    expect(textInput).toHaveValue('');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(vi.mocked(saveStudioBlock).mock.lastCall?.[0].data).toEqual({
      ...defaultInitData,
      cards: [
        {
          id: 1,
          name: 'Card #1',
          title: 'The panel',
          orientation: 'HORIZONTAL',
          secondaryContent: { kind: 'TEXT_ONLY' },
        },
      ],
    });
  });

  it('gives the first placeholder card the fixed horizontal orientation', () => {
    renderWithConfig(<StudioUI initData={defaultInitData} />);
    expect(screen.getByRole('button', { name: /Horizontal Card/ })).toHaveClass(
      'btn-outline-success',
    );
    expect(defaultInitData.cards).toEqual([]);
  });

  it('hides the JSON tab when JSON editing is disabled', () => {
    renderWithConfig(<StudioUI initData={defaultInitData} />, {
      enable_json_editing: false,
    } as XBlockConfig);

    expect(screen.getByRole('tab', { name: 'Content' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'JSON' })).not.toBeInTheDocument();
    expect(document.querySelectorAll('[role="tabpanel"]')).toHaveLength(2);
  });

  it('hides the JSON tab when no config is provided', () => {
    renderWithConfig(<StudioUI initData={defaultInitData} />, null);

    expect(screen.queryByRole('tab', { name: 'JSON' })).not.toBeInTheDocument();
  });
});
