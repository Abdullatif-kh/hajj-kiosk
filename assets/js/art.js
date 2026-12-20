// Animated illustrations: the card reader and the banknote acceptor.
// Each is inline SVG animated with CSS (see "illustrations" in styles.css), so it loops
// smoothly like a GIF but stays sharp on any screen and weighs almost nothing.

window.ART = {
  // A card is inserted chip-first into the terminal, the PIN dots fill, then it approves.
  card: `
    <svg class="art art-card" viewBox="0 -56 260 286" aria-hidden="true">
      <defs>
        <linearGradient id="cardFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#E3C27A"/><stop offset="1" stop-color="#9C7420"/>
        </linearGradient>
        <clipPath id="aboveSlot"><rect x="0" y="-56" width="260" height="118"/></clipPath>
      </defs>
      <ellipse cx="130" cy="216" rx="70" ry="7" fill="#000" opacity=".08"/>
      <g clip-path="url(#aboveSlot)">
        <g class="card-move">
          <rect x="99" y="-34" width="62" height="96" rx="7" fill="url(#cardFace)"/>
          <rect x="110" y="34" width="18" height="14" rx="3" fill="#F4E3B5" stroke="#8A6618" stroke-width="1.2"/>
          <path d="M110 41h18M119 34v14" stroke="#8A6618" stroke-width="1"/>
          <rect x="110" y="-20" width="30" height="5" rx="2.5" fill="#fff" opacity=".55"/>
        </g>
      </g>
      <rect x="66" y="52" width="128" height="164" rx="18" fill="#1E2422"/>
      <rect x="92" y="56" width="76" height="9" rx="4.5" fill="#0B0F0E"/>
      <rect x="82" y="78" width="96" height="52" rx="8" fill="#2E3834"/>
      <g class="pin-dots" fill="#F2EFE7">
        <circle cx="106" cy="104" r="4.5"/><circle cx="122" cy="104" r="4.5"/>
        <circle cx="138" cy="104" r="4.5"/><circle cx="154" cy="104" r="4.5"/>
      </g>
      <g class="approved">
        <rect x="82" y="78" width="96" height="52" rx="8" fill="#1F7A4D"/>
        <path d="M114 104l10 10 20-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g fill="#46524D">
        <rect x="86" y="142" width="24" height="14" rx="4"/><rect x="118" y="142" width="24" height="14" rx="4"/><rect x="150" y="142" width="24" height="14" rx="4"/>
        <rect x="86" y="162" width="24" height="14" rx="4"/><rect x="118" y="162" width="24" height="14" rx="4"/><rect x="150" y="162" width="24" height="14" rx="4"/>
        <rect x="86" y="182" width="24" height="14" rx="4"/><rect x="118" y="182" width="24" height="14" rx="4"/>
      </g>
      <rect x="150" y="182" width="24" height="14" rx="4" fill="#1F7A4D"/>
      <g class="tap-hint">
        <path d="M206 92a26 26 0 0 1 0 36M216 82a40 40 0 0 1 0 56" stroke="#B8902F" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`,

  // A banknote is drawn up into the acceptor's slot while its light pulses.
  cash: `
    <svg class="art art-cash" viewBox="0 0 260 230" aria-hidden="true">
      <defs>
        <clipPath id="belowSlot"><rect x="0" y="62" width="260" height="174"/></clipPath>
        <pattern id="guilloche" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5 Q2.5 0 5 5 T10 5" stroke="#2F7A55" stroke-width=".8" fill="none" opacity=".35"/>
        </pattern>
      </defs>
      <g clip-path="url(#belowSlot)">
        <g class="note-move">
          <rect x="58" y="96" width="144" height="80" rx="7" fill="#A9D8BC" stroke="#2F7A55" stroke-width="2"/>
          <rect x="58" y="96" width="144" height="80" rx="7" fill="url(#guilloche)"/>
          <rect x="66" y="104" width="128" height="64" rx="5" fill="none" stroke="#2F7A55" stroke-width="1.5" opacity=".7"/>
          <circle cx="160" cy="136" r="20" fill="#CDEBD9" stroke="#2F7A55" stroke-width="1.5"/>
          <path d="M150 136h20M160 126v20" stroke="#2F7A55" stroke-width="1.5" opacity=".6"/>
          <text x="98" y="146" text-anchor="middle" font-family="IBM Plex Sans Arabic, sans-serif" font-weight="700" font-size="28" fill="#1F5C3E">100</text>
        </g>
      </g>
      <rect x="22" y="18" width="216" height="74" rx="16" fill="#1E2422"/>
      <rect x="52" y="56" width="156" height="12" rx="6" fill="#0B0F0E"/>
      <rect class="slot-light" x="62" y="76" width="136" height="5" rx="2.5" fill="#3CCB82"/>
      <rect x="38" y="30" width="34" height="14" rx="4" fill="#2E3834"/>
      <circle cx="214" cy="37" r="5" class="ready-led" fill="#3CCB82"/>
      <g class="hand-arrow">
        <path d="M232 170v-24M222 156l10-10 10 10" stroke="#B8902F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,

};
