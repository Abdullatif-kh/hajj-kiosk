// Animated illustrations: the card reader and the banknote acceptor.
// Each is inline SVG animated with CSS (see "illustrations" in styles.css), so it loops
// smoothly like a GIF but stays sharp on any screen and weighs almost nothing.

window.ART = {
  // The reader is mounted above; the card goes up into its slot chip-first,
  // the PIN dots fill, then the screen turns green.
  card: `
    <svg class="art art-card" viewBox="0 0 260 300" aria-hidden="true">
      <defs>
        <linearGradient id="cardFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#E3C27A"/><stop offset="1" stop-color="#9C7420"/>
        </linearGradient>
        <clipPath id="belowReader"><rect x="0" y="168" width="260" height="140"/></clipPath>
      </defs>
      <g clip-path="url(#belowReader)">
        <g class="card-move">
          <rect x="99" y="196" width="62" height="96" rx="7" fill="url(#cardFace)"/>
          <rect x="110" y="206" width="18" height="14" rx="3" fill="#F4E3B5" stroke="#8A6618" stroke-width="1.2"/>
          <path d="M110 213h18M119 206v14" stroke="#8A6618" stroke-width="1"/>
          <rect x="110" y="270" width="30" height="5" rx="2.5" fill="#fff" opacity=".55"/>
        </g>
      </g>
      <rect x="62" y="14" width="136" height="158" rx="18" fill="#1E2422"/>
      <rect x="90" y="164" width="80" height="9" rx="4.5" fill="#0B0F0E"/>
      <rect x="78" y="30" width="104" height="52" rx="8" fill="#2E3834"/>
      <g class="pin-dots" fill="#F2EFE7">
        <circle cx="103" cy="56" r="4.5"/><circle cx="121" cy="56" r="4.5"/>
        <circle cx="139" cy="56" r="4.5"/><circle cx="157" cy="56" r="4.5"/>
      </g>
      <g class="approved">
        <rect x="78" y="30" width="104" height="52" rx="8" fill="#1F7A4D"/>
        <path d="M114 56l10 10 20-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g fill="#46524D">
        <rect x="82" y="94" width="26" height="14" rx="4"/><rect x="117" y="94" width="26" height="14" rx="4"/><rect x="152" y="94" width="26" height="14" rx="4"/>
        <rect x="82" y="114" width="26" height="14" rx="4"/><rect x="117" y="114" width="26" height="14" rx="4"/><rect x="152" y="114" width="26" height="14" rx="4"/>
        <rect x="82" y="134" width="26" height="14" rx="4"/><rect x="117" y="134" width="26" height="14" rx="4"/>
      </g>
      <rect x="152" y="134" width="26" height="14" rx="4" fill="#1F7A4D"/>
      <g class="tap-hint">
        <path d="M212 58a26 26 0 0 1 0 36M222 48a40 40 0 0 1 0 56" stroke="#B8902F" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g>
      <g class="up-arrow">
        <path d="M206 262v-34M194 240l12-12 12 12" stroke="#B8902F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,

  // A banknote goes into the acceptor short edge first, standing upright, while the slot light pulses.
  cash: `
    <svg class="art art-cash" viewBox="0 0 260 300" aria-hidden="true">
      <defs>
        <clipPath id="belowSlot"><rect x="0" y="118" width="260" height="190"/></clipPath>
        <pattern id="guilloche" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M5 0 Q0 2.5 5 5 T5 10" stroke="#2F7A55" stroke-width=".8" fill="none" opacity=".35"/>
        </pattern>
      </defs>
      <g clip-path="url(#belowSlot)">
        <g class="note-move">
          <rect x="94" y="150" width="72" height="140" rx="7" fill="#A9D8BC" stroke="#2F7A55" stroke-width="2"/>
          <rect x="94" y="150" width="72" height="140" rx="7" fill="url(#guilloche)"/>
          <rect x="101" y="157" width="58" height="126" rx="5" fill="none" stroke="#2F7A55" stroke-width="1.5" opacity=".7"/>
          <circle cx="130" cy="186" r="17" fill="#CDEBD9" stroke="#2F7A55" stroke-width="1.5"/>
          <path d="M121 186h18M130 177v18" stroke="#2F7A55" stroke-width="1.5" opacity=".6"/>
          <text x="130" y="248" text-anchor="middle" transform="rotate(-90 130 240)" font-family="IBM Plex Sans Arabic, sans-serif" font-weight="700" font-size="26" fill="#1F5C3E">100</text>
        </g>
      </g>
      <rect x="40" y="14" width="180" height="112" rx="18" fill="#1E2422"/>
      <rect x="56" y="28" width="60" height="16" rx="5" fill="#2E3834"/>
      <circle cx="200" cy="36" r="5.5" class="ready-led" fill="#3CCB82"/>
      <rect x="88" y="108" width="84" height="12" rx="6" fill="#0B0F0E"/>
      <rect class="slot-light" x="96" y="94" width="68" height="5" rx="2.5" fill="#3CCB82"/>
      <g class="hand-arrow">
        <path d="M214 270v-34M202 248l12-12 12 12" stroke="#B8902F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,
};
