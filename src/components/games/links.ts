/** WhatsApp support line already published on the Contact page. */
const WHATSAPP = 'https://wa.me/923367135319';

/** Prefilled WhatsApp message asking ArenaX to add a game. */
export const requestGameUrl = (game: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(`Hi ArenaX! I want tournaments for ${game}.`)}`;

export const suggestGameUrl = () =>
  `${WHATSAPP}?text=${encodeURIComponent('Hi ArenaX! The next game you should add is: ')}`;
