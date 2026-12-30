import { breakpoints, useMediaQuery } from '@openedx/paragon';
import { Button, Sticky } from '@openedx/paragon';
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
  const isMobile = useMediaQuery({ maxWidth: breakpoints.extraSmall.maxWidth });

  const actions = (
    <Sticky
      position="bottom"
      className={`outcome-actions flex-wrap justify-content-end mt-auto pt-5 pb-4 shadow-none ${isMobile ? 'px-4' : 'scenario-gutter'}`}
    >
      <Button
        variant="outline-primary"
        iconAfter={Replay}
        className={isMobile ? 'w-100' : ''}
        onClick={onRestart}
      >
        Restart
      </Button>
      <Button
        variant="primary"
        iconAfter={Close}
        className={isMobile ? 'w-100' : ''}
        onClick={onExit}
      >
        Exit
      </Button>
    </Sticky>
  );

  return (
    <div className="d-flex flex-grow-1 flex-wrap mh-100 overflow-auto">
      <div
        className={`${isMobile ? 'p-4' : 'py-4 scenario-gutter'} bg-interact-default`}
        style={{
          flex: `0 0 ${isMobile ? '100%' : '60%'}`,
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
          flex: `0 0 ${isMobile ? '100%' : '40%'}`,
          backgroundImage: `url("${imageURL}")`,
          backgroundSize: 'cover',
          minHeight: '10rem',
        }}
      >
        {!isMobile && actions}
      </div>
      {isMobile && actions}
    </div>
  );
};
