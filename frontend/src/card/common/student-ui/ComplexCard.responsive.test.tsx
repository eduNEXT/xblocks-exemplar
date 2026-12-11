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
  secondaryContent: {
    kind: 'RICH_LIST',
    items: [{ icon: 'help', title: 'List item', description: 'List details' }],
  },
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

function cardAtViewportWidth(
  viewportWidth: number,
  props: ComponentProps<typeof ComplexCard>,
) {
  return (
    <ResponsiveContext.Provider value={{ width: viewportWidth }}>
      <ComplexCard {...props} />
    </ResponsiveContext.Provider>
  );
}

describe('shared responsive card layout', () => {
  describe.each(['cover', 'contain'] as const)(
    'horizontal images with %s fitting',
    (imageFit) => {
      it.each([
        {
          viewportWidth: 767.98,
          expectedImagePanelOrientation: 'vertical',
          expectedHorizontalLayout: false,
          expectedHorizontalImageBodyCount: 0,
        },
        {
          viewportWidth: 390,
          expectedImagePanelOrientation: 'vertical',
          expectedHorizontalLayout: false,
          expectedHorizontalImageBodyCount: 0,
        },
        {
          viewportWidth: 768,
          expectedImagePanelOrientation: 'horizontal',
          expectedHorizontalLayout: true,
          expectedHorizontalImageBodyCount: 1,
        },
      ] as const)(
        'uses $expectedImagePanelOrientation image panels at $viewportWidth px and restores desktop without replacing the image',
        ({
          viewportWidth,
          expectedImagePanelOrientation,
          expectedHorizontalLayout,
          expectedHorizontalImageBodyCount,
        }) => {
          const props = {
            orientation: 'HORIZONTAL',
            data: imageCard,
            imageFit,
          } as const;
          const { container, rerender } = render(
            cardAtViewportWidth(1200, props),
          );
          const image = container.querySelector('img')!;
          const imagePanel = image.parentElement!;
          const cardElement = container.querySelector('.complex-card')!;

          rerender(cardAtViewportWidth(viewportWidth, props));
          expect(container.querySelector('img')).toBe(image);
          expect(imagePanel).toHaveClass(expectedImagePanelOrientation);
          expect(cardElement.classList.contains('horizontal')).toBe(
            expectedHorizontalLayout,
          );
          expect(
            container.querySelectorAll('.complex-card-body--horizontal-image'),
          ).toHaveLength(expectedHorizontalImageBodyCount);

          rerender(cardAtViewportWidth(1200, props));
          expect(container.querySelector('img')).toBe(image);
          expect(imagePanel).toHaveClass('horizontal');
          expect(cardElement).toHaveClass('horizontal');
          expect(
            container.querySelectorAll('.complex-card-body--horizontal-image'),
          ).toHaveLength(1);
        },
      );
    },
  );

  it.each([
    {
      name: 'highlight',
      data: highlightCard,
      expectedMobileSelector: '.content-highlight--vertical',
      expectedDesktopSelector: '.content-highlight--horizontal',
    },
    {
      name: 'rich list',
      data: richListCard,
      expectedMobileSelector: '.rich-list',
      expectedDesktopSelector: '.rich-list',
    },
  ])(
    'stacks $name below the body on mobile and restores side-by-side panels on desktop',
    ({ data, expectedMobileSelector, expectedDesktopSelector }) => {
      const props = { orientation: 'HORIZONTAL', data } as const;
      const { container, rerender } = render(cardAtViewportWidth(390, props));
      expect(
        container.querySelector('.complex-card-layout--vertical'),
      ).toBeInTheDocument();
      expect(
        container.querySelector(expectedMobileSelector),
      ).toBeInTheDocument();

      rerender(cardAtViewportWidth(1200, props));
      expect(
        container.querySelector('.complex-card-layout--horizontal'),
      ).toBeInTheDocument();
      expect(
        container.querySelector(expectedDesktopSelector),
      ).toBeInTheDocument();
    },
  );

  it.each([1200, 320, 768])(
    'keeps authored vertical cards stacked at %s px',
    (width) => {
      const props = { orientation: 'VERTICAL', data: imageCard } as const;
      const { container, rerender } = render(cardAtViewportWidth(390, props));
      rerender(cardAtViewportWidth(width, props));
      const image = container.querySelector('img')!;
      expect(container.querySelector('.complex-card')).not.toHaveClass(
        'horizontal',
      );
      expect(image.parentElement).toHaveClass('vertical');
    },
  );

  it.each([390, 1200])(
    'preserves background images at %s px without adding an inline image',
    (viewportWidth) => {
      const { container } = render(
        cardAtViewportWidth(viewportWidth, {
          orientation: 'HORIZONTAL',
          data: backgroundCard,
        }),
      );
      expect(
        container.querySelector('.complex-card--image-background'),
      ).toHaveStyle('--ccblk-card-background-image: url("/photo.jpg")');
      expect(container.querySelector('img')).toBeNull();
    },
  );
});
