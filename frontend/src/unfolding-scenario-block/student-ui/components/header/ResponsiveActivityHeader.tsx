import { breakpoints, useMediaQuery } from '@openedx/paragon';
import { type ActivityHeaderProps } from './header-common';
import { DesktopActivityHeader } from './DesktopActivityHeader';
import { MobileActivityHeader } from './MobileActivityHeader';
import { TabletActivityHeader } from './TabletActivityHeader';

export const ResponsiveActivityHeader = ({
  onClose,
  title,
  onReset,
  activeScenarioIndex,
  totalScenarios,
}: ActivityHeaderProps) => {
  const isMobile = useMediaQuery({ maxWidth: breakpoints.extraSmall.maxWidth });
  const isTabletOrSmaller = useMediaQuery({
    maxWidth: breakpoints.large.maxWidth,
  });

  if (isMobile) {
    return (
      <MobileActivityHeader
        onClose={onClose}
        title={title}
        activeScenarioIndex={activeScenarioIndex}
        totalScenarios={totalScenarios}
      />
    );
  } else if (isTabletOrSmaller) {
    return (
      <TabletActivityHeader
        onClose={onClose}
        title={title}
        onReset={onReset}
        activeScenarioIndex={activeScenarioIndex}
        totalScenarios={totalScenarios}
      />
    );
  } else {
    return (
      <DesktopActivityHeader
        onClose={onClose}
        title={title}
        onReset={onReset}
        activeScenarioIndex={activeScenarioIndex}
        totalScenarios={totalScenarios}
      />
    );
  }
};
