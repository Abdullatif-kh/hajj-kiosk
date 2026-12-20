<div align="center">

<img src="assets/favicon.svg" alt="Hajj Kiosk logo" width="64" height="64">

# Hajj Kiosk

**A touchscreen kiosk for booking a Tawaf or Sa'ee time slot at Al-Masjid Al-Haram, designed with Human-Computer Interaction principles.**

Choose a service, pick a time, pay, and collect a wristband in under two minutes, in Arabic or English, without reading any instructions.

[**Open the kiosk**](https://abdullatif-kh.github.io/hajj-kiosk/)

</div>

![Concept: the kiosk in the courtyard of Al-Masjid Al-Haram](docs/concept/kiosk-in-courtyard.webp)

## Why it exists

During Hajj, millions of pilgrims perform Tawaf and Sa'ee in the same few hours. A booking kiosk in the courtyards can spread them across time slots, but the people using it are not a typical kiosk audience. Many are elderly, some use wheelchairs, most are doing this once in their life, and they come from dozens of language backgrounds. They stand in direct sunlight, in a crowd, and the kiosk cannot make a sound.

We designed the kiosk around those people first, following the human-centred design cycle: **analysis** (who uses it, for what, where, and on what), **design** (an interface built around those needs), and **evaluation** (testing every screen and fixing what failed). Every decision below traces back to a principle from our Human-Computer Interaction course.

## The booking, step by step

| Step | What the pilgrim does | What the kiosk does |
|---|---|---|
| 1 | Picks a language | Eight languages as large cards: Arabic, English, Urdu, French, Indonesian, Malay, Turkish and Bengali. Arabic and Urdu mirror the whole layout right to left |
| 2 | Chooses Tawaf, Sa'ee or both, and the number of tickets | Counts regular tickets (gold wristband, paid) and special needs tickets (blue wristband, free) separately, up to 10 in total |
| 3 | Picks a 15-minute slot | Shows the time now, then one row per hour with its four quarter-hour slots, grouped under Today and Tomorrow. Full slots stay visible, struck through |
| 4 | Reviews the booking | Repeats every choice and the total on one card |
| 5 | Pays by card, phone or cash | Shows an animation of the physical action for the chosen method |
| 6 | Takes the booking number and the wristbands | Shows the number in large type, a short video on wearing the wristband, and the cart pickup points |
| 7 | Rates the experience | Three faces, one tap. The screen closes itself |

![The service screen: three services and two ticket counters](docs/screenshots/02-service.webp)

## Visual identity

- **Gold and black, like the Haram itself.** The Kaaba's kiswa is black and gold, and gold runs through the Haram's metalwork, lamps and signage, so gold is the accent everywhere. Deep green carries the primary actions.
- **A typeface for each script:** Almarai for Arabic, a clear typeface designed for Saudi use; IBM Plex Sans for the Latin-script languages; IBM Plex Sans Arabic for Urdu, which needs letters Almarai does not have; Noto Sans Bengali for Bengali.
- **Islamic geometric ornaments** on the welcome screen only: an eight-fold star rosette and a six-fold honeycomb rosette, drawn from exact geometry as thin gold outlines and kept faint so they never compete with the content.
- **A logo that says what the service is:** an electric cart drawn in fine gold lines inside an eight-pointed star.
- **Motion with a purpose:** moving to the next step slides the new screen in from the direction you are reading toward, and the line in the progress bar fills to the new step. Going back slides the other way. Choosing an option changes only that option, so nothing on the screen jumps.

## Design considerations

### PACT analysis

PACT (People, Activities, Contexts, Technologies) is how we studied the situation before drawing a single screen.

#### People

| Finding | Design decision |
|---|---|
| Elderly pilgrims, adults with children, wheelchair users | Large type and large touch targets on every screen. The kiosk stand has a height sensor that raises or lowers the screen, so a wheelchair user, a child and a tall adult all use it at eye level without help |
| A wheelchair user whose ticket is not marked as special needs is turned back at the gate | A dedicated special needs counter, in blue, on the same screen as the regular counter rather than in a separate menu. The blue wristband is free, and cart staff are trained to give its holders priority |
| Pilgrims from Saudi Arabia, Pakistan, Indonesia, Malaysia, Turkey, Bangladesh, francophone Africa and many more | Eight languages. Arabic and Urdu mirror completely: text, buttons, counters, the order of the rating faces and the direction of every arrow. Each language keeps its own clock: 24-hour in French, Turkish and Indonesian, AM and PM elsewhere. Bengali uses a Bengali typeface |
| A pilgrim may be carrying bags or holding a child | **Fitts' law:** the Continue button is the largest target on every screen and always sits in the same bottom corner, so it can be hit in one tap |

#### Activities

| Finding | Design decision |
|---|---|
| A well-defined, sequential task | One screen per step. The pilgrim cannot skip ahead |
| Elderly users may need time to think | After one minute without a touch, a dialog asks whether to continue or start over. The whole session is capped at five minutes, a limit chosen out of respect for older pilgrims, then the kiosk resets |
| Slots are set by the Haram authority | Fixed 15-minute slots. No typing, so an invalid time cannot be entered |
| The next person in the queue is standing right behind you | The confirmation screen clears itself after 30 seconds so nobody can read someone else's booking |
| One pilgrim often books for a whole family | Up to 10 tickets in one booking, with regular and special needs counted separately and both shown on the summary before payment |
| A pilgrim may get stuck | A physical red help button on the kiosk calls a staff member. The on-screen help button stands in for it |

#### Contexts

| Finding | Design decision |
|---|---|
| Buying and selling is not permitted inside the Haram | The kiosks stand in the outdoor courtyards, not inside the building |
| The Presidency of the Two Holy Mosques asks devices not to disturb worshippers | The kiosk makes no sound at all. Everything is communicated visually |
| The screen faces direct sunlight | High contrast everywhere: white cards on a warm background, dark green for primary actions, no thin grey text for anything that matters |
| Hajj is a once-in-a-lifetime, emotional journey | A calm interface: one action per screen, no pop-ups, no competing elements |
| Services and times belong to the authority | The kiosk only shows the slots it is given |

#### Technologies

| Finding | Design decision |
|---|---|
| Touchscreen only, no keyboard or mouse | Every step is a tap. Counters use large round buttons, languages are full cards |
| Kiosk screens differ in size and orientation | The layout fills any screen, landscape or portrait, from a 1024 × 768 panel to a 4K display or a 1080 × 1920 totem |
| A card and contactless reader and a banknote acceptor | The method is chosen on screen first, then an animation shows exactly what to do with your hands |

<table>
<tr>
<td width="50%"><img src="docs/animations/card.webp" alt="Animation: a card pushed up into the reader, PIN dots, then approved"></td>
<td width="50%"><img src="docs/animations/cash.webp" alt="Animation: a banknote fed into the acceptor slot"></td>
</tr>
<tr>
<td align="center">Card: up into the reader above, PIN, approved</td>
<td align="center">Cash: the note goes in upright, short edge first</td>
</tr>
</table>

### Design principles

| Principle | Where you see it |
|---|---|
| **Affordance** (Norman) | Service cards are large rounded tiles with a border, so they read as buttons without a label. The + and − are round buttons next to the number they change |
| **Constraints** | The + button greys out when the two counters reach 10 together. Continue stays locked until the step is complete. Payment cannot be reached without a time slot |
| **Visibility** | The service choice and both counters share one screen. Nothing is hidden in a menu |
| **Feedback** | A chosen card turns gold and shows a check mark. A tap on a locked control shakes it instead of showing an error. A full-screen spinner appears the moment you pay |
| **Natural mapping** | Back sits on the side you read from and Continue on the side you read toward: right in English, left in Arabic |
| **Expectation** | Navigation is always at the bottom, the primary action always in the same corner, the current time always above the slot list |
| **Perception** | Gold always means a regular ticket and blue always means special needs, from the first screen to the wristband |
| **Attention** | One screen, one purpose, one primary button |
| **Recognition over recall** | The wheelchair symbol, the wristband ring, the card and the banknote need no label |
| **Memory** | Each screen shows two to four pieces of information. The summary repeats every choice, and the booking number is the largest text on screen because pilgrims photograph it |
| **Gestalt: proximity** | Each counter's buttons, number and label form one unit |
| **Gestalt: similarity** | All service cards share one size and one selected state, learned once |
| **Gestalt: figure-ground** | White cards stand out from the warm background, readable at a distance in bright light |
| **Gestalt: continuity** | The progress bar connects five steps into one journey |
| **Multimodal design** | The visual channel carries the whole flow. On the confirmation screen a short silent video of a pilgrim putting on the wristband adds a second channel, for pilgrims who cannot read either language |

![Confirmation in Arabic: booking number, wristbands, pickup points and the wristband video](docs/screenshots/10-confirmation-ar.webp)

## Screens

| | |
|---|---|
| ![Language selection](docs/screenshots/01-language.webp) | ![Fifteen-minute time slots](docs/screenshots/03-time.webp) |
| **Language.** Eight languages. | **Time.** One row per hour, full slots stay visible. |
| ![The booking summary in Arabic](docs/screenshots/04-summary-ar.webp) | ![Card payment](docs/screenshots/05-pay-card.webp) |
| **Summary, in Arabic.** The whole layout mirrors. | **Payment.** The animation shows what to do. |
| ![Confirmation](docs/screenshots/07-confirmation.webp) | ![Rating in Arabic, with Great on the right](docs/screenshots/08-rating-ar.webp) |
| **Confirmation.** A number made to be photographed. | **Rating.** Great comes first in the reading direction: on the right in Arabic. |

| | |
|---|---|
| ![Time slots in Urdu, right to left](docs/screenshots/11-time-ur.webp) | ![The service screen in Bengali](docs/screenshots/12-service-bn.webp) |
| **Urdu.** Right to left, like Arabic. | **Bengali.** Set in a Bengali typeface. |

<p align="center">
  <img src="docs/screenshots/09-portrait.webp" alt="The service screen on a portrait totem" width="320"><br>
  <sub>The same kiosk on a portrait 1080 × 1920 totem.</sub>
</p>

![Concept: a closer view of the kiosk with its help button](docs/concept/kiosk-close-up.webp)

## Run it on a kiosk

It is plain HTML, CSS and JavaScript, with no build step and no server code.

**From the web.** Open https://abdullatif-kh.github.io/hajj-kiosk/ in the kiosk's browser in full-screen mode. In Chrome, kiosk mode is:

```bash
chrome --kiosk --noerrdialogs --disable-pinch https://abdullatif-kh.github.io/hajj-kiosk/
```

**Offline.** Copy the folder to the device and serve it locally:

```bash
git clone https://github.com/Abdullatif-kh/hajj-kiosk.git
cd hajj-kiosk
python -m http.server 8000
```

Then open http://localhost:8000. The only things loaded from the internet are the fonts; without them the kiosk falls back to system fonts.

### Useful links

| Link | Opens |
|---|---|
| `?lang=ar` | The kiosk in Arabic |
| `?screen=summary` | A screen directly, with a sample booking: `service`, `timeslot`, `summary`, `payment`, `confirmation` or `rating` |
| `?screen=payment&pay=cash` | The payment screen with a method already chosen |
| `?still=1` | Animations paused, for screenshots |

## Project layout

```
├── index.html            The page
├── assets/
│   ├── css/styles.css    The visual design, including the landscape and portrait layouts
│   ├── js/i18n.js        Every visible string, in eight languages, with each one's clock and currency format
│   ├── js/data.js        Prices, timings, languages and the time slot generator
│   ├── js/icons.js       Interface icons as inline SVG
│   ├── js/art.js         The animated card and cash illustrations
│   ├── js/app.js         Screens, the booking flow and the timers
│   ├── img/              Tawaf and Sa'ee illustrations and the geometric ornaments
│   ├── video/            The wristband video (640 × 360, 136 KB, no sound)
│   └── flags/            Language flags
├── docs/                 Screenshots, animations and concept images used in this README
└── tools/layout-check.html  Opens every screen at 26 screen sizes in all eight languages and reports anything that overlaps or overflows
```

To add a language, copy the `en` block in `assets/js/i18n.js`, translate it, and add it to `LANGUAGES` in `assets/js/data.js`. Keep `{n}` in every sentence that has it. To change prices or timings, edit `assets/js/data.js`.

## Limits

- It is a front-end prototype. Slots, prices and booking numbers are generated in the browser, and payment is simulated. A real deployment would connect to the Haram authority's booking system and the payment terminal.
- The height-adjusting stand, the hardware help button and the card and cash readers are part of the design, not of this code.
- The pickup map is a schematic, not a real map of the Haram.
- The concept images are AI-generated visualisations of the kiosk, not photographs of a real installation.
- mada, Visa and Apple Pay are trademarks of their owners and appear only as payment acceptance marks. The mada mark is taken from a public-domain acceptance sticker on Wikimedia Commons; the Visa and Apple Pay marks are the files published on Wikimedia Commons.

## Team

Designed and built for the Human-Computer Interaction course at the Islamic University of Madinah by Abdullatif Al-Khanbashi, Moayad Bahashwan and Abdulkarim Aljandabi.

## License

[MIT](LICENSE)
