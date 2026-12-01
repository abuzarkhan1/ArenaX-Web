/** WhatsApp support line already published on the Contact page. */
const WHATSAPP = 'https://wa.me/923169503739';

export const countryInterestUrl = () =>
  `${WHATSAPP}?text=${encodeURIComponent('Hi ArenaX! I want to play or host tournaments from: ')}`;

export const suggestGameUrl = () =>
  `${WHATSAPP}?text=${encodeURIComponent('Hi ArenaX! The next game you should add is: ')}`;
