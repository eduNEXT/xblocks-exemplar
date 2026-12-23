import { useState } from 'react';
import Form from '@openedx/paragon/dist/Form';
import { useFormikContext } from 'formik';
import { URLFilePickerWrapper } from '@/shared/components/URLFilePickerWrapper.tsx';
import type { XBlockConfig } from '../../../../types.ts';
import type {
  FormDataPartial,
  ImageData,
  Orientation,
} from '@/card/common/types';

export default function ImageForm({
  cardIndex,
  enableImagePosition = false,
  enableImageSize = false,
}: {
  cardIndex: number;
  enableImagePosition?: boolean;
  enableImageSize?: boolean;
}) {
  const { values, handleChange, setFieldValue } =
    useFormikContext<FormDataPartial>();
  const [isDecorative, setIsDecorative] = useState(false);
  const card = values.cards[cardIndex];
  const prefix = `cards[${cardIndex}].secondaryContent`;
  const image = card.secondaryContent as ImageData;
  const orientation = (card as typeof card & { orientation?: Orientation })
    .orientation;
  let recommendation = null;

  switch (orientation) {
    case 'HORIZONTAL':
      recommendation =
        'Recommended image size: 700 × 1200 px. Use a portrait image to avoid cropping in the side panel.';
      break;
    case 'VERTICAL':
      recommendation =
        'Recommended image size: 1200 × 300 px. Use a wide banner image to avoid cropping.';
      break;
  }

  function handleDecorativeChange(e: React.ChangeEvent<HTMLInputElement>) {
    setIsDecorative(e.currentTarget.checked);
    if (e.currentTarget.checked) {
      setFieldValue(`${prefix}.altText`, '');
    }
  }

  return (
    <>
      {enableImageSize && !image.useAsBackground && (
        <Form.Group controlId={`card-${cardIndex}-image-size`}>
          <Form.Label>Image size</Form.Label>
          <Form.Control
            as="select"
            name={`${prefix}.size`}
            value={image.size ?? '1/3'}
            onChange={handleChange}
          >
            <option value="1/3">1/3 — 800 × 534 px</option>
            <option value="2/3">2/3 — 800 × 1068 px</option>
          </Form.Control>
          <Form.Control.Feedback type="default">
            Selecting 2/3 may make the row taller. Long text takes priority, so
            the image may occupy less than the selected share. Images fill the
            available area and may be cropped. Recommended dimensions are a
            guide; actual sizes vary with content and screen width.
          </Form.Control.Feedback>
        </Form.Group>
      )}
      <Form.Group>
        <Form.Label>Image Source URL</Form.Label>
        <URLFilePickerWrapper<XBlockConfig>
          setValue={(value) => setFieldValue(`${prefix}.location`, value)}
          fileTypes={['image']}
        >
          <Form.Control
            name={`${prefix}.location`}
            value={image.location}
            onChange={handleChange}
            placeholder="URL"
          />
        </URLFilePickerWrapper>
        {!image.useAsBackground && recommendation && (
          <Form.Text className="small">{recommendation}</Form.Text>
        )}
      </Form.Group>

      <Form.Group>
        <Form.Checkbox
          name={`${prefix}.useAsBackground`}
          checked={image.useAsBackground ?? false}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFieldValue(`${prefix}.useAsBackground`, e.currentTarget.checked)
          }
        >
          Use image as card background
        </Form.Checkbox>
        <Form.Text className="small">
          The image will fill the full card background. Text will appear over
          the image.
        </Form.Text>
      </Form.Group>

      <Form.Group>
        <Form.Label>Alt Text</Form.Label>
        <div className="mb-0">
          <Form.Checkbox
            checked={isDecorative}
            onChange={handleDecorativeChange}
            size="sm"
          >
            Decorative Image
          </Form.Checkbox>
        </div>
        <Form.Control
          name={`${prefix}.altText`}
          value={image.altText}
          onChange={handleChange}
          placeholder="Alt Text"
          disabled={isDecorative}
        />
      </Form.Group>
      {enableImagePosition && !image.useAsBackground && (
        <Form.Group controlId={`card-${cardIndex}-image-position`}>
          <Form.Label>Image position</Form.Label>
          <Form.Control
            as="select"
            name={`${prefix}.position`}
            value={image.position ?? 'start'}
            onChange={handleChange}
          >
            <option value="start">Start</option>
            <option value="end">End</option>
          </Form.Control>
          <Form.Control.Feedback type="default">
            Start places the image above the text in vertical cards and to its
            left in horizontal cards. End places it below or to the right. When
            cards stack on small screens, Start is above and End is below.
          </Form.Control.Feedback>
        </Form.Group>
      )}
    </>
  );
}
