import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ComplexCard from './ComplexCard';

interface ImageAndPanelDimensions {
  panelWidth: number;
  panelHeight: number;
  intrinsicImageWidth: number;
  intrinsicImageHeight: number;
}

describe('conditional horizontal Grid image spacing', () => {
  let notifyPanelResize: (() => void) | undefined;
  const disconnectObserver = vi.fn();

  beforeEach(() => {
    disconnectObserver.mockClear();
    notifyPanelResize = undefined;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          notifyPanelResize = callback;
        }
        observe() {}
        disconnect = disconnectObserver;
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function imageCard(
    imageSource = '/wide.jpg',
    imageFit: 'cover' | 'contain' = 'contain',
  ) {
    return (
      <ComplexCard
        orientation="HORIZONTAL"
        imageFit={imageFit}
        data={{
          id: 1,
          name: 'Test',
          title: 'Same text',
          secondaryContent: {
            kind: 'IMAGE',
            location: imageSource,
            altText: 'Artwork',
          },
        }}
      />
    );
  }

  function mockImageAndPanelDimensions(
    initialDimensions: ImageAndPanelDimensions,
  ) {
    const image = screen.getByAltText('Artwork') as HTMLImageElement;
    const imagePanel = image.parentElement!;
    const dimensions = { ...initialDimensions };
    vi.spyOn(imagePanel, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 0, dimensions.panelWidth, dimensions.panelHeight),
    );
    Object.defineProperties(image, {
      naturalWidth: {
        configurable: true,
        get: () => dimensions.intrinsicImageWidth,
      },
      naturalHeight: {
        configurable: true,
        get: () => dimensions.intrinsicImageHeight,
      },
    });
    return { image, imagePanel, dimensions };
  }

  it('recalculates spacing when a loaded image changes dimensions', () => {
    render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');

    dimensions.intrinsicImageWidth = 300;
    dimensions.intrinsicImageHeight = 600;
    fireEvent.load(image);
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
  });

  it('removes and restores the inset when panel height changes', () => {
    render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
    dimensions.panelHeight = 100;
    act(() => notifyPanelResize?.());
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
    dimensions.panelHeight = 400;
    act(() => notifyPanelResize?.());
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
  });

  it('evaluates an already-cached image without waiting for a load event', () => {
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(
      600,
    );
    vi.spyOn(
      HTMLImageElement.prototype,
      'naturalHeight',
      'get',
    ).mockReturnValue(400);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 240, 400),
    );
    render(imageCard());
    expect(screen.getByAltText('Artwork').parentElement).toHaveClass(
      'complex-card-image-cap--inset',
    );
  });

  it('removes and restores the inset when only panel width changes', () => {
    render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
    dimensions.panelWidth = 600;
    act(() => notifyPanelResize?.());
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
    dimensions.panelWidth = 240;
    act(() => notifyPanelResize?.());
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
  });

  it('clears an existing inset when an image fails to load', () => {
    render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');

    dimensions.intrinsicImageWidth = 0;
    dimensions.intrinsicImageHeight = 0;
    fireEvent.error(image);
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
  });

  it.each([
    {
      name: 'unused panel height',
      dimensions: {
        panelWidth: 240,
        panelHeight: 400,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: true,
      expectedSideSpace: false,
    },
    {
      name: 'image exactly fills the panel',
      dimensions: {
        panelWidth: 240,
        panelHeight: 400,
        intrinsicImageWidth: 240,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: false,
      expectedSideSpace: false,
    },
    {
      name: 'wide panel with unused width',
      dimensions: {
        panelWidth: 286,
        panelHeight: 140,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: false,
      expectedSideSpace: true,
    },
    {
      name: 'unused height exactly at the one-pixel tolerance',
      dimensions: {
        panelWidth: 240,
        panelHeight: 161,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: false,
      expectedSideSpace: false,
    },
    {
      name: 'unused height above the one-pixel tolerance',
      dimensions: {
        panelWidth: 240,
        panelHeight: 161.2,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: true,
      expectedSideSpace: false,
    },
    {
      name: 'unused width exactly at the one-pixel tolerance',
      dimensions: {
        panelWidth: 211,
        panelHeight: 140,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: false,
      expectedSideSpace: false,
    },
    {
      name: 'unused width above the one-pixel tolerance',
      dimensions: {
        panelWidth: 211.2,
        panelHeight: 140,
        intrinsicImageWidth: 600,
        intrinsicImageHeight: 400,
      },
      expectedHeightInset: false,
      expectedSideSpace: true,
    },
  ])(
    'selects image spacing for $name',
    ({ dimensions, expectedHeightInset, expectedSideSpace }) => {
      render(imageCard());
      const { image, imagePanel } = mockImageAndPanelDimensions(dimensions);
      fireEvent.load(image);
      expect(
        imagePanel.classList.contains('complex-card-image-cap--inset'),
      ).toBe(expectedHeightInset);
      expect(
        imagePanel.classList.contains('complex-card-image-cap--side-space'),
      ).toBe(expectedSideSpace);
    },
  );

  it('reclassifies side space as the panel narrows', () => {
    render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 286,
      panelHeight: 140,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--side-space');

    dimensions.panelWidth = 210;
    act(() => notifyPanelResize?.());
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--side-space');
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');

    dimensions.panelWidth = 200;
    act(() => notifyPanelResize?.());
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--side-space');
  });

  it('rechecks spacing when the image source changes', () => {
    const { rerender } = render(imageCard());
    const { image, imagePanel, dimensions } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).toHaveClass('complex-card-image-cap--inset');
    dimensions.intrinsicImageWidth = 300;
    dimensions.intrinsicImageHeight = 600;
    rerender(imageCard('/portrait.jpg'));
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
  });

  it('disconnects its panel observer when the card is removed', () => {
    const { unmount } = render(imageCard());
    unmount();
    expect(disconnectObserver).toHaveBeenCalledOnce();
  });

  it('preserves the plain image cap when imageFit is cover', () => {
    render(imageCard('/carousel.jpg', 'cover'));
    const { image, imagePanel } = mockImageAndPanelDimensions({
      panelWidth: 240,
      panelHeight: 400,
      intrinsicImageWidth: 600,
      intrinsicImageHeight: 400,
    });
    fireEvent.load(image);
    expect(imagePanel).not.toHaveClass('complex-card-image-cap--inset');
  });
});
