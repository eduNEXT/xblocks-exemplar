import type {
  InteractionType,
  Option,
} from '@/unfolding-scenario-block/apiTypes';
import {
  breakpoints,
  Button,
  Icon,
  IconButton,
  Sticky,
  useMediaQuery,
} from '@openedx/paragon';
import {
  Cancel,
  CheckCircleOutline,
  KeyboardReturn,
  Warning,
} from '@openedx/paragon/icons';

interface OptionFeedbackProps {
  option: Option;
  interactionType: InteractionType;
  isContinueEnabled: boolean;
  onContinue: () => void;
  onReturn: () => void;
}

// The separate page for feedback on a selected option, shown for mobile and tablet viewports.
export const OptionFeedback = ({
  option,
  interactionType,
  isContinueEnabled,
  onContinue,
  onReturn,
}: OptionFeedbackProps) => {
  const isMobile = useMediaQuery({ maxWidth: breakpoints.extraSmall.maxWidth });
  return (
    <div className="option-feedback-wrapper">
      <div className="option-feedback-wrapper-inner">
        <div className="flex-grow-1 d-flex flex-column justify-content-center">
          <h5 className="text-interact-headings">{option.value}</h5>
          <OptionFeedbackContent option={option} />
          <IconButton
            className="text-icon-action-sec-neutral mt-2 mb-4"
            src={KeyboardReturn}
            alt="Return"
            onClick={onReturn}
          />
        </div>
        {interactionType == 'SelectOne' && (
          <Sticky
            className={isMobile ? '' : 'justify-content-end'}
            position="bottom"
          >
            <Button
              variant="primary"
              className={`${isMobile ? 'w-100' : ''} mb-4`}
              disabled={!isContinueEnabled}
              onClick={onContinue}
            >
              Continue
            </Button>
          </Sticky>
        )}
      </div>
    </div>
  );
};

interface OptionFeedbackContentProps {
  option: Option;
}

export const OptionFeedbackContent = ({
  option,
}: OptionFeedbackContentProps) => {
  let iconSrc = null;
  let title = '';
  let variant = '';
  switch (option.type) {
    case 'Correct':
      iconSrc = CheckCircleOutline;
      title = 'Correct';
      variant = 'positive';
      break;
    case 'Incorrect':
      iconSrc = Cancel;
      title = 'Incorrect';
      variant = 'negative';
      break;
    case 'Warning':
      iconSrc = Warning;
      title = 'Warning';
      variant = 'warning';
  }

  return (
    <>
      <p className="d-flex">
        <Icon src={iconSrc} className={`text-icon-interact-${variant} mr-2`} />
        <span className={`text-feedback-${variant}`}>{title}</span>
      </p>
      {option.feedback ? (
        <p className="text-interact-content">{option.feedback}</p>
      ) : null}
    </>
  );
};
