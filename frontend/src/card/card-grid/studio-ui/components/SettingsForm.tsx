import Button from '@openedx/paragon/dist/Button';
import Form from '@openedx/paragon/dist/Form';
import Stack from '@openedx/paragon/dist/Stack';
import ColorPicker from '@openedx/paragon/dist/ColorPicker';

import { useFormikContext } from 'formik';
import type { InitData } from '@/card/card-grid/types';

export default function SettingsForm() {
  const { values, setFieldValue } = useFormikContext<InitData>();

  const highlightPosition = values.highlightPosition ?? 'end';
  const icons =
    values.orientation === 'VERTICAL'
      ? { start: 'arrow_upward', end: 'arrow_downward' }
      : { start: 'arrow_back', end: 'arrow_forward' };

  return (
    <div className="card-studio-form">
      <Form.Group
        className="card-studio-field"
        role="group"
        aria-label="Card Layout"
      >
        <Form.Label>Card Layout</Form.Label>
        <Form.Text>
          Choose whether cards in this grid use a vertical or horizontal layout.
        </Form.Text>
        <Stack direction="horizontal" className="card-grid-layout-options">
          <Button
            className="card-grid-layout-option"
            type="button"
            aria-pressed={values.orientation === 'VERTICAL'}
            variant={
              values.orientation === 'VERTICAL'
                ? 'outline-success'
                : 'outline-secondary'
            }
            onClick={() => setFieldValue('orientation', 'VERTICAL')}
          >
            <p className="card-grid-layout-option-icon" aria-hidden="true">
              <span className="material-icons-outlined">splitscreen</span>
            </p>
            <p className="card-grid-layout-option-title">
              <strong>Vertical Cards</strong>
            </p>
            <p className="card-grid-layout-option-description">
              Content sits above and below
            </p>
          </Button>
          <Button
            className="card-grid-layout-option"
            type="button"
            aria-pressed={values.orientation === 'HORIZONTAL'}
            variant={
              values.orientation === 'HORIZONTAL'
                ? 'outline-success'
                : 'outline-secondary'
            }
            onClick={() => setFieldValue('orientation', 'HORIZONTAL')}
          >
            <p className="card-grid-layout-option-icon" aria-hidden="true">
              <span className="material-icons-outlined">vertical_split</span>
            </p>
            <p className="card-grid-layout-option-title">
              <strong>Horizontal Cards</strong>
            </p>
            <p className="card-grid-layout-option-description">
              Content sits side-by-side
            </p>
          </Button>
        </Stack>
      </Form.Group>
      <Form.Group
        className="card-studio-field"
        role="group"
        aria-label="Highlight position"
      >
        <Form.Label>Highlight position</Form.Label>
        <Form.Text>
          Choose where highlighted text appears across all cards.
        </Form.Text>
        <Stack direction="horizontal" className="card-grid-layout-options">
          {(['start', 'end'] as const).map((position) => (
            <Button
              key={position}
              type="button"
              className="card-grid-layout-option"
              variant={
                highlightPosition === position
                  ? 'outline-success'
                  : 'outline-secondary'
              }
              aria-pressed={highlightPosition === position}
              onClick={() => setFieldValue('highlightPosition', position)}
            >
              <p className="card-grid-layout-option-icon" aria-hidden="true">
                <span className="material-icons-outlined">
                  {icons[position]}
                </span>
              </p>
              <p className="card-grid-layout-option-title">
                <strong>{position === 'start' ? 'Start' : 'End'}</strong>
              </p>
              <p className="card-grid-layout-option-description">
                At the {position} of the card content
              </p>
            </Button>
          ))}
        </Stack>
      </Form.Group>
      <Form.Group className="card-studio-field card-studio-field--last">
        <Form.Label>Background Color</Form.Label>
        <ColorPicker
          color={values.backgroundColor}
          setColor={(color: string) => setFieldValue('backgroundColor', color)}
        />
      </Form.Group>
    </div>
  );
}
