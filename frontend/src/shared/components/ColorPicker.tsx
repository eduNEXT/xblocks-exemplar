import ParagonColorPicker from '@openedx/paragon/dist/ColorPicker';
import type { ComponentProps } from 'react';

export default function ColorPicker(
  props: ComponentProps<typeof ParagonColorPicker>,
) {
  return (
    <span
      onMouseDown={(event) => {
        if (
          event.currentTarget.getRootNode() instanceof ShadowRoot &&
          event.target instanceof Element &&
          event.target.closest('.pgn__color-modal')
        ) {
          // Paragon's document listener sees the shadow host as an outside click.
          event.stopPropagation();
        }
      }}
    >
      <ParagonColorPicker {...props} />
    </span>
  );
}
