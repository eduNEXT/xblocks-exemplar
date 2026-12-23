import { Col, Row } from '@openedx/paragon';
import { useRef } from 'react';
import { useRowImageProportions } from './useRowImageProportions';
import type { XBlockRuntime } from '@opencraft/xblock-react-utils';
import ComplexCard from '@/card/common/student-ui/ComplexCard';
import type { InitData } from '@/card/card-grid/types';

interface StudentUIProps {
  runtime: XBlockRuntime;
  initData: InitData;
}

function StudentUI({
  initData: {
    cards,
    description,
    orientation,
    highlightPosition,
    backgroundColor,
    footerDescription,
  },
}: StudentUIProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  useRowImageProportions(rowRef, orientation === 'VERTICAL', cards);

  // 1 card for small screens
  // 2 cards for medium screens
  // 3 cards for large screens
  const sizes = { sm: 12, md: 6, lg: 4 };
  // Max of 2 cards if the layout is horizontal
  if (orientation === 'HORIZONTAL') {
    sizes.lg = 6;
  }

  let offset = {};
  if (cards.length === 1) {
    offset = {
      lg: { span: sizes.lg, offset: sizes.lg },
      md: { span: 6, offset: 3 },
    };
  } else if (cards.length == 2 && orientation !== 'HORIZONTAL') {
    offset = { lg: { span: sizes.lg, offset: sizes.lg / 2 } };
  }

  const highlightFirst = highlightPosition === 'start';
  let className = 'card-grid-xblock';
  if (orientation === 'HORIZONTAL') {
    className += ' card-grid-xblock--horizontal';
  } else if (orientation === 'VERTICAL') {
    className += ' card-grid-xblock--vertical';
  }
  if (highlightFirst) className += ' card-grid-xblock--highlight-start';

  return (
    <div className={className} style={{ backgroundColor }}>
      <div className="card-grid-container">
        <Row className="card-grid-description-row">
          <Col xs={12}>
            <div
              className="card-grid-description"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </Col>
        </Row>
        <Row ref={rowRef} className="card-grid-cards-row">
          {cards.map((c, i) => (
            <Col
              {...sizes}
              className={`card-grid-card-column${c.secondaryContent?.kind === 'CONTENT_HIGHLIGHT' ? ' card-grid-card-column--highlight' : ''}`}
              {...(i === 0 && offset)}
              key={c.id ?? i}
            >
              <ComplexCard
                imageSize={
                  orientation === 'VERTICAL' &&
                  c.secondaryContent?.kind === 'IMAGE'
                    ? (c.secondaryContent.size ?? '1/3')
                    : undefined
                }
                imageFit={orientation === 'HORIZONTAL' ? 'contain' : 'cover'}
                imagePosition={
                  c.secondaryContent?.kind === 'IMAGE'
                    ? c.secondaryContent.position
                    : undefined
                }
                orientation={orientation}
                highlightFirst={highlightFirst}
                data={c}
              />
            </Col>
          ))}
        </Row>
        <Row className="card-grid-footer-row">
          <Col xs={12}>
            <div
              className="card-grid-footer-description"
              dangerouslySetInnerHTML={{ __html: footerDescription }}
            />
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default StudentUI;
