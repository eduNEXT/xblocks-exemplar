import { Icon, IconButton, Button } from '@openedx/paragon';
import { ArrowOutward, KeyboardReturn } from '@openedx/paragon/icons';
import { OptionComponent } from './OptionComponent';
import { type Scenario } from '@/unfolding-scenario-block/apiTypes';
import { OptionFeedbackContent } from './OptionFeedback';

interface DesktopScenarioViewProps {
  scenario: Scenario;
  activeOptionIndex: number | null;
  preSelectedOptions: Set<number>;
  isContinueEnabled: boolean;
  onContinue: () => void;
  onSelectOption: (i: number | null) => void;
}

export const DesktopScenarioView = ({
  scenario,
  activeOptionIndex,
  preSelectedOptions,
  isContinueEnabled,
  onContinue,
  onSelectOption,
}: DesktopScenarioViewProps) => {
  const isOptionSelected: boolean = activeOptionIndex !== null;
  return (
    <div className="h-100">
      <div
        className="position-relative w-100 h-100"
        style={{ overflowX: 'hidden' }}
      >
        <div
          className={`w-50 position-absolute scenario-gutter pt-4.5 pb-4 ${isOptionSelected ? 'active' : ''} options-pane options-pane-1`}
        >
          <div>
            <h5 className="text-interact-accent">{scenario.heading}</h5>
            <div
              className="scenario-body text-interact-content"
              dangerouslySetInnerHTML={{ __html: scenario.description }}
            />
            <div className="scenario-instruction-title d-flex align-items-center mt-4.5 mb-2">
              <div className="arrow-bubble">
                <Icon src={ArrowOutward} />
              </div>
              <span className="text-interact-headings font-size-medium font-weight-bold pl-2">
                {scenario.instructionTitle}
              </span>
            </div>
            <div
              className="text-interact-content"
              dangerouslySetInnerHTML={{
                __html: scenario.instructionDescription,
              }}
            />
          </div>
        </div>
        <div
          className={`d-flex flex-column w-50 position-absolute scenario-gutter pt-4.5 pb-4 ${isOptionSelected ? 'active' : ''} options-pane options-pane-2`}
        >
          <div className="flex-grow-1">
            <div className="d-flex">
              {isOptionSelected && (
                <div className="d-flex mr-3 align-items-center">
                  <IconButton
                    className="text-icon-action-sec-neutral"
                    src={KeyboardReturn}
                    alt="Return"
                    onClick={() => onSelectOption(null)}
                  />
                </div>
              )}
              <div className="flex-grow-1">
                <h5 className="scenario-prompt text-interact-headings mb-4.5">
                  {scenario.prompt}
                </h5>
                <div className="d-flex flex-column">
                  {scenario.options.map((option, i) => (
                    <OptionComponent
                      active={activeOptionIndex === i}
                      onClick={() => onSelectOption(i)}
                      preSelected={preSelectedOptions.has(i)}
                    >
                      {option.value}
                    </OptionComponent>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-end">
            <Button
              variant="primary"
              disabled={!isContinueEnabled}
              onClick={onContinue}
            >
              Continue
            </Button>
          </div>
        </div>
        <div
          className={`w-50 p-6 position-absolute d-flex flex-column align-items-start justify-content-center ${isOptionSelected ? 'active' : ''} options-pane options-pane-3`}
        >
          {activeOptionIndex !== null ? (
            <OptionFeedbackContent
              option={scenario.options[activeOptionIndex]}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
