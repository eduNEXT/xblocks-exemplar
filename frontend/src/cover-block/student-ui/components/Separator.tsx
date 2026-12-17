import * as React from 'react';
import { Col, Row } from '@openedx/paragon';
import { deriveStyles } from '../../lib/utils.ts';
import { type CoverBlockFields, DescriptionAlignment } from '../../apiTypes.ts';

const Separator: React.FC<CoverBlockFields> = (props) => {
  const styles = deriveStyles(props);
  // Keep the existing field name so saved Separator settings still work.
  const position =
    props.description_alignment === DescriptionAlignment.center
      ? undefined
      : props.description_alignment;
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
      <Row className="separator-cover-content-row">
        <Col
          xs={12}
          md={10}
          lg={8}
          xl={6}
          className="separator-cover-content-column"
        >
          <div className="separator-cover-text-content">
            {props.top_header?.trim() && (
              <div
                className="separator-cover-top-header"
                style={styles.top_header}
              >
                {props.top_header}
              </div>
            )}
            {props.main_header?.trim() && (
              <h1
                className="separator-cover-main-header"
                style={styles.main_header}
              >
                {props.main_header}
              </h1>
            )}
            {props.subheader?.trim() && (
              <h4
                className="separator-cover-subheader"
                style={styles.subheader}
              >
                {props.subheader}
              </h4>
            )}
            {props.description?.trim() && (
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
