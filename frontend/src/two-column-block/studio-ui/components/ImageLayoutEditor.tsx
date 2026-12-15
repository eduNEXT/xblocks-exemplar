import { Form } from '@openedx/paragon';
import { URLFilePickerWrapper } from '../../../shared/components/URLFilePickerWrapper.tsx';
import type { XBlockConfig } from '../../../types.ts';
import type { ImageLayoutData } from '../../apiTypes';
import { type ChangeEvent, useCallback } from 'react';

type ImageLayoutEditorProps = {
  data: ImageLayoutData;
  onUpdate: (layoutData: ImageLayoutData) => void;
};

export const ImageLayoutEditor = ({
  data,
  onUpdate,
}: ImageLayoutEditorProps) => {
  const handleSetImageURL = useCallback(
    async (url: string) =>
      onUpdate({
        ...data,
        url,
      }),
    [data, onUpdate],
  );
  const handleURLChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) =>
      await handleSetImageURL(e.target.value),
    [handleSetImageURL],
  );
  return (
    <>
      <Form.Group className="two-column-editor-field">
        <Form.Label>Image Source URL</Form.Label>
        <URLFilePickerWrapper<XBlockConfig>
          setValue={handleSetImageURL}
          fileTypes={['image']}
        >
          <Form.Control
            value={data.url}
            onChange={handleURLChange}
            placeholder=""
          />
        </URLFilePickerWrapper>
      </Form.Group>

      <Form.Group className="two-column-editor-field">
        <Form.Label className="d-block">Alt text</Form.Label>
        <Form.Checkbox
          className="two-column-editor-checkbox"
          checked={data.decorative}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onUpdate({
              ...data,
              // clear any existing alt text if switching to decorative
              alt: e.target.checked ? '' : data.alt,
              decorative: e.target.checked,
            })
          }
        >
          Decorative image
        </Form.Checkbox>

        {!data.decorative && (
          <Form.Control
            value={data.alt}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onUpdate({
                ...data,
                alt: e.target.value,
              })
            }
            placeholder="Alt text"
          />
        )}
      </Form.Group>

      <Form.Group className="two-column-editor-field">
        <Form.Label>Image link (optional)</Form.Label>
        <Form.Control
          value={data.onClickUrl}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onUpdate({
              ...data,
              onClickUrl: e.target.value,
            })
          }
          placeholder="URL"
        />
      </Form.Group>
    </>
  );
};
