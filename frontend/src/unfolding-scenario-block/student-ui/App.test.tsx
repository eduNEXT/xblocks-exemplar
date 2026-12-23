import { vi, describe, expect, it, afterEach, beforeEach } from 'vitest';
import { render, waitFor } from '@opencraft/xblock-react-utils/testing';
import { App } from './App.tsx';
import type { Data } from '../apiTypes.ts';
import userEvent from '@testing-library/user-event';
import { ResponsiveContext } from '@openedx/paragon';

// example viewport widths for each of the breakpoints
const DESKTOP_WIDTH = 1600;
const TABLET_WIDTH = 970;
const MOBILE_WIDTH = 450;

describe('App intro view', () => {
  const makeData = (
    colorVariant?: Data['scenarioData']['colorVariant'],
  ): Data => ({
    displayName: '',
    scenarioData: {
      name: '',
      introduction: {
        heading: 'Intro',
        description: 'The introduction to this unfolding scenario',
        imageURL: 'https://picsum.photos/id/82/300',
      },
      scenarios: [
        {
          heading: 'Scenario 1',
          description: 'The first scenario in the sequence.',
          instructionTitle: 'What you need to do',
          instructionDescription: 'Choose one of the options below.',
          prompt: 'What would you do next?',
          options: [
            { value: 'Do this', feedback: 'Not quite.', type: 'Incorrect' },
            {
              value: 'Do that',
              feedback: "That's right!",
              type: 'Correct',
            },
          ],
        },
        {
          heading: 'Scenario 2',
          description: 'The second scenario in the sequence.',
          instructionTitle: 'What you need to do',
          instructionDescription: 'Choose one of the options below.',
          prompt: 'What would you do next?',
          options: [
            { value: 'Do this', feedback: 'Not quite.', type: 'Incorrect' },
            {
              value: 'Do that',
              feedback: "That's right!",
              type: 'Correct',
            },
          ],
        },
      ],
      outcome: {
        heading: 'The outcome',
        description: 'Just an example outcome.',
        displaySelectedOptions: false,
      },
      interactionType: 'Explore',
      colorVariant,
    },
  });

  /** Stored data can hold ids the current theme no longer ships. */
  const storedVariant = (id: string) =>
    id as Data['scenarioData']['colorVariant'];

  const wrapperFor = (colorVariant?: Data['scenarioData']['colorVariant']) => {
    const { container } = render(
      <App usageId="example-usage-id" data={makeData(colorVariant)} />,
    );
    return container.querySelector<HTMLElement>(
      '.xblock-unfolding-scenario-wrapper',
    );
  };
  it('applies the stored palette as a class on the wrapper', () => {
    // Colour values live in palettes.scss; the markup only names the palette.
    expect(wrapperFor('primary-lake')).toHaveClass('us-palette-primary-lake');
  });

  // Data from an older backend can still hold no palette, or one the theme
  // has dropped; the block is never left without one.
  it.each([undefined, storedVariant(''), storedVariant('primary-retired')])(
    'falls back to the default palette for colorVariant=%s',
    (colorVariant) => {
      const wrapper = wrapperFor(colorVariant);

      expect(wrapper).toHaveClass(
        'xblock-unfolding-scenario-wrapper',
        'us-palette-primary-navy',
      );
    },
  );

  it('renders the intro launch view', () => {
    const screen = render(<App usageId="example-usage-id" data={makeData()} />);
    screen.getByText(/introduction to this unfolding scenario/);
    screen.getByText(/Launch/);
  });
});

describe('App fullscreen activity view', () => {
  const exampleSelectOneWithSummaryData: Data = {
    displayName: '',
    scenarioData: {
      name: '',
      introduction: {
        heading: 'Intro',
        description: 'The introduction to this unfolding scenario',
        imageURL: 'https://picsum.photos/id/82/300',
      },
      scenarios: [
        {
          heading: 'Scenario 1',
          description: 'The first scenario in the sequence.',
          instructionTitle: 'What you need to do',
          instructionDescription: 'Choose one of the options below.',
          prompt: 'What would you do next?',
          options: [
            {
              value: 'first scenario, first option',
              feedback: 'Not quite.',
              type: 'Incorrect',
            },
            {
              value: 'first scenario, second option',
              feedback: "That's right!",
              type: 'Correct',
            },
          ],
        },
        {
          heading: 'Scenario 2',
          description: 'The second scenario in the sequence.',
          instructionTitle: 'What you need to do',
          instructionDescription: 'Choose one of the options below.',
          prompt: 'What would you do next?',
          options: [
            {
              value: 'second scenario, first option',
              feedback: 'Not quite.',
              type: 'Incorrect',
            },
            {
              value: 'second scenario, second option',
              feedback: "That's right!",
              type: 'Correct',
            },
          ],
        },
      ],
      outcome: {
        heading: 'The outcome',
        description: 'Just an example outcome.',
        displaySelectedOptions: true,
      },
      interactionType: 'SelectOne',
      colorVariant: undefined,
    },
  };

  beforeEach(() => {
    // set the magic string that determines when the app launches as the fullscreen activity
    vi.spyOn(window, 'location', 'get').mockReturnValue({
      ...window.location,
      search: '?unfolding-scenario-modal=1',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([TABLET_WIDTH, DESKTOP_WIDTH])(
    // test for tablet and desktop viewports; the user flow should be the same
    'navigates through the activity and displays a summary of responses in the outcome',
    async (viewportWidth) => {
      const screen = render(
        <ResponsiveContext.Provider value={{ width: viewportWidth }}>
          <App
            usageId="example-usage-id"
            data={exampleSelectOneWithSummaryData}
          />
          ,
        </ResponsiveContext.Provider>,
      );
      const user = userEvent.setup();

      screen.getByText(/Scenario 1/);

      // select an option and continue
      await user.click(screen.getByText('first scenario, second option'));
      await user.click(screen.getByText('Continue'));

      // verify the continue button advanced the screen to the next scenario
      waitFor(() => screen.getByText(/Scenario 2/));

      // select an option and continue
      await user.click(screen.getByText('second scenario, first option'));
      await user.click(screen.getByText('Continue'));

      // verify the outcome summary page is shown, with summaries of options
      waitFor(() => screen.getByText(/The outcome/));
      waitFor(() => screen.getByText(/first scenario, second option/));
      waitFor(() => screen.getByText(/second scenario, first option/));
    },
  );

  it('navigates through the activity and displays a summary of responses in the outcome, mobile edition', async () => {
    const screen = render(
      <ResponsiveContext.Provider value={{ width: MOBILE_WIDTH }}>
        <App
          usageId="example-usage-id"
          data={exampleSelectOneWithSummaryData}
        />
        ,
      </ResponsiveContext.Provider>,
    );
    const user = userEvent.setup();

    screen.getByText(/Scenario 1/);

    // select an option and continue
    await user.click(screen.getByText('Continue'));
    await user.click(screen.getByText('first scenario, second option'));
    await user.click(screen.getByText('Continue'));

    // verify the continue button advanced the screen to the next scenario
    waitFor(() => screen.getByText(/Scenario 2/));

    // select an option and continue
    await user.click(screen.getByText('Continue'));
    await user.click(screen.getByText('second scenario, first option'));
    await user.click(screen.getByText('Continue'));

    // verify the outcome summary page is shown, with summaries of options
    waitFor(() => screen.getByText(/The outcome/));
    waitFor(() => screen.getByText(/first scenario, second option/));
    waitFor(() => screen.getByText(/second scenario, first option/));
  });

  it('successfully resets progress in the activity', async () => {
    const screen = render(
      <ResponsiveContext.Provider value={{ width: DESKTOP_WIDTH }}>
        <App
          usageId="example-usage-id"
          data={exampleSelectOneWithSummaryData}
        />
        ,
      </ResponsiveContext.Provider>,
    );
    const user = userEvent.setup();

    screen.getByText(/Scenario 1/);

    // select an option and continue
    await user.click(screen.getByText('Continue'));
    await user.click(screen.getByText('first scenario, second option'));
    await user.click(screen.getByText('Continue'));

    // verify the continue button advanced the screen to the next scenario
    waitFor(() => screen.getByText(/Scenario 2/));

    // select reset and wait for the restart modal to be displayed
    await user.click(screen.getByLabelText('Reset activity'));
    waitFor(() => screen.getByText(/Restart interactive/));

    // select "stay" and verify it was not reset
    await user.click(screen.getByText('Stay'));
    waitFor(() => screen.getByText(/Scenario 2/));

    // select reset again and wait for the restart modal to be displayed
    await user.click(screen.getByLabelText('Reset activity'));
    waitFor(() => screen.getByText(/Restart interactive/));

    // this time, select "restart" and verify the activity was restarted
    await user.click(screen.getByText('Restart'));
    waitFor(() => screen.getByText(/Scenario 1/));
  });

  it('successfully leaves the activity', async () => {
    const postMessageSpy = vi.spyOn(window.parent, 'postMessage');

    const screen = render(
      <ResponsiveContext.Provider value={{ width: DESKTOP_WIDTH }}>
        <App
          usageId="example-usage-id"
          data={exampleSelectOneWithSummaryData}
        />
        ,
      </ResponsiveContext.Provider>,
    );
    const user = userEvent.setup();

    // select close and wait for the exit modal to be displayed
    await user.click(screen.getByLabelText('Close activity'));
    waitFor(() => screen.getByText(/Leave interactive/));

    // select "stay" and verify we're still there
    await user.click(screen.getByText('Stay'));
    waitFor(() => screen.getByText(/Scenario 1/));

    // select close again and wait for the exit modal to be displayed
    await user.click(screen.getByLabelText('Close activity'));
    waitFor(() => screen.getByText(/Leave interactive/));
    await user.click(screen.getByText('Leave'));

    // Leaving this activity requires coordination with the learning mfe.
    // To test this, we need to check if the correct close request has been posted.
    expect(postMessageSpy).toHaveBeenCalledExactlyOnceWith(
      { type: 'plugin.modal-close' },
      '*',
    );
  });
});
