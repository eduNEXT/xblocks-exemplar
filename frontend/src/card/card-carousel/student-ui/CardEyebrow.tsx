import type { Eyebrow } from '@/card/card-carousel/types';

interface CardEyebrowProps {
  eyebrow: Eyebrow;
}

function CardEyebrow({ eyebrow }: CardEyebrowProps) {
  const { text, icon } = eyebrow;
  const iconAriaProps: {
    'aria-hidden'?: boolean;
    role?: 'img';
    'aria-label'?: string;
  } = {};

  if (text) {
    iconAriaProps['aria-hidden'] = true;
  } else {
    iconAriaProps.role = 'img';
    iconAriaProps['aria-label'] = icon.replaceAll('_', ' ');
  }

  return (
    <span className="card-carousel-eyebrow">
      {icon && (
        <span className="material-icons-outlined" {...iconAriaProps}>
          {icon}
        </span>
      )}
      {text && <span>{text}</span>}
    </span>
  );
}

export default CardEyebrow;
