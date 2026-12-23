import type { Eyebrow } from '@/card/card-carousel/types';

interface CardEyebrowProps {
  eyebrow: Eyebrow;
}

function CardEyebrow({ eyebrow }: CardEyebrowProps) {
  const { text, icon } = eyebrow;

  return (
    <span className="card-carousel-eyebrow">
      {icon && (
        <span className="material-icons-outlined" aria-hidden="true">
          {icon}
        </span>
      )}
      {text && <span>{text}</span>}
    </span>
  );
}

export default CardEyebrow;
