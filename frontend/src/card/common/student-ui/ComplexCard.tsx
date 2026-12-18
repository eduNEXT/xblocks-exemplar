import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import { breakpoints, useMediaQuery } from '@openedx/paragon';
import Button from '@openedx/paragon/dist/Button';
// @ts-expect-error The Card component is defined in a JSX file & lacks types.
import Card from '@openedx/paragon/dist/Card';

import {
  type CardData,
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
  beforeTitle?: ReactNode;
  imageFit?: ImageFit;
  imagePosition?: ImageData['position'];
  imageSize?: ImageData['size'];
  highlightFirst?: boolean;
}

interface ContentLayoutProps {
  orientation: Orientation;
  secondaryContent: CardData['secondaryContent'];
  imageFit?: ImageFit;
  imagePosition?: ImageData['position'];
  highlightFirst?: boolean;
}

export const ContentLayout = ({
  orientation,
  secondaryContent,
  imageFit = 'cover',
  imagePosition = 'start',
  highlightFirst = false,
  children,
}: PropsWithChildren<ContentLayoutProps>) => {
  let secondaryContentElement = null;

  switch (secondaryContent?.kind) {
    case 'IMAGE': {
      const imageContent = secondaryContent;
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
        <ContentHighlight {...secondaryContent} orientation={orientation} />
      );
      break;
    case 'RICH_LIST':
      secondaryContentElement = <RichList {...secondaryContent} />;
      break;
    // The HOVER_LIST's contents are rendered as a part of the primary content itself.
    case 'HOVER_LIST':
    case 'TEXT_ONLY':
    default:
      return children;
  }

  const layoutClass =
    orientation === 'HORIZONTAL'
      ? 'complex-card-layout complex-card-layout--horizontal'
      : 'complex-card-layout complex-card-layout--vertical';

  const showHighlightFirst =
    highlightFirst && secondaryContent?.kind === 'CONTENT_HIGHLIGHT';
  const secondaryPanel = (
    <div className="complex-card-layout-panel complex-card-layout-panel--secondary">
      {secondaryContentElement}
    </div>
  );

  return (
    <div className={layoutClass}>
      {showHighlightFirst && secondaryPanel}
      <div className="complex-card-layout-panel complex-card-layout-panel--primary">
        {children}
      </div>
      {!showHighlightFirst && secondaryPanel}
    </div>
  );
};

export default function ComplexCard({
  orientation,
  data,
  beforeTitle,
  imageFit = 'cover',
  imagePosition = 'start',
  imageSize,
  highlightFirst = false,
}: ComplexCardProps) {
  // Use minWidth so 768px matches Grid's tablet layout; small.maxWidth can include it.
  const isTabletUp = useMediaQuery({ minWidth: breakpoints.medium.minWidth });
  const layoutOrientation = isTabletUp ? orientation : 'VERTICAL';
  const containImage = imageFit === 'contain';
  const imageContent =
    data.secondaryContent?.kind === 'IMAGE' ? data.secondaryContent : null;
  const useImageBackground = imageContent?.useAsBackground ?? false;
  const sizeImage = Boolean(imageSize && imageContent && !useImageBackground);
  const isTextOnly = data.secondaryContent?.kind === 'TEXT_ONLY';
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
  if (sizeImage) {
    cardClassName += ' complex-card--sized-image';
    if (imageSize === '2/3') cardClassName += ' complex-card--image-two-thirds';
  }
  if (isTextOnly) {
    cardClassName += ' complex-card--text-only';
  }
  const cardStyle = useImageBackground
    ? ({
        '--ccblk-card-background-image': `url("${imageContent?.location}")`,
      } as CSSProperties)
    : undefined;

  let title: ReactNode = data.title;
  if (beforeTitle) {
    title = (
      <>
        {beforeTitle}
        {data.title && <span>{data.title}</span>}
      </>
    );
  }

  const bodyContent = (
    <>
      <Card.Header title={title} subtitle={data.subtitle} />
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
          <HoverList {...data.secondaryContent} />
        </Card.Section>
      )}
    </>
  );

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
        highlightFirst={highlightFirst}
      >
        <Card.Body
          className={
            data.secondaryContent?.kind === 'IMAGE' &&
            layoutOrientation === 'HORIZONTAL' &&
            !useImageBackground
              ? 'complex-card-body card-measure complex-card-body--horizontal-image'
              : 'complex-card-body card-measure'
          }
        >
          {sizeImage ? (
            <div className="complex-card-body-content">{bodyContent}</div>
          ) : (
            bodyContent
          )}
        </Card.Body>
      </ContentLayout>
    </Card>
  );
}
