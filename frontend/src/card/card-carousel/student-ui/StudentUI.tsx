import { CardCarousel } from '@openedx/paragon';
import type { XBlockRuntime } from '@opencraft/xblock-react-utils';
import { type InitData } from '@/card/card-carousel/types';
import ComplexCard from '@/card/common/student-ui/ComplexCard';
import CarouselNavigation from './CarouselNavigation';
import CarouselCardCountContext from './CarouselCardCountContext';

interface StudentUIProps {
  runtime: XBlockRuntime;
  initData: InitData;
}

function StudentUI({
  initData: { cards, displayName, backgroundColor, imagePosition = 'start' },
}: StudentUIProps) {
  const verticalCardSizes = { sm: 12, md: 8, lg: 6, xl: 6 };
  const horizontalCardSizes = { sm: 12, md: 10, lg: 10, xl: 11 };
  let columnSizes: Record<string, number> = { sm: 12 };
  if (cards.length > 1) {
    // We need a columnSizes for CardCarousel
    // Hence, if we have a single horizontal card we set the carousel to use horizontal sizing,
    // so that design looks presentable (horizontal cards are wider).
    const hasHorizontalCard = cards.some(
      (card) => card.orientation === 'HORIZONTAL',
    );
    columnSizes = hasHorizontalCard ? horizontalCardSizes : verticalCardSizes;
  }

  return (
    <div className="card-carousel-xblock" style={{ backgroundColor }}>
      <div className="card-carousel-container">
        <CarouselCardCountContext.Provider value={cards.length}>
          <CardCarousel
            ariaLabel={displayName}
            title={displayName ? <h3>{displayName}</h3> : ''}
            canScrollHorizontal={true}
            disableOpacityMasks={true}
            columnSizes={columnSizes}
            CardCarouselControls={CarouselNavigation}
          >
            {cards.map((card, index) => {
              const eyebrow = card.eyebrow;
              return (
                <ComplexCard
                  key={index}
                  orientation={card.orientation}
                  data={card}
                  imagePosition={imagePosition}
                  beforeTitle={
                    eyebrow && (eyebrow.text || eyebrow.icon) ? (
                      <span className="card-carousel-eyebrow">
                        {eyebrow.icon && (
                          <span
                            className="material-icons-outlined"
                            aria-hidden={eyebrow.text ? true : undefined}
                            role={eyebrow.text ? undefined : 'img'}
                            aria-label={
                              eyebrow.text
                                ? undefined
                                : eyebrow.icon.replaceAll('_', ' ')
                            }
                          >
                            {eyebrow.icon}
                          </span>
                        )}
                        {eyebrow.text && <span>{eyebrow.text}</span>}
                      </span>
                    ) : undefined
                  }
                />
              );
            })}
          </CardCarousel>
        </CarouselCardCountContext.Provider>
      </div>
    </div>
  );
}

export default StudentUI;
