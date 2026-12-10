import type { ComponentProps } from 'react';
import { ResponsiveContext } from '@openedx/paragon';
import { render } from '@opencraft/xblock-react-utils/testing';
import { describe, expect, it } from 'vitest';
import type { CardData } from '@/card/common/types';
import ComplexCard from './ComplexCard';

const imageCard: CardData = {
  id: 1,
  name: 'Responsive image',
  title: 'Image card',
  secondaryContent: {
    kind: 'IMAGE',
    location: '/photo.jpg',
    altText: 'Photo',
  },
};

const highlightCard: CardData = {
  ...imageCard,
  secondaryContent: {
    kind: 'CONTENT_HIGHLIGHT',
    title: 'Highlight',
    subtitle: '',
    description: 'Text',
  },
};

const richListCard: CardData = {
  ...imageCard,
  secondaryContent: { kind: 'RICH_LIST', items: [] },
};

const backgroundCard: CardData = {
  ...imageCard,
  secondaryContent: {
    kind: 'IMAGE',
    location: '/photo.jpg',
    altText: 'Photo',
    useAsBackground: true,
  },
};

function cardAtWidth(width: number, props: ComponentProps<typeof ComplexCard>) {
  return (
    <ResponsiveContext.Provider value={{ width }}>
      <ComplexCard {...props} />
    </ResponsiveContext.Provider>
  );
}

describe('shared responsive card layout', () => {
  describe.each([
    { imageFit: 'cover', contained: false },
    { imageFit: 'contain', contained: true },
  ] as const)('horizontal images with $imageFit', ({ imageFit, contained }) => {
    it.each([
      [767.98, 'vertical', false, 0],
      [390, 'vertical', false, 0],
      [320, 'vertical', false, 0],
      [768, 'horizontal', true, 1],
      [768.01, 'horizontal', true, 1],
      [1200, 'horizontal', true, 1],
      [575, 'vertical', false, 0],
    ] as const)(
      'preserves image nodes when resizing to %s px and back',
      (width, panelOrientation, horizontal, bodies) => {
        const props = {
          orientation: 'HORIZONTAL',
          data: imageCard,
          imageFit,
        } as const;
        const { container, rerender } = render(cardAtWidth(1200, props));
        const image = container.querySelector('img')!;
        const panel = image.parentElement!;
        const root = container.querySelector('.complex-card')!;
        expect(root).toHaveClass('horizontal');
        expect(panel).toHaveClass('horizontal');

        rerender(cardAtWidth(width, props));
        expect(container.querySelector('img')).toBe(image);
        expect(image).toHaveAttribute('src', '/photo.jpg');
        expect(root.classList.contains('complex-card--contained-image')).toBe(
          contained,
        );
        expect(panel).toHaveClass(panelOrientation);
        expect(root.classList.contains('horizontal')).toBe(horizontal);
        expect(
          container.querySelectorAll('.complex-card-body--horizontal-image'),
        ).toHaveLength(bodies);

        rerender(cardAtWidth(1200, props));
        expect(container.querySelector('img')).toBe(image);
        expect(panel).toHaveClass('horizontal');
        expect(root).toHaveClass('horizontal');
        expect(root.classList.contains('complex-card--contained-image')).toBe(
          contained,
        );
        expect(
          container.querySelectorAll('.complex-card-body--horizontal-image'),
        ).toHaveLength(1);
      },
    );
  });

  it.each([
    {
      name: 'highlight',
      data: highlightCard,
      mobileSelector: '.content-highlight--vertical',
      desktopSelector: '.content-highlight--horizontal',
    },
    {
      name: 'rich list',
      data: richListCard,
      mobileSelector: '.rich-list',
      desktopSelector: '.rich-list',
    },
  ])(
    'passes the responsive orientation to $name content',
    ({ data, mobileSelector, desktopSelector }) => {
      const props = { orientation: 'HORIZONTAL', data } as const;
      const { container, rerender } = render(cardAtWidth(390, props));
      expect(
        container.querySelector('.complex-card-layout--vertical'),
      ).toBeInTheDocument();
      expect(
        container.querySelector('.complex-card-layout--horizontal'),
      ).toBeNull();
      expect(container.querySelector(mobileSelector)).toBeInTheDocument();

      rerender(cardAtWidth(1200, props));
      expect(
        container.querySelector('.complex-card-layout--horizontal'),
      ).toBeInTheDocument();
      expect(container.querySelector(desktopSelector)).toBeInTheDocument();
    },
  );

  it.each([1200, 320, 768])(
    'preserves authored vertical cards at %s px',
    (width) => {
      const props = { orientation: 'VERTICAL', data: imageCard } as const;
      const { container, rerender } = render(cardAtWidth(390, props));
      const image = container.querySelector('img')!;
      rerender(cardAtWidth(width, props));
      expect(container.querySelector('.complex-card')).not.toHaveClass(
        'horizontal',
      );
      expect(image.parentElement).toHaveClass('vertical');
      expect(container.querySelector('img')).toBe(image);
    },
  );

  it.each([390, 1200])(
    'switches to background image rendering at %s px',
    (width) => {
      const { container, rerender } = render(
        cardAtWidth(width, { orientation: 'VERTICAL', data: imageCard }),
      );
      rerender(
        cardAtWidth(width, { orientation: 'HORIZONTAL', data: backgroundCard }),
      );
      expect(
        container.querySelector('.complex-card--image-background'),
      ).toBeInTheDocument();
      expect(container.querySelector('img')).toBeNull();
    },
  );
});
