import { describe, expect, it } from 'vitest';
import { render } from '@opencraft/xblock-react-utils/testing';
import { initDataFactory } from '../../lib/specHelpers.tsx';
import { TextAlignment } from '../../apiTypes.ts';
import Separator from './Separator.tsx';

const getTextGroup = (block: HTMLElement) =>
  Array.from(block.querySelector('.separator-cover-text-content')!.children);

describe('Separator.tsx', () => {
  it('renders', () => {
    const data = initDataFactory();
    const screen = render(<Separator {...data} />);
    screen.getByText('Section N');
  });

  it.each([
    TextAlignment.top,
    TextAlignment.bottom,
    TextAlignment.left,
    TextAlignment.right,
  ])('positions all text together at %s', (alignment) => {
    const data = initDataFactory({ text_alignment: alignment });
    const screen = render(<Separator {...data} />);
    const block = screen.getByTestId('separator');
    expect(block.classList).toContain('separator-cover--aligned');
    expect(block.classList).toContain(`separator-cover--text-${alignment}`);
    expect(block.querySelector('.no-gutters')).toBeTruthy();
    expect(getTextGroup(block).map((child) => child.textContent)).toEqual([
      data.top_header,
      data.main_header,
      data.subheader,
      data.description,
    ]);
  });

  it('removes blank text when it is not centered', () => {
    const data = initDataFactory({
      top_header: '',
      main_header: '  ',
      description: '',
      text_alignment: TextAlignment.bottom,
    });
    const screen = render(<Separator {...data} />);
    const group = getTextGroup(screen.getByTestId('separator'));
    expect(group.map((child) => child.textContent)).toEqual([data.subheader]);
  });

  it.each([undefined, TextAlignment.center])(
    'keeps the original layout and blank elements for %s',
    (alignment) => {
      const data = initDataFactory({
        top_header: '',
        main_header: '  ',
        subheader: '',
        description: '',
        text_alignment: alignment,
      });
      const screen = render(<Separator {...data} />);
      const block = screen.getByTestId('separator');
      expect(block.className).toBe('xblock-cover-block separator-cover');
      expect(block.querySelector('.no-gutters')).toBeNull();
      expect(getTextGroup(block).map((child) => child.className)).toEqual([
        'separator-cover-top-header',
        'separator-cover-main-header',
        'separator-cover-subheader',
        'separator-cover-description',
      ]);
    },
  );
});
