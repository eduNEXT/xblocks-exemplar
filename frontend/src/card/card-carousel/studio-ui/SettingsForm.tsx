import Form from '@openedx/paragon/dist/Form';
import ColorPicker from '@openedx/paragon/dist/ColorPicker';
import { useFormikContext } from 'formik';
import type { InitData } from '@/card/card-carousel/types';

export default function CreateCarouselForm() {
  const { values, setFieldValue, handleChange } = useFormikContext<InitData>();

  return (
    <div className="card-studio-form">
      <Form.Group className="card-studio-field">
        <Form.Label>Display Name</Form.Label>
        <Form.Text muted>Name of the XBlock component in Studio.</Form.Text>
        <Form.Control
          type="text"
          name="displayName"
          value={values.displayName}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group
        className="card-studio-field"
        controlId="carousel-image-position"
      >
        <Form.Label>Image position</Form.Label>
        <Form.Control
          as="select"
          name="imagePosition"
          value={values.imagePosition ?? 'left'}
          onChange={handleChange}
          aria-describedby="carousel-image-position-help"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
        </Form.Control>
        <Form.Text id="carousel-image-position-help">
          Applies to all horizontal cards with regular images. Images stay above
          the text on small screens. Vertical cards and background images are
          unchanged.
        </Form.Text>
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
