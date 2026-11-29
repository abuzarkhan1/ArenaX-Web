# ArenaX design assets (website redesign ka source material)

Yeh folder `public/` se bahar hai, is liye deploy nahi hota. Yahan raw source material rakha hai.
Website par lagane se pehle har image ko crop, compress aur (jahan zarurat ho) blur kar ke `public/` mein dalna hai.

## App screenshots

### Player (2026-11-29 ko mile)
| File | Screen |
|---|---|
| `app-screens/player/01-home.webp` | Home: wallet chips, quick actions, featured match card |
| `app-screens/player/02-bermuda-tournaments.webp` | Bermuda tournament list, filters, banner cards |
| `app-screens/player/03-tournament-details.webp` | Tournament details: entry, pool, players, check-in |
| `app-screens/player/04-wallet.png` | Wallet: AX balance, Play / Winning balance, transactions |
| `app-screens/player/05-leaderboard.png` | Leaderboard: podium + rows, dummy players ke saath (XenoPK, Hamza.FF, Raptor99, SilentAim, Zaryab_X, NightOwl) |
| `app-screens/player/05-leaderboard-skeleton.png` | Asli screenshot (loading/skeleton state), sirf reference ke liye |
| `app-screens/player/06-profile.png` | Profile: game identity, account details (email aur phone blur kiye hue) |

Note: dummy leaderboard players sirf illustration ke liye hain, asli users nahi.

### Organizer (2026-11-29 ko mile)
| File | Screen |
|---|---|
| `app-screens/organizer/01-dashboard.png` | Organizer dashboard: active / pending / draft / completed, total earnings |
| `app-screens/organizer/02-my-tournaments.png` | My Tournaments: filters (All / Draft / Live / Completed), manage cards |
| `app-screens/organizer/03-manage-tournament.png` | Manage Tournament: teams, room details, announcements, results, brackets |
| `app-screens/organizer/04-create-tournament.png` | Create Tournament form |
| `app-screens/organizer/05-earnings.png` | Earnings: organizer balance, withdraw, brag card, revenue chart |
| `app-screens/organizer/06-profile.png` | Host profile: verified host badge, ratings & reviews |

## Rank badges
Free Fire ke rank badges (Bronze se Grandmaster tak, `public/ranks/refreshed/`) **jaise hain waise hi rahenge**. User ka faisla hai, in ko badalna nahi hai.

## App ka colour palette (screenshots se sample kiya)
| Token | Hex | Kahan use hota hai |
|---|---|---|
| Background | `#161616` | Screen ka background, bottom nav |
| Surface / card | `#1E1E20` | Cards |
| Surface tint (green) | `#181E1C` / `#151A18` | Active tab, icon circles |
| Primary green | `#3ECF8E` | JOIN, active tab, FAB, AX label, logo X |
| Green text (soft) | `#5FC499` | Prize pool amount |
| Gold / win | `#EEA527` | AX coin, WIN dot, Winning balance, FEATURED tag |
| Gold tag background | `#482B07` | FEATURED pill |
| Live red | `#FB7286` | LIVE badge |
| Live red background | `#311A20` | LIVE pill |

App ka mood: rounded cards (radius ~24px), pill buttons, uppercase letter-spaced labels, bold numbers.
Website ko inhi colours par rehna hai. Fark sirf yeh hoga ke website par gaming energy zyada hogi: Garena character art, banners aur motion.

## Website images kaise bante hain
`python -I scripts/build-art.py` chalao. Yeh script `ff-characters/assets` (Garena official art) aur `design-assets/app-screens` se WebP files bana kar `public/art/` aur `public/app/` mein rakhta hai.
