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
          value={values.imagePosition ?? 'start'}
          onChange={handleChange}
          aria-describedby="carousel-image-position-help"
        >
          <option value="start">Start</option>
          <option value="end">End</option>
        </Form.Control>
        <Form.Text id="carousel-image-position-help">
          Applies to all cards with regular images. Start places the image above
          the text in vertical cards and to its left in horizontal cards. End
          places it below or to the right. When cards stack on small screens,
          Start is above and End is below. Background images are unchanged.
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
