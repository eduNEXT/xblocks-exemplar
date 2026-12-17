import { useContext, useMemo } from 'react';
import { Formik, type FormikErrors } from 'formik';
import {
  type CarouselCardData,
  type InitData,
} from '@/card/card-carousel/types';
import { newCard } from '@/card/common/utils';
import {
  RuntimeContext,
  saveStudioBlock,
  useHandlerUrl,
} from '@opencraft/xblock-react-utils';
import SettingsForm from '@/card/card-carousel/studio-ui/SettingsForm';
import CarouselEditor from '@/card/common/studio-ui/CardListEditor';
import StudioForm from '@/card/common/studio-ui/StudioForm';
import EyebrowFields from './EyebrowFields';

interface StudioUIProps {
  initData: InitData;
}

function validateEyebrows({ cards }: InitData): FormikErrors<InitData> {
  const errors: FormikErrors<CarouselCardData>[] = [];
  cards.forEach(({ eyebrow }, index) => {
    const hasText = Boolean(eyebrow?.text.trim());
    const hasIcon = Boolean(eyebrow?.icon);
    if (hasText && !hasIcon) {
      errors[index] = { eyebrow: 'Choose an eyebrow icon.' };
    }
    if (hasIcon && !hasText) {
      errors[index] = { eyebrow: 'Enter eyebrow text.' };
    }
  });
  return errors.length ? { cards: errors } : {};
}

function StudioUI({ initData }: StudioUIProps) {
  const { runtime } = useContext(RuntimeContext);
  const saveUrl = useHandlerUrl('studio_save');
  const initialData = useMemo(
    () =>
      initData.cards.length
        ? initData
        : {
            ...initData,
            cards: [newCard([], { orientation: 'HORIZONTAL' as const })],
          },
    [initData],
  );

  return (
    <Formik
      initialValues={initialData}
      validate={validateEyebrows}
      onSubmit={(values) => {
        saveStudioBlock<InitData>({
          saveUrl,
          data: values,
          runtime,
          errorMessage: 'Failed to save the card carousel.',
        });
      }}
    >
      {({ values, errors, submitCount }) => {
        const invalidCards = values.cards.flatMap(({ name, id }, index) =>
          errors.cards?.[index] ? [name || `Card #${id}`] : [],
        );
        const saveError =
          submitCount > 0 && invalidCards.length > 0
            ? `Complete the eyebrow text and icon under Content for: ${invalidCards.join(', ')}.`
            : undefined;
        return (
          <StudioForm
            id="card-carousel-studio-tabs"
            contentTab={
              <CarouselEditor
                enableCardOrientation
                renderBeforeTitle={(cardIndex) => (
                  <EyebrowFields cardIndex={cardIndex} />
                )}
              />
            }
            settingsTab={<SettingsForm />}
            saveError={saveError}
          />
        );
      }}
    </Formik>
  );
}

export default StudioUI;
