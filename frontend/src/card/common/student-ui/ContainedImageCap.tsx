import { useEffect, useRef, useState } from 'react';
// @ts-expect-error The Card component is defined in a JSX file & lacks types.
import Card from '@openedx/paragon/dist/Card';

interface ContainedImageCapProps {
  src: string;
  srcAlt: string;
}

// Treat gaps of 1px or less as an exact fit.
const IMAGE_FIT_TOLERANCE_PX = 1;

export function ContainedImageCap({ src, srcAlt }: ContainedImageCapProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<'vertical-space' | 'horizontal-space' | null>(
    null,
  );

  useEffect(() => {
    const panel = panelRef.current;
    const image = panel?.querySelector('img');
    if (!panel || !image) return;

    const update = () => {
      // Measure the panel so image insets cannot trigger a resize loop.
      const { width, height } = panel.getBoundingClientRect();
      const ready = image.naturalWidth > 0 && image.naturalHeight > 0;
      if (!ready || width <= 0 || height <= 0) {
        setFit(null);
        return;
      }
      const scale = Math.min(
        width / image.naturalWidth,
        height / image.naturalHeight,
      );
      const unusedHeight = height - scale * image.naturalHeight;
      const unusedWidth = width - scale * image.naturalWidth;
      if (unusedHeight > IMAGE_FIT_TOLERANCE_PX) {
        setFit('vertical-space');
      } else if (unusedWidth > IMAGE_FIT_TOLERANCE_PX) {
        setFit('horizontal-space');
      } else {
        setFit(null);
      }
    };

    image.addEventListener('load', update);
    image.addEventListener('error', update);
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    update();

    return () => {
      observer.disconnect();
      image.removeEventListener('load', update);
      image.removeEventListener('error', update);
    };
  }, [src]);

  let className: string | undefined;
  if (fit === 'vertical-space') {
    className = 'complex-card-image-cap--inset';
  } else if (fit === 'horizontal-space') {
    className = 'complex-card-image-cap--side-space';
  }

  return (
    <Card.ImageCap
      ref={panelRef}
      className={className}
      src={src}
      srcAlt={srcAlt}
    />
  );
}
