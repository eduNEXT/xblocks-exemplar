import { useId } from 'react';
import { Button, Form } from '@openedx/paragon';
import { useFormikContext } from 'formik';
import type { InitData } from '@/card/card-carousel/types';
import IconSelector from '@/card/common/studio-ui/secondary-content/IconSelector';

export default function EyebrowFields({ cardIndex }: { cardIndex: number }) {
  const { values, errors, submitCount, setFieldValue } =
    useFormikContext<InitData>();
  const prefix = `cards[${cardIndex}].eyebrow`;
  const eyebrow = values.cards[cardIndex].eyebrow;
  const inputId = useId();
  const text = eyebrow?.text ?? '';
  const icon = eyebrow?.icon ?? '';
  const cardErrors = submitCount ? errors.cards?.[cardIndex] : undefined;
  const eyebrowError =
    typeof cardErrors === 'object' ? cardErrors.eyebrow : undefined;
  const textError = icon ? eyebrowError : undefined;
  const iconError = icon ? undefined : eyebrowError;
  const iconDescriptionId = `${inputId}-icon-description`;

  return (
    <div className="mb-3">
      <div className="d-flex align-items-start">
        <Form.Group className="flex-grow-1 mr-2" controlId={inputId}>
          <Form.Label>Eyebrow text</Form.Label>
          <Form.Control
            value={text}
            isInvalid={Boolean(textError)}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setFieldValue(prefix, { text: event.currentTarget.value, icon })
            }
          />
          {textError && (
            <Form.Control.Feedback type="invalid">
              {textError}
            </Form.Control.Feedback>
          )}
        </Form.Group>
        <Form.Group>
          <span className="pgn__form-label d-block">Eyebrow icon</span>
          <IconSelector
            currentIcon={icon}
            onIconSelected={(selectedIcon) =>
              setFieldValue(prefix, { text, icon: selectedIcon })
            }
            aria-label="Eyebrow icon"
            aria-invalid={iconError ? true : undefined}
            aria-describedby={iconError || icon ? iconDescriptionId : undefined}
          />
          {iconError && (
            <Form.Text id={iconDescriptionId} className="text-danger">
              {iconError}
            </Form.Text>
          )}
          {icon && (
            <span id={iconDescriptionId} className="sr-only">
              Selected icon: {icon.replaceAll('_', ' ')}
            </span>
          )}
        </Form.Group>
      </div>
      {(text || icon) && (
        <Button
          variant="link"
          size="sm"
          className="p-0"
          type="button"
          onClick={() => setFieldValue(prefix, undefined)}
        >
          Remove eyebrow
        </Button>
      )}
    </div>
  );
}
