import type { ComponentProps } from 'react';
import { Col } from '@openedx/paragon';
import ComplexCard from '@/card/common/student-ui/ComplexCard';
import type { CardData, Orientation } from '@/card/common/types';

interface GridCardProps {
  data: CardData;
  orientation: Orientation;
  highlightFirst: boolean;
  /** Column widths and offsets for each breakpoint. */
  columnSizes: Pick<ComponentProps<typeof Col>, 'sm' | 'md' | 'lg'>;
}

export function GridCard({
  data,
  orientation,
  highlightFirst,
  columnSizes,
}: GridCardProps) {
  const { secondaryContent } = data;
  const isVertical = orientation === 'VERTICAL';
  const image = secondaryContent?.kind === 'IMAGE' ? secondaryContent : null;
  const imageSize = isVertical && image ? (image.size ?? '1/3') : undefined;
  const imageFit = isVertical ? 'cover' : 'contain';

  let className = 'card-grid-card-column';
  if (secondaryContent?.kind === 'CONTENT_HIGHLIGHT') {
    className += ' card-grid-card-column--highlight';
  }

  return (
    <Col {...columnSizes} className={className}>
      <ComplexCard
        imageSize={imageSize}
        imageFit={imageFit}
        imagePosition={image?.position}
        orientation={orientation}
        highlightFirst={highlightFirst}
        data={data}
      />
    </Col>
  );
}
