import * as React from 'react';
import { Col, Row } from '@openedx/paragon';
import { deriveStyles } from '../../lib/utils.ts';
import { type CoverBlockFields, TextAlignment } from '../../apiTypes.ts';

const Separator: React.FC<CoverBlockFields> = (props) => {
  const styles = deriveStyles(props);
  const position =
    props.text_alignment === TextAlignment.center
      ? undefined
      : props.text_alignment;
  // Centered covers keep their blank elements, so existing blocks do not move.
  const isShown = (text: string) => !position || !!text?.trim();
  return (
    <div
      className="xblock-cover-block separator-cover"
      data-testid="separator"
      data-alignment={position}
    >
      <div className="separator-cover-image-container">
        <img
          className="separator-cover-image"
          src={props.media_url}
          alt={props.media_alt_text}
        />
      </div>
      <Row className="separator-cover-content-row" noGutters={!!position}>
        <Col
          xs={12}
          md={10}
          lg={8}
          xl={6}
          className="separator-cover-content-column"
        >
          <div className="separator-cover-text-content">
            {isShown(props.top_header) && (
              <div
                className="separator-cover-top-header"
                style={styles.top_header}
              >
                {props.top_header}
              </div>
            )}
            {isShown(props.main_header) && (
              <h1
                className="separator-cover-main-header"
                style={styles.main_header}
              >
                {props.main_header}
              </h1>
            )}
            {isShown(props.subheader) && (
              <h4
                className="separator-cover-subheader"
                style={styles.subheader}
              >
                {props.subheader}
              </h4>
            )}
            {isShown(props.description) && (
              <p
                className="separator-cover-description"
                style={styles.description}
              >
                {props.description}
              </p>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Separator;
