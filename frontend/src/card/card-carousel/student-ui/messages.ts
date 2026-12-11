import { defineMessages } from 'react-intl';

const messages = defineMessages({
  previousCard: {
    id: 'cardCarousel.navigation.previousCard',
    defaultMessage: 'Previous card',
    description:
      'Accessible label of the arrow button that scrolls the card carousel back by one card.',
  },
  nextCard: {
    id: 'cardCarousel.navigation.nextCard',
    defaultMessage: 'Next card',
    description:
      'Accessible label of the arrow button that scrolls the card carousel forward by one card.',
  },
  chooseCard: {
    id: 'cardCarousel.navigation.chooseCard',
    defaultMessage: 'Choose a card',
    description:
      'Accessible label of the group of dot buttons, one per card, below the card carousel.',
  },
  goToCard: {
    id: 'cardCarousel.navigation.goToCard',
    defaultMessage: 'Go to card {position} of {total}',
    description:
      'Accessible label of a dot button that scrolls the card carousel to one card. {position} is the card number, {total} the number of cards.',
  },
  currentCard: {
    id: 'cardCarousel.navigation.currentCard',
    defaultMessage: 'Card {position} of {total}',
    description:
      'Screen reader announcement after the card carousel settles on a card. {position} is the card number, {total} the number of cards.',
  },
});

export default messages;
