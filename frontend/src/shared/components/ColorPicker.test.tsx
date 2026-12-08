import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ColorPicker from './ColorPicker';

it('keeps Hex open on mouse interaction inside a shadow root', async () => {
  const user = userEvent.setup();
  const host = document.body.appendChild(document.createElement('div'));
  const shadow = host.attachShadow({ mode: 'open' });
  const container = shadow.appendChild(document.createElement('div'));
  const view = render(
    <>
      <ColorPicker color="#005788" setColor={vi.fn()} />
      <button type="button">Outside picker</button>
    </>,
    { container },
  );
  const scope = within(container);

  try {
    const picker = scope.getByRole('button', { name: '' });
    await user.click(picker);
    const hex = scope.getByTestId('hex-input');
    await user.click(hex);
    expect(scope.getByTestId('hex-input')).toBe(hex);
    expect(shadow.activeElement).toBe(hex);

    await user.click(scope.getByRole('button', { name: 'Outside picker' }));
    expect(scope.queryByTestId('hex-input')).not.toBeInTheDocument();

    await user.click(picker);
    await user.keyboard('{Escape}');
    expect(scope.queryByTestId('hex-input')).not.toBeInTheDocument();
  } finally {
    view.unmount();
    host.remove();
  }
});
