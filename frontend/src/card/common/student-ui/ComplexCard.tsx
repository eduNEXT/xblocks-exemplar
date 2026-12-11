import type { CSSProperties, PropsWithChildren } from 'react';
import { breakpoints, useMediaQuery } from '@openedx/paragon';
import Badge from '@openedx/paragon/dist/Badge';
import Button from '@openedx/paragon/dist/Button';
// @ts-expect-error The Card component is defined in a JSX file & lacks types.
import Card from '@openedx/paragon/dist/Card';

import {
  type CardData,
  type ContentHighlightData,
  type RichListData,
  type HoverListData,
  type ImageData,
  type Orientation,
} from '@/card/common/types';
import { ContentHighlight } from './ContentHighlight';
import { RichList } from './RichList';
import { HoverList } from './HoverList';
import { ContainedImageCap } from './ContainedImageCap';

type ImageFit = 'cover' | 'contain';

interface ComplexCardProps {
  orientation: Orientation;
  data: CardData;
  position?: string;
  imageFit?: ImageFit;
  imagePosition?: ImageData['position'];
}

interface ContentLayoutProps {
  orientation: Orientation;
  secondaryContent: Card['secondaryContent'];
  imageFit?: ImageFit;
  imagePosition?: ImageData['position'];
}

export const ContentLayout = ({
  orientation,
  secondaryContent,
  imageFit = 'cover',
  imagePosition = 'start',
  children,
}: PropsWithChildren<ContentLayoutProps>) => {
  let secondaryContentElement = null;

  switch (secondaryContent?.kind) {
    case 'IMAGE': {
      const imageContent = secondaryContent as ImageData;
      if (imageContent.useAsBackground) {
        return children;
      }
      return (
        <>
          {imagePosition === 'end' && children}
          {imageFit === 'contain' ? (
            <ContainedImageCap
              src={imageContent.location}
              srcAlt={imageContent.altText}
            />
          ) : (
            <Card.ImageCap
              src={imageContent.location}
              srcAlt={imageContent.altText}
            />
          )}
          {imagePosition === 'start' && children}
        </>
      );
    }
    case 'CONTENT_HIGHLIGHT':
      secondaryContentElement = (
        <ContentHighlight
          {...(secondaryContent as ContentHighlightData)}
          orientation={orientation}
        />
      );
      break;
    case 'RICH_LIST':
      secondaryContentElement = (
        <RichList {...(secondaryContent as RichListData)} />
      );
      break;
    // The HOVER_LIST's contents are rendered as a part of the primary content itself.
    case 'HOVER_LIST':
    default:
      return children;
  }

  const layoutClass =
    orientation === 'HORIZONTAL'
      ? 'complex-card-layout complex-card-layout--horizontal'
      : 'complex-card-layout complex-card-layout--vertical';

  return (
    <div className={layoutClass}>
      <div className="complex-card-layout-panel complex-card-layout-panel--primary">
        {children}
      </div>
      <div className="complex-card-layout-panel complex-card-layout-panel--secondary">
        {secondaryContentElement}
      </div>
    </div>
  );
};

export default function ComplexCard({
  orientation,
  data,
  position,
  imageFit = 'cover',
  imagePosition = 'start',
}: ComplexCardProps) {
  // Use minWidth so 768px matches Grid's tablet layout; small.maxWidth can include it.
  const isTabletUp = useMediaQuery({ minWidth: breakpoints.medium.minWidth });
  const layoutOrientation = isTabletUp ? orientation : 'VERTICAL';
  const containImage = imageFit === 'contain';
  const imageContent =
    data.secondaryContent?.kind === 'IMAGE'
      ? (data.secondaryContent as ImageData)
      : null;
  const useImageBackground = imageContent?.useAsBackground ?? false;
  let cardClassName = 'complex-card';
  if (useImageBackground) {
    cardClassName += ' complex-card--image-background';
  }
  if (containImage && imageContent && !useImageBackground) {
    cardClassName += ' complex-card--contained-image';
  }
  if (imageContent && !useImageBackground && imagePosition === 'end') {
    cardClassName += ' complex-card--image-end';
  }
  const cardStyle = useImageBackground
    ? ({
        '--ccblk-card-background-image': `url("${imageContent?.location}")`,
      } as CSSProperties)
    : undefined;

  return (
    <Card
      orientation={layoutOrientation.toLowerCase()}
      className={cardClassName}
      style={cardStyle}
    >
      <ContentLayout
        orientation={layoutOrientation}
        secondaryContent={data.secondaryContent}
        imageFit={imageFit}
        imagePosition={imagePosition}
      >
        <Card.Body
          className={
            data.secondaryContent?.kind === 'IMAGE' &&
            layoutOrientation === 'HORIZONTAL' &&
            !useImageBackground
              ? 'complex-card-body complex-card-body--horizontal-image'
              : 'complex-card-body'
          }
        >
          {position && (
            <div className="card-badge">
              <Badge
                variant="primary"
                aria-label={position}
                className="rounded-pill"
              >
                {position}
              </Badge>
            </div>
          )}
          <Card.Header title={data.title} subtitle={data.subtitle} />
          {data.description && <Card.Section>{data.description}</Card.Section>}
          {data.ctaLabel && data.ctaLink && (
            <Card.Section className="complex-card-cta-section">
              <Button
                variant="accent"
                className="complex-card-cta-button rounded-pill"
                href={data.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>{data.ctaLabel}</strong>
              </Button>
            </Card.Section>
          )}
          {data.secondaryContent?.kind === 'HOVER_LIST' && (
            <Card.Section>
              <HoverList {...(data.secondaryContent as HoverListData)} />
            </Card.Section>
          )}
        </Card.Body>
      </ContentLayout>
    </Card>
  );
}
