import { useWindowSize, breakpoints } from '@openedx/paragon';
import { Button } from '@openedx/paragon';
import {
  type InteractionType,
  type Outcome,
  type Scenario,
} from '../../apiTypes';
import { Close, Replay } from '@openedx/paragon/icons';
import { OutcomeSelectedOptions } from './OutcomeSelectedOptions';

interface OutcomeProps {
  outcome: Outcome;
  interactionType: InteractionType;
  scenarios: Scenario[];
  selectedOptions: Map<number, number>;
  onRestart: () => void;
  onExit: () => void;
  imageURL: string;
}

export const OutcomeComponent = ({
  outcome,
  interactionType,
  scenarios,
  selectedOptions,
  onRestart,
  onExit,
  imageURL,
}: OutcomeProps) => {
  const windowSize = useWindowSize();
  const width = windowSize.width || window.innerWidth;

  let variant: 'mobile' | 'desktop' = 'desktop';
  if (width < breakpoints.extraSmall.maxWidth!) {
    variant = 'mobile';
  }

  return (
    <div className="d-flex flex-grow-1 flex-wrap mh-100 overflow-auto">
      <div
        className="p-4 bg-interact-default"
        style={{
          flex: `0 0 ${variant == 'desktop' ? '60%' : '100%'}`,
        }}
      >
        <h5 className="text-interact-accent">{outcome.heading}</h5>
        <div
          className="text-interact-content pb-3"
          dangerouslySetInnerHTML={{ __html: outcome.description }}
        />
        {/* Only "Select One" locks in the learner's choices, so the record is
            never shown for "Explore" even if the saved flag says otherwise. */}
        {outcome.displaySelectedOptions && interactionType === 'SelectOne' && (
          <OutcomeSelectedOptions
            scenarios={scenarios}
            selectedOptions={selectedOptions}
          />
        )}
      </div>
      <div
        className="d-flex flex-column"
        style={{
          flex: `0 0 ${variant == 'desktop' ? '40%' : '100%'}`,
          backgroundImage: `linear-gradient(to bottom, transparent 60%, #FFF), url("${imageURL}")`,
          backgroundSize: 'cover',
          minHeight: '10rem',
        }}
      >
        <div className="fixed-bottom align-content-end text-right p-3 m-3">
          <Button
            variant="outline-primary"
            size="lg"
            iconAfter={Replay}
            className={`rounded-pill ${variant == 'mobile' ? 'w-100 mb-3' : ''}`}
            onClick={onRestart}
            block={variant == 'mobile'}
          >
            Restart
          </Button>
          <Button
            variant="primary"
            size="lg"
            iconAfter={Close}
            className={`rounded-pill ${variant == 'mobile' ? 'w-100' : 'ml-3'}`}
            onClick={onExit}
            block={variant == 'mobile'}
          >
            Exit
          </Button>
        </div>
      </div>
    </div>
  );
};
