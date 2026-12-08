import { Container } from '@openedx/paragon';
import { type ActivityHeaderProps } from './header-common';
import { ActivityCloseButton } from '../ActivityCloseButton';

export const MobileActivityHeader = ({
  onClose,
  title,
  activeScenarioIndex,
  totalScenarios,
}: Omit<ActivityHeaderProps, 'onReset'>) => {
  return (
    <div className="sticky-top d-flex mx-2 pt-4 pb-2 bg-interact-default">
      <Container fluid className="d-flex align-items-center">
        <ProgressCircle
          current={Math.min(activeScenarioIndex + 1, totalScenarios)}
          total={totalScenarios}
        />
        <div className="scenario-header-title px-2 mx-1 flex-grow-1">
          <h5 className="text-interact-headings m-0">{title}</h5>
          {activeScenarioIndex >= totalScenarios && (
            <small className="text-interact-accent mt-n1">
              <strong>Completed!</strong>
            </small>
          )}
        </div>
        <ActivityCloseButton onClose={onClose} />
      </Container>
    </div>
  );
};

interface ProgressCircleProps {
  current: number;
  total: number;
}

const ProgressCircle = ({ current, total }: ProgressCircleProps) => {
  const size = 56; // px; outside height and width of the progress circle
  const strokeWidth = 4; // px

  const cy = size / 2;
  const radius = cy - strokeWidth / 2;
  const circumference = 2 * radius * Math.PI;
  const fraction = total > 0 ? current / total : 0;
  const progress = circumference * (1 - fraction);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="flex-shrink-0"
      role="progressbar"
      aria-label="Scenario progress"
      aria-valuemin={0}
      aria-valuemax={Math.max(total, 1)}
      aria-valuenow={current}
      aria-valuetext={`${current} of ${total}`}
    >
      <circle
        r={radius}
        cx={cy}
        cy={cy}
        fill="none"
        stroke="var(--unfolding-scenario-color-interact-emphasis-inner)"
        strokeWidth={strokeWidth}
        strokeDashoffset={circumference - progress}
        strokeDasharray={circumference}
        transform={`rotate(${360 * fraction - 90} ${cy} ${cy})`}
      ></circle>
      <circle
        r={radius}
        cx={cy}
        cy={cy}
        fill="none"
        stroke="var(--unfolding-scenario-color-interact-raised-emphasis-inner)"
        strokeWidth={strokeWidth}
        strokeDashoffset={progress}
        strokeDasharray={circumference}
        transform={`rotate(-90 ${cy} ${cy})`}
      ></circle>
      <foreignObject x="0" y="0" width={size} height={size}>
        <div
          className="h-100 d-flex justify-content-center align-items-center text-interact-content"
          style={{ fontSize: '12px' }}
        >
          {current} of {total}
        </div>
      </foreignObject>
    </svg>
  );
};
