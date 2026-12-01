/** WhatsApp support line already published on the Contact page. */
const WHATSAPP = 'https://wa.me/923169503739';

export const suggestGameUrl = () =>
  `${WHATSAPP}?text=${encodeURIComponent('Hi ArenaX! The next game you should add is: ')}`;
