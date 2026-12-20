// Inline SVG icons. No icon font, so nothing renders blank while a font downloads.
(() => {
  const s = (body, vb = "0 0 24 24", extra = "") =>
    `<svg viewBox="${vb}" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;
  const line = (d) => s(`<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);

  window.ICON = {
    arrowStart: line("M15 5l-7 7 7 7").replace("<svg ", '<svg class="arrow" '),
    arrowEnd: line("M9 5l7 7-7 7").replace("<svg ", '<svg class="arrow" '),
    check: line("M5 12.5l4.5 4.5L19 7.5"),
    plus: line("M12 5v14M5 12h14"),
    minus: line("M5 12h14"),
    clock: line("M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"),
    timer: line("M10 2h4M12 14V9M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM18.5 6.5l1.5-1.5"),
    sun: line("M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"),
    moon: line("M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"),
    card: line("M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4"),
    cash: line("M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v4M18 10v4"),
    help: line("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"),
    hourglass: line("M6 2h12M6 22h12M7 2v4l5 6-5 6v4M17 2v4l-5 6 5 6v4"),
    refresh: line("M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"),
    pin: line("M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"),
    chevronDown: line("M6 9l6 6 6-6"),
    info: line("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-5M12 8h.01"),
    camera: line("M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"),
    lens: line("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M8.5 11h5M11 8.5v5"),
    github: s(`<path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/>`),

    faceGood: s(`<circle cx="24" cy="24" r="21" fill="currentColor" opacity=".14"/><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="19" r="2.6" fill="currentColor"/><circle cx="31" cy="19" r="2.6" fill="currentColor"/><path d="M14.5 27.5c2.2 4.4 5.4 6.5 9.5 6.5s7.3-2.1 9.5-6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`, "0 0 48 48"),
    faceOk: s(`<circle cx="24" cy="24" r="21" fill="currentColor" opacity=".14"/><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="19" r="2.6" fill="currentColor"/><circle cx="31" cy="19" r="2.6" fill="currentColor"/><path d="M16 31h16" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`, "0 0 48 48"),
    faceBad: s(`<circle cx="24" cy="24" r="21" fill="currentColor" opacity=".14"/><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="19" r="2.6" fill="currentColor"/><circle cx="31" cy="19" r="2.6" fill="currentColor"/><path d="M15 33.5c2.2-3.6 5.2-5.5 9-5.5s6.8 1.9 9 5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`, "0 0 48 48"),

    // Safa and Marwa with the walk between them.
    saee: s(`
      <path d="M6 60c5-14 10-21 16-21s10 7 13 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M45 60c3-14 7-21 13-21s11 7 16 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M22 24h33M49 18l7 6-7 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M58 33H25M31 27l-7 6 7 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M2 61h76" stroke="currentColor" stroke-width="2" opacity=".3"/>`, "0 0 80 80"),
    band: s(`<ellipse cx="16" cy="16" rx="13" ry="8" fill="none" stroke="currentColor" stroke-width="4.5"/><rect x="13" y="5.5" width="6" height="5" rx="1.2" fill="currentColor"/>`, "0 0 32 32"),
    // ISO 7001 accessibility symbol (public domain).
    wheelchair: s(`<path fill="currentColor" fill-rule="evenodd" d="M161.99 98.12c24.96-2.3 44.36-23.81 44.36-48.97C206.35 22.08 184.26 0 157.19 0s-49.16 22.08-49.16 49.16c0 8.25 2.3 16.7 6.15 23.81l17.51 246.47 180.4.05 73.99 173.36 97.14-38.1-15.04-35.82-54.37 19.63-71.59-165.28-167.73 1.13-2.3-31.21 121.42.05v-46.19l-126.05-.05z"/><path fill="currentColor" fill-rule="evenodd" d="M343.42 451.59c-30.45 60.19-94.17 99.84-162.15 99.84C81.43 551.43 0 470 0 370.16c0-70.1 42.49-135.24 105.88-164.12l4.1 53.54c-37.5 23.63-60.61 66.26-60.61 110.95 0 72.43 59.07 131.5 131.5 131.5 66.26 0 122.76-50.85 130.47-116.09z"/>`, "0 0 483.22 551.43"),
  };
})();
