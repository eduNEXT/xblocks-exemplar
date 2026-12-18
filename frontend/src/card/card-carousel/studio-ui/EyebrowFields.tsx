import { useId } from 'react';
import { Button, Form } from '@openedx/paragon';
import { useFormikContext } from 'formik';
import type { InitData } from '@/card/card-carousel/types';
import IconSelector from '@/card/common/studio-ui/secondary-content/IconSelector';

export default function EyebrowFields({ cardIndex }: { cardIndex: number }) {
  const { values, setFieldValue } = useFormikContext<InitData>();
  const prefix = `cards[${cardIndex}].eyebrow`;
  const eyebrow = values.cards[cardIndex].eyebrow;
  const inputId = useId();
  const text = eyebrow?.text ?? '';
  const icon = eyebrow?.icon ?? '';
  const iconDescriptionId = `${inputId}-icon-description`;
  let describedBy: string | undefined;
  if (icon) {
    describedBy = iconDescriptionId;
  }

  return (
    <div className="mb-3">
      <div className="d-flex align-items-start">
        <Form.Group className="flex-grow-1 mr-2" controlId={inputId}>
          <Form.Label>Eyebrow text</Form.Label>
          <Form.Control
            value={text}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setFieldValue(prefix, { text: event.currentTarget.value, icon })
            }
          />
        </Form.Group>
        <Form.Group>
          <span className="pgn__form-label d-block">Eyebrow icon</span>
          <IconSelector
            currentIcon={icon}
            onIconSelected={(selectedIcon) =>
              setFieldValue(prefix, { text, icon: selectedIcon })
            }
            aria-label="Eyebrow icon"
            aria-describedby={describedBy}
          />
          {icon && (
            <span id={iconDescriptionId} className="sr-only">
              Selected icon: {icon.replaceAll('_', ' ')}
            </span>
          )}
        </Form.Group>
      </div>
      {text && icon && (
        <Button
          variant="link"
          size="sm"
          className="p-0 mr-3"
          type="button"
          onClick={() => setFieldValue(prefix, { text, icon: '' })}
        >
          Remove icon
        </Button>
      )}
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
