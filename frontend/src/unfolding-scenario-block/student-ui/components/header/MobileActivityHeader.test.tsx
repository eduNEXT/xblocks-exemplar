import { describe, expect, it, vi } from 'vitest';
import { render } from '@opencraft/xblock-react-utils/testing';
import userEvent from '@testing-library/user-event';
import { MobileActivityHeader } from './MobileActivityHeader';

describe('MobileActivityHeader', () => {
  it.each([
    { index: 0, total: 2, current: 1 },
    { index: 1, total: 2, current: 2 },
    { index: 2, total: 2, current: 2 },
    { index: 0, total: 0, current: 0 },
  ])(
    'announces progress for scenario $index of $total',
    ({ index, total, current }) => {
      const screen = render(
        <MobileActivityHeader
          title="Diagnose an XBlock"
          activeScenarioIndex={index}
          totalScenarios={total}
          onClose={() => {}}
        />,
      );

      const progress = screen.getByRole('progressbar', {
        name: 'Scenario progress',
      });
      expect(progress).toHaveAttribute('aria-valuenow', String(current));
      expect(progress).toHaveAttribute(
        'aria-valuetext',
        `${current} of ${total}`,
      );
      expect(progress.innerHTML).not.toMatch(/NaN|Infinity/);
    },
  );

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn();
    const screen = render(
      <MobileActivityHeader
        title="Diagnose an XBlock"
        activeScenarioIndex={0}
        totalScenarios={2}
        onClose={onClose}
      />,
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Close activity' }),
    );
    expect(onClose).toHaveBeenCalledOnce();
  });
});
