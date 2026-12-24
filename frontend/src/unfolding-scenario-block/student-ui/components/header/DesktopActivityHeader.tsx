import { Row, Col } from '@openedx/paragon';
import { type ActivityHeaderProps } from './header-common';
import { ScenarioStepper } from './ScenarioStepper';
import { ActivityCloseButton } from '../ActivityCloseButton';

export const DesktopActivityHeader = ({
  onClose,
  title,
  onReset,
  activeScenarioIndex,
  totalScenarios,
}: ActivityHeaderProps) => (
  <div className="sticky-top scenario-gutter bg-interact-default">
    <Row noGutters>
      <Col className="d-flex align-items-center">
        <h5 className="text-interact-headings">{title}</h5>
      </Col>
      <Col className="d-flex justify-content-center px-3">
        <ScenarioStepper
          variant="desktop"
          onReset={onReset}
          index={activeScenarioIndex}
          total={totalScenarios}
        />
      </Col>
      <Col className="d-flex justify-content-end align-items-center">
        <ActivityCloseButton onClose={onClose} />
      </Col>
    </Row>
  </div>
);
