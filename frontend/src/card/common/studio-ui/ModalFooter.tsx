import { useContext } from 'react';
import { Button, ModalDialog, Stack } from '@openedx/paragon';
import { RuntimeContext } from '@opencraft/xblock-react-utils';

interface ModalFooterProps {
  showingEditor: boolean;
  saveError?: string;
  onContinue: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function ModalFooter({
  showingEditor,
  saveError,
  onContinue,
}: ModalFooterProps) {
  const { runtime } = useContext(RuntimeContext);
  return (
    <ModalDialog.Footer
      className="border-top flex-wrap"
      style={{ zIndex: '3' }}
    >
      {saveError && (
        <div className="w-100 mb-2 text-danger" role="alert">
          {saveError}
        </div>
      )}
      <Stack direction="horizontal" gap={4}>
        <Button
          variant="light"
          className="action-button"
          onClick={() => runtime.notify('cancel', {})}
          type="button"
        >
          Cancel
        </Button>
        {showingEditor ? (
          <Button variant="primary" type="submit" className="save-button">
            Save
          </Button>
        ) : (
          <Button
            type="button"
            variant="primary"
            className="save-button"
            onClick={onContinue}
          >
            Continue
          </Button>
        )}
      </Stack>
    </ModalDialog.Footer>
  );
}
