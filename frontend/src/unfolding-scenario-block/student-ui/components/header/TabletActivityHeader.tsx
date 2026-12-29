import { Row, Col } from '@openedx/paragon';
import { type ActivityHeaderProps } from './header-common';
import { ScenarioStepper } from './ScenarioStepper';
import { ActivityCloseButton } from '../ActivityCloseButton';

export const TabletActivityHeader = ({
  onClose,
  title,
  onReset,
  activeScenarioIndex,
  totalScenarios,
}: ActivityHeaderProps) => (
  <div className="sticky-top scenario-gutter pb-2 bg-interact-default">
    <Row noGutters>
      <Col className="d-flex align-items-center py-3">
        <h5 className="text-interact-headings m-0">{title}</h5>
      </Col>
      <Col className="d-flex justify-content-end align-items-center">
        <ActivityCloseButton onClose={onClose} />
      </Col>
    </Row>
    <Row noGutters>
      <Col className="d-flex justify-content-center">
        <ScenarioStepper
          variant="tablet"
          onReset={onReset}
          index={activeScenarioIndex}
          total={totalScenarios}
        />
      </Col>
    </Row>
  </div>
);
