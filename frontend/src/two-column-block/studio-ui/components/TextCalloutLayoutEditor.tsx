import { Col, ColorPicker, Form, Row } from '@openedx/paragon';
import type {
  Alignment,
  FontSize,
  TextCalloutLayoutData,
} from '../../apiTypes';
import { type ChangeEvent } from 'react';

type TextCalloutLayoutEditorProps = {
  data: TextCalloutLayoutData;
  onUpdate: (layoutData: TextCalloutLayoutData) => void;
};

export const TextCalloutLayoutEditor = ({
  data,
  onUpdate,
}: TextCalloutLayoutEditorProps) => {
  return (
    <>
      <Form.Group className="two-column-editor-field">
        <Form.Label>Text</Form.Label>
        <Form.Control
          value={data.content}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onUpdate({
              ...data,
              content: e.target.value,
            })
          }
          placeholder="Enter text"
        />
      </Form.Group>

      <Row xs={2}>
        <Col>
          <Form.Group className="two-column-editor-field">
            <Form.Label>Text alignment</Form.Label>
            <Form.Control
              value={data.alignment}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onUpdate({
                  ...data,
                  alignment: e.target.value as Alignment,
                })
              }
              as="select"
            >
              <option value="start">Left-aligned</option>
              <option value="center">Centered</option>
              <option value="end">Right-aligned</option>
            </Form.Control>
          </Form.Group>

          <Form.Group className="two-column-editor-inline-color-field">
            <Form.Label>Background color</Form.Label>
            <ColorPicker
              color={data.backgroundColor}
              setColor={(backgroundColor: string) =>
                onUpdate({ ...data, backgroundColor })
              }
              size="sm"
            />
          </Form.Group>
        </Col>

        <Col>
          <Form.Group className="two-column-editor-field">
            <Form.Label>Font size</Form.Label>
            <Form.Control
              value={data.fontSize}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onUpdate({
                  ...data,
                  fontSize: e.target.value as FontSize,
                })
              }
              as="select"
            >
              <option value="small">Small</option>
              <option value="large">Large</option>
            </Form.Control>
          </Form.Group>

          <Form.Group className="two-column-editor-inline-color-field">
            <Form.Label>Text color</Form.Label>
            <ColorPicker
              color={data.color}
              setColor={(color: string) => onUpdate({ ...data, color })}
              size="sm"
            />
          </Form.Group>
        </Col>
      </Row>
    </>
  );
};
