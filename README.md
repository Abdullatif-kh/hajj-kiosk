<div align="center">

<img src="assets/favicon.svg" alt="Hajj Kiosk logo" width="72" height="72">

# Hajj Kiosk

**A touchscreen kiosk for booking a Tawaf or Sa'ee time slot at Al-Masjid Al-Haram, designed around the people who will use it.**

Choose a service, pick a time, pay, and collect a wristband in under two minutes, in any of eight languages, without reading a single instruction.

[**Open the kiosk**](https://hajj.abdullatifkh.com)

</div>

![Concept: the kiosk in the courtyard of Al-Masjid Al-Haram](docs/concept/kiosk-in-courtyard.webp)

## Why it exists

During Hajj, millions of pilgrims perform Tawaf and Sa'ee in the same few hours, and many of them need an electric cart to do it. A booking kiosk in the courtyards can spread them across time slots, but the people standing in front of it are not a typical kiosk audience. Many are elderly. Some use wheelchairs. Most are doing this once in their life, they come from dozens of language backgrounds, and they are standing in direct sunlight, in a crowd, in front of a screen that is not allowed to make a sound.

We designed the kiosk for those people first. We followed the human-centred design cycle: **analysis** (who uses it, for what, where and on what), **design** (an interface built around those findings) and **evaluation** (testing every screen and fixing what failed). Every decision on this page traces back to a principle from our Human-Computer Interaction course.

![The service screen: three services and two ticket counters](docs/screenshots/02-service.webp)

## The booking, step by step

| Step | What the pilgrim does | What the kiosk does |
|---|---|---|
| 1 | Picks a language | Eight languages as large cards: Arabic, English, Urdu, French, Indonesian, Malay, Turkish and Bengali |
| 2 | Chooses Tawaf, Sa'ee or both, and the number of tickets | Counts regular tickets (gold wristband) and special needs tickets (blue wristband, free) separately, up to 10 in total |
| 3 | Picks a 15-minute slot | One row per hour with its four quarter-hour slots, under Today and Tomorrow. Full slots stay visible, struck through |
| 4 | Checks the booking | Four large tiles: service, time, tickets and total |
| 5 | Pays by card, phone or cash | An animation shows exactly what to do with the card or the banknote |
| 6 | Takes the booking number and wristbands | The number in large type, a silent video on wearing the wristband, and the cart pickup points |
| 7 | Rates the experience | Three faces, one tap, and the screen closes itself |

## The thinking behind it

### Designed for full sun and tired eyes

The kiosk stands outdoors. Every piece of text is at least 14 pixels on the smallest screen and grows with the display, grey text is dark enough to read in bright light, and no box holds more than a few words. A label sits above its value instead of being pushed to the far side of a row, so the eye never has to cross the screen to match them.

### One meaning per colour

Gold always means a regular ticket and blue always means special needs, from the first screen to the wristband in the pilgrim's hand. Gold is also the colour of the Haram itself: the band of the Kaaba's kiswa, the brass doors, the lamps. Deep green carries every primary action, so the next step is always the same colour in the same place.

### Every language is a first-class language

All eight languages are complete, not just the labels. Arabic and Urdu mirror the whole layout right to left: text, buttons, counters, the progress bar, the order of the rating faces and the direction of every arrow. Each language keeps its own clock (24-hour in French, Turkish and Indonesian, its own AM and PM words elsewhere) and its own way of writing a price. Every script has a typeface made for it: Almarai for Arabic, a clear face designed for Saudi use; IBM Plex Sans for the Latin-script languages; IBM Plex Sans Arabic for Urdu, which needs letters Almarai does not have; Noto Sans Bengali for Bengali.

### Pictures that need no words

The pilgrim recognises instead of reading. Tawaf is drawn as the Kaaba with the circuit moving counter-clockwise around it, as it does in real life. Sa'ee is drawn as the hills of Safa and Marwa with the green-lit stretch of the Mas'a between them. The payment screen shows a card being pushed up into a reader mounted above it, and a banknote going into the acceptor upright, short edge first, the way a real machine takes it.

<table>
<tr>
<td width="50%"><img src="docs/animations/card.webp" alt="Animation: a card pushed up into the reader, PIN dots, then approved"></td>
<td width="50%"><img src="docs/animations/cash.webp" alt="Animation: a banknote fed upright into the acceptor slot"></td>
</tr>
<tr>
<td align="center">Card: up into the reader, PIN, approved</td>
<td align="center">Cash: the note goes in upright, short edge first</td>
</tr>
</table>

### Calm, with motion that explains

Moving forward slides the next screen in from the direction you are reading toward, and the line in the progress bar fills to the new step; going back slides the other way. Choosing an option changes only that option, so nothing on the screen jumps, flickers or loses its scroll position. Nothing else moves for decoration.

### Respect for the place

Islamic geometric ornaments, an eight-fold star rosette and a six-fold honeycomb rosette drawn from exact geometry, appear faintly on the welcome screen and nowhere else. The kiosk makes no sound. The logo is a plain cart, because the service is a cart.

### A kiosk, not a web page

The kiosk fills any screen, landscape or portrait, from a 1024 × 768 panel to a 4K display or a 1080 × 1920 totem. Pictures cannot be dragged and there is no long-press or right-click menu. Every picture is loaded and decoded once and kept in memory, and the wristband video is held in memory too, so moving between screens never reloads anything. After the first visit an offline cache stores every file, so the kiosk opens instantly and keeps working if the connection drops.

## Design considerations

### PACT analysis

PACT (People, Activities, Contexts, Technologies) is how we studied the situation before drawing a single screen.

#### People

| Finding | Design decision |
|---|---|
| Elderly pilgrims, adults with children, wheelchair users | Large type and large touch targets on every screen. The kiosk stand has a height sensor that raises or lowers the screen, so a wheelchair user, a child and a tall adult all use it at eye level |
| A wheelchair user whose ticket is not marked as special needs is turned back at the gate | A dedicated special needs counter, in blue, on the same screen as the regular counter. The blue wristband is free, and cart staff give its holders priority |
| Pilgrims from Saudi Arabia, Pakistan, Indonesia, Malaysia, Turkey, Bangladesh, francophone Africa and many more | Eight complete languages, with right-to-left layouts for Arabic and Urdu |
| A pilgrim may be carrying bags or holding a child | **Fitts' law:** the Continue button is the largest target on every screen and always in the same bottom corner |

#### Activities

| Finding | Design decision |
|---|---|
| A well-defined, sequential task | One screen per step. The pilgrim cannot skip ahead |
| Elderly users may need time to think | After one minute without a touch, a dialog asks whether to continue or start over. The whole session is capped at five minutes, chosen out of respect for older pilgrims |
| Slots are set by the Haram authority | Fixed 15-minute slots. No typing, so an invalid time cannot be entered |
| The next person in the queue is standing right behind you | The confirmation screen clears itself after 30 seconds |
| One pilgrim often books for a whole family | Up to 10 tickets in one booking, regular and special needs counted separately and both shown before payment |
| A pilgrim may get stuck | A physical red help button on the kiosk calls a staff member; the on-screen help button stands in for it |

#### Contexts

| Finding | Design decision |
|---|---|
| Buying and selling is not permitted inside the Haram | The kiosks stand in the outdoor courtyards |
| Devices near the Haram must not disturb worshippers | The kiosk makes no sound. Everything is communicated visually |
| The screen faces direct sunlight | High contrast, large type, white cards on a warm background, deep green for actions |
| Hajj is a once-in-a-lifetime, emotional journey | A calm interface: one action per screen, no pop-ups, no competing elements |

#### Technologies

| Finding | Design decision |
|---|---|
| Touchscreen only, no keyboard or mouse | Every step is a tap. Counters use large round buttons, languages are full cards |
| Kiosk screens differ in size and orientation | One layout that adapts to any size and both orientations |
| A card and contactless reader and a banknote acceptor | The method is chosen on screen first, then an animation shows the physical action |

### Design principles

| Principle | Where you see it |
|---|---|
| **Affordance** (Norman) | Service cards are large rounded tiles with a border, so they read as buttons. The + and − are round buttons next to the number they change |
| **Constraints** | The + button greys out when the two counters reach 10 together. Continue stays locked until the step is complete |
| **Visibility** | The service choice and both counters share one screen. Nothing is hidden in a menu |
| **Feedback** | A chosen card turns gold and shows a check mark. A tap on a locked control shakes it instead of showing an error. A full-screen spinner appears the moment you pay |
| **Natural mapping** | Back sits on the side you read from and Continue on the side you read toward |
| **Expectation** | Navigation always at the bottom, the primary action always in the same corner |
| **Perception** | Gold always means regular, blue always means special needs |
| **Attention** | One screen, one purpose, one primary button, a few large words per box |
| **Recognition over recall** | The Kaaba, the hills, the wheelchair symbol, the wristband ring, the card and the banknote need no label |
| **Memory** | The review screen repeats every choice, and the booking number is the largest text on screen because pilgrims photograph it |
| **Gestalt** | Proximity groups each counter into one unit; similarity makes all service cards behave the same; figure-ground puts white cards on a warm background; continuity joins the five steps into one journey |
| **Multimodal design** | Text and pictures carry the flow; a silent video of a pilgrim putting on the wristband adds a second channel for anyone who cannot read either language |

## Screens

| | |
|---|---|
| ![Language selection](docs/screenshots/01-language.webp) | ![Time slots, one row per hour](docs/screenshots/03-time.webp) |
| **Language.** Eight complete languages. | **Time.** One row per hour; full slots stay visible. |
| ![Review: service, time, tickets and total](docs/screenshots/04-review.webp) | ![Card payment](docs/screenshots/05-pay-card.webp) |
| **Review.** Four tiles, a few large words each. | **Card.** mada, Visa and Apple Pay accepted. |
| ![Cash payment](docs/screenshots/06-pay-cash.webp) | ![Confirmation](docs/screenshots/07-confirmation.webp) |
| **Cash.** The animation shows how the note goes in. | **Confirmation.** A number made to be photographed. |

![Rating: three faces, one tap](docs/screenshots/08-rating.webp)

![The kiosk on a phone-sized screen](docs/screenshots/10-phones.webp)

<p align="center">
  <img src="docs/screenshots/09-portrait.webp" alt="The service screen on a portrait totem" width="320"><br>
  <sub>The same kiosk on a portrait 1080 × 1920 totem.</sub>
</p>

![Concept: a closer view of the kiosk with its help button](docs/concept/kiosk-close-up.webp)

## Run it on a kiosk

It is plain HTML, CSS and JavaScript, with no build step and no server code.

**From the web.** Open https://hajj.abdullatifkh.com in the kiosk's browser in full-screen mode. In Chrome:

```bash
chrome --kiosk --noerrdialogs --disable-pinch https://hajj.abdullatifkh.com
```

After the first visit the kiosk is cached and keeps working offline.

The site is served by Cloudflare. Every push to `main` puts it online by itself: `wrangler.jsonc` holds the address and `.assetsignore` says which files are published.

**From a local copy.**

```bash
git clone https://github.com/Abdullatif-kh/hajj-kiosk.git
cd hajj-kiosk
python -m http.server 8000
```

Then open http://localhost:8000.

### Useful links

| Link | Opens |
|---|---|
| `?lang=ar` | The kiosk in a language: `ar`, `en`, `ur`, `fr`, `id`, `ms`, `tr`, `bn` |
| `?screen=summary` | A screen directly with a sample booking: `service`, `timeslot`, `summary`, `payment`, `confirmation`, `rating` |
| `?screen=payment&pay=cash` | The payment screen with a method already chosen |
| `?at=09:20` | A fixed time of day, for screenshots |
| `?still=1` | Animations and countdowns paused, for screenshots |

## Project layout

```
├── index.html                The page
├── sw.js                     Offline cache
├── assets/
│   ├── css/styles.css        The visual design, landscape and portrait
│   ├── js/assets.js          Loads pictures and the video once and keeps them in memory
│   ├── js/i18n.js            Every visible string in eight languages, with each one's clock and price format
│   ├── js/data.js            Prices, timings, languages and the time slot generator
│   ├── js/icons.js           Interface icons as inline SVG
│   ├── js/art.js             The animated card and cash illustrations
│   ├── js/app.js             Screens, the booking flow and the timers
│   ├── img/                  Tawaf and Sa'ee illustrations and the geometric ornaments
│   ├── pay/                  mada, Visa and Apple Pay marks
│   ├── video/                The wristband video (640 × 360, 136 KB, no sound)
│   └── flags/                Language flags
├── docs/                     Screenshots, animations and concept images used in this README
└── tools/layout-check.html   Opens every screen at 26 screen sizes in all eight languages and reports anything that overlaps or overflows
```

To add a language, copy the `en` block in `assets/js/i18n.js`, translate it, and add it to `LANGUAGES` in `assets/js/data.js`. Keep `{n}` in every sentence that has it. Prices and timings are in `assets/js/data.js`.

## Limits

- It is a front-end prototype. Slots, prices and booking numbers are generated in the browser, and payment is simulated. A real deployment would connect to the Haram authority's booking system and the payment terminal.
- The height-adjusting stand, the hardware help button and the card and cash readers are part of the design, not of this code.
- The pickup map is a schematic, not a real map of the Haram.
- The concept images are AI-generated visualisations of the kiosk, not photographs of a real installation.
- mada, Visa and Apple Pay are trademarks of their owners and appear only as payment acceptance marks. The mada mark comes from a public-domain acceptance sticker on Wikimedia Commons; the Visa and Apple Pay marks are the files published on Wikimedia Commons.

## Team

Designed and built for the Human-Computer Interaction course at the Islamic University of Madinah by:

- **Abdullatif Al-Khanbashi**
- **Moayad Bahashwan**
- **Abdulkarim Aljandabi**

## License

[MIT](LICENSE)
