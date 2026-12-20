// Mock data and the rules the kiosk follows. There is no backend: everything runs in the browser.

window.KIOSK = {
  // Timings, in seconds. Chosen in the PACT analysis (see README).
  SESSION_LIMIT: 300,   // a whole booking must finish within 5 minutes
  IDLE_AFTER: 60,       // ask "are you still there?" after 1 minute without a touch
  IDLE_GRACE: 30,       // then restart if nobody answers within 30 seconds
  CONFIRM_CLEAR: 30,    // the confirmation screen clears so the next pilgrim cannot read it
  RATE_CLOSE: 10,
  PAY_DELAY: 2.6,

  MAX_TICKETS: 10,
  PRICES: { tawaf: 100, saee: 100, both: 200 },

  LANGUAGES: [
    { code: "ar", name: "العربية", flag: "SA", on: true },
    { code: "en", name: "English", flag: "GB", on: true },
    { code: "ur", name: "اردو", flag: "PK", on: false },
    { code: "fr", name: "Français", flag: "FR", on: false },
    { code: "id", name: "Bahasa Indonesia", flag: "ID", on: false },
    { code: "ms", name: "Bahasa Melayu", flag: "MY", on: false },
    { code: "tr", name: "Türkçe", flag: "TR", on: false },
    { code: "bn", name: "বাংলা", flag: "BD", on: false },
  ],

  // Fifteen-minute slots starting from the next quarter hour, for the next 13.5 hours.
  // Roughly two in seven are already full, in a fixed pattern so screenshots are stable.
  makeSlots(now = new Date()) {
    const start = new Date(now);
    start.setSeconds(0, 0);
    start.setMinutes(Math.ceil((start.getMinutes() + 1) / 15) * 15);
    const slots = [];
    for (let i = 0; i < 54; i++) {
      const t = new Date(start.getTime() + i * 15 * 60000);
      slots.push({
        id: i,
        time: t,
        tomorrow: t.getDate() !== now.getDate(),
        open: i % 7 !== 2 && i % 7 !== 5,
      });
    }
    return slots;
  },
};
