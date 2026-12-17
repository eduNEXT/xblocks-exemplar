import { describe, expect, it } from 'vitest';
import { render } from '@opencraft/xblock-react-utils/testing';
import { initDataFactory } from '../../lib/specHelpers.tsx';
import type { DescriptionAlignment } from '../../apiTypes.ts';
import Separator from './Separator.tsx';

describe('Separator.tsx', () => {
  it('renders', () => {
    const data = initDataFactory();
    const screen = render(<Separator {...data} />);
    screen.getByText('Section N');
  });
  it.each(['top', 'bottom', 'left', 'right'])(
    'positions all text together at %s',
    (position) => {
      const data = initDataFactory({
        description_alignment: position as DescriptionAlignment,
      });
      const screen = render(<Separator {...data} />);
      const block = screen.getByTestId('separator');
      const group = block.querySelector('.separator-cover-text-content');
      expect(block.dataset.alignment).toBe(position);
      expect(Array.from(group!.children, (child) => child.textContent)).toEqual(
        [data.top_header, data.main_header, data.subheader, data.description],
      );
    },
  );

  it.each([undefined, 'center'])(
    'preserves the original layout for %s',
    (position) => {
      const data = initDataFactory({
        description_alignment: position as DescriptionAlignment | undefined,
      });
      const screen = render(<Separator {...data} />);
      expect(screen.getByText(data.description).parentElement).toBe(
        screen.getByText(data.main_header).parentElement,
      );
      expect(screen.getByTestId('separator').dataset.alignment).toBeUndefined();
    },
  );
  it.each(['center', 'left', 'right', 'top', 'bottom'])(
    'omits blank headings when the description is at %s',
    (position) => {
      const data = initDataFactory({
        top_header: '',
        main_header: '  ',
        subheader: '',
        description_alignment: position as DescriptionAlignment,
      });
      const screen = render(<Separator {...data} />);
      const block = screen.getByTestId('separator');
      expect(
        block.querySelector('.separator-cover-top-header, h1, h4'),
      ).toBeNull();
      expect(screen.getByText(data.description)).toBeTruthy();
      expect(block.dataset.alignment).toBe(
        position === 'center' ? undefined : position,
      );
    },
  );

  it('positions headings even without a description', () => {
    const data = initDataFactory({
      description: '  ',
      description_alignment: 'bottom' as DescriptionAlignment,
    });
    const screen = render(<Separator {...data} />);
    const block = screen.getByTestId('separator');
    expect(block.dataset.alignment).toBe('bottom');
    expect(block.querySelector('p')).toBeNull();
    expect(screen.getByText(data.main_header)).toBeTruthy();
  });
});
