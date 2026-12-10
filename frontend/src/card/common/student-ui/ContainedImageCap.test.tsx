import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ComplexCard from './ComplexCard';

describe('conditional horizontal Grid image spacing', () => {
  let resize: (() => void) | undefined;
  const disconnect = vi.fn();

  beforeEach(() => {
    disconnect.mockClear();
    resize = undefined;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function card(src = '/wide.jpg', imageFit: 'cover' | 'contain' = 'contain') {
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
            location: src,
            altText: 'Artwork',
          },
        }}
      />
    );
  }

  function measure() {
    const image = screen.getByAltText('Artwork') as HTMLImageElement;
    const panel = image.parentElement!;
    const size = { width: 240, height: 400, imageWidth: 600, imageHeight: 400 };
    vi.spyOn(panel, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 0, size.width, size.height),
    );
    Object.defineProperties(image, {
      naturalWidth: { configurable: true, get: () => size.imageWidth },
      naturalHeight: { configurable: true, get: () => size.imageHeight },
    });
    return { image, panel, size };
  }

  it('insets artwork only when it cannot fill the unpadded panel height', () => {
    render(card());
    const { image, panel, size } = measure();
    fireEvent.load(image);
    expect(panel).toHaveClass('complex-card-image-cap--inset');

    size.imageWidth = 300;
    size.imageHeight = 600;
    fireEvent.load(image);
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
  });

  it('switches both ways as the card resizes, using the outer panel size', () => {
    render(card());
    const { image, panel, size } = measure();
    fireEvent.load(image);
    expect(panel).toHaveClass('complex-card-image-cap--inset');
    size.height = 100;
    act(() => resize?.());
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    size.height = 400;
    act(() => resize?.());
    expect(panel).toHaveClass('complex-card-image-cap--inset');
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
    render(card());
    expect(screen.getByAltText('Artwork').parentElement).toHaveClass(
      'complex-card-image-cap--inset',
    );
  });

  it('responds to width-only resizing without changing card height', () => {
    render(card());
    const { image, panel, size } = measure();
    fireEvent.load(image);
    expect(panel).toHaveClass('complex-card-image-cap--inset');
    size.width = 600;
    act(() => resize?.());
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    size.width = 240;
    act(() => resize?.());
    expect(panel).toHaveClass('complex-card-image-cap--inset');
  });

  it('does not add spacing for an unloaded image or an exact height fit', () => {
    render(card());
    const { image, panel, size } = measure();
    size.imageWidth = 0;
    size.imageHeight = 0;
    fireEvent.error(image);
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    size.imageWidth = 240;
    size.imageHeight = 400;
    fireEvent.load(image);
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
  });

  it('uses fractional panel dimensions around the one-pixel tolerance', () => {
    render(card());
    const { image, panel, size } = measure();
    size.height = 160.5;
    fireEvent.load(image);
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    size.height = 161.2;
    act(() => resize?.());
    expect(panel).toHaveClass('complex-card-image-cap--inset');
  });

  it('marks side space for mobile insets and clears it at an exact width fit', () => {
    render(card());
    const { image, panel, size } = measure();
    size.width = 286;
    size.height = 140;
    fireEvent.load(image);
    expect(panel).toHaveClass('complex-card-image-cap--side-space');
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');

    size.width = 210;
    act(() => resize?.());
    expect(panel).not.toHaveClass('complex-card-image-cap--side-space');
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');

    size.width = 200;
    act(() => resize?.());
    expect(panel).toHaveClass('complex-card-image-cap--inset');
    expect(panel).not.toHaveClass('complex-card-image-cap--side-space');
  });

  it('rechecks replacement images and disconnects its observer on unmount', () => {
    const { rerender, unmount } = render(card());
    const { image, panel, size } = measure();
    fireEvent.load(image);
    expect(panel).toHaveClass('complex-card-image-cap--inset');
    size.imageWidth = 300;
    size.imageHeight = 600;
    rerender(card('/portrait.jpg'));
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    expect(disconnect).toHaveBeenCalledTimes(1);
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(2);
  });

  it('preserves the plain image cap when imageFit is cover', () => {
    render(card('/carousel.jpg', 'cover'));
    const { image, panel } = measure();
    fireEvent.load(image);
    expect(panel).not.toHaveClass('complex-card-image-cap--inset');
    expect(resize).toBeUndefined();
  });
});
