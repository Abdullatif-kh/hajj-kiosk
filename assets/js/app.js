// Hajj Kiosk: screens, the booking flow and its timers.
// Screens render as HTML strings into #kiosk. Countdowns update text in place, so a running
// timer never resets the scroll position or an animation.

(() => {
  const K = window.KIOSK;
  const I = window.ICON;
  const A = window.ART;
  const $ = (sel, root = document) => root.querySelector(sel);

  const kiosk = $("#kiosk");
  const STEPS = ["service", "timeslot", "summary", "payment", "confirmation"];
  const ORDER = ["language", ...STEPS, "rating"];

  const fresh = () => ({
    screen: "language",
    lang: "en",
    service: null,
    regular: 1,
    special: 0,
    slot: null,
    pay: null,
    ref: null,
    sessionLeft: K.SESSION_LIMIT,
    idle: false,
    idleLeft: K.IDLE_GRACE,
    confirmLeft: K.CONFIRM_CLEAR,
    rateLeft: K.RATE_CLOSE,
    thanks: false,
    processing: false,
  });

  let S = fresh();
  let slots = K.makeSlots();
  let lastTouch = Date.now();
  let howStep = 0;

  const t = () => window.I18N[S.lang];
  const inSession = () => STEPS.includes(S.screen);
  const total = () => S.regular + S.special;

  // ---------- formatting ----------
  const two = (n) => String(n).padStart(2, "0");
  const mmss = (sec) => `${two(Math.floor(sec / 60))}:${two(sec % 60)}`;
  // Time as the language writes it: 24-hour, or 12-hour with its own AM/PM words.
  const timeParts = (d) => {
    const tf = t().time;
    const m = two(d.getMinutes());
    if (tf.h24) return { hm: `${two(d.getHours())}:${m}`, suffix: "" };
    const h = d.getHours();
    return { hm: `${h % 12 || 12}:${m}`, suffix: h >= 12 ? tf.pm : tf.am };
  };
  const clock = (d) => {
    const { hm, suffix } = timeParts(d);
    return `<bdi class="clock">${hm}${suffix ? `<small>${suffix}</small>` : ""}</bdi>`;
  };
  const money = (n) => `<bdi>${t().money.replace("{n}", n)}</bdi>`;
  // A sentence with a live number in it, such as "This screen clears in {n} s".
  const countdown = (str, id, n) => str.replace("{n}", `<b id="${id}">${n}</b>`);
  const serviceName = (id) => t().service[id] || "";
  const serviceArt = (id, cls = "") =>
    id === "both"
      ? `<span class="art-pair ${cls}"><img src="assets/img/tawaf.svg" alt=""><img src="assets/img/saee.svg" alt=""></span>`
      : `<span class="art-one ${cls}"><img src="assets/img/${id}.svg" alt=""></span>`;

  // Slots grouped by day, then by hour, with a gap where a quarter has already passed.
  const slotGroups = () => {
    const days = [];
    for (const sl of slots) {
      let day = days.find((d) => d.tomorrow === sl.tomorrow);
      if (!day) days.push((day = { tomorrow: sl.tomorrow, hours: [] }));
      const h = sl.time.getHours();
      let hr = day.hours.find((x) => x.h === h);
      if (!hr) {
        const top = new Date(sl.time); top.setMinutes(0);
        const tp = timeParts(top);
        day.hours.push((hr = { h, night: h >= 18 || h < 5, label: tp.suffix ? `${tp.hm.split(":")[0]} ${tp.suffix}` : tp.hm, quarters: [null, null, null, null] }));
      }
      hr.quarters[sl.time.getMinutes() / 15] = sl;
    }
    return days;
  };

  // ---------- shared pieces ----------
  const brand = () => `
    <div class="brand">
      <img class="brand-mark" src="assets/favicon.svg" alt="">
      <span class="brand-name">${t().brand}</span>
    </div>`;

  const helpButton = () =>
    `<button class="help" data-act="help" aria-label="${t().help}">${I.help}<span>${t().help}</span></button>`;

  const header = () => {
    const cur = STEPS.indexOf(S.screen);
    return `
      <header class="top">
        ${brand()}
        <ol class="steps" aria-label="${t().stepsLabel}">
          ${t().steps.map((label, i) => `
            <li class="${i < cur ? "done" : i === cur ? "now" : ""}" ${i === cur ? 'aria-current="step"' : ""}>
              <span class="dot">${i < cur ? I.check : i + 1}</span>
              <span class="label">${label}</span>
            </li>`).join("")}
        </ol>
        <div class="top-end">
          <div class="timer ${S.sessionLeft <= 60 ? "warn" : ""}" role="timer" aria-label="${t().timeLeft}">
            ${I.timer}<span id="session-left">${mmss(S.sessionLeft)}</span>
          </div>
          ${helpButton()}
        </div>
      </header>`;
  };

  const nav = ({ back = "back", next, nextLabel, disabled = false, nextIcon = true }) => `
    <footer class="nav">
      ${back ? `<button class="btn ghost" data-act="${back}">${I.arrowStart}<span>${back === "edit" ? t().summary.edit : t().back}</span></button>` : "<span></span>"}
      ${next ? `<button class="btn primary" data-act="${next}" ${disabled ? 'aria-disabled="true"' : ""}>
        <span>${nextLabel}</span>${nextIcon ? I.arrowEnd : ""}</button>` : "<span></span>"}
    </footer>`;

  // ---------- screens ----------
  const screens = {
    language: () => `
      <section class="screen lang">
        <div class="lang-hero">
          <div class="lang-hero-top">
            <div class="brand on-dark">
              <img class="brand-mark" src="assets/favicon.svg" alt="">
              <span class="brand-name"><span lang="ar">حجز الطواف والسعي</span><span>Tawaf and Sa'ee booking</span></span>
            </div>
            <button class="help help-dual" data-act="help" aria-label="مساعدة، Help">${I.help}<span><b lang="ar">مساعدة</b><i>Help</i></span></button>
          </div>
          <div class="lang-hero-art"><img src="assets/img/tawaf.svg" alt=""></div>
          <div class="lang-hello">
            <p lang="ar">أهلًا بك، اختر لغتك</p>
            <p>Welcome. Choose your language</p>
          </div>
        </div>
        <div class="lang-grid">
          ${K.LANGUAGES.map((l) => `
            <button class="lang-btn ${l.on ? "" : "soon"}" data-act="lang" data-lang="${l.code}" lang="${l.code}">
              <img src="assets/flags/${l.flag}.svg" alt="">
              <span>${l.name}</span>
            </button>`).join("")}
        </div>
      </section>`,

    service: () => {
      const max = K.MAX_TICKETS;
      const counter = (key, value, otherValue) => `
        <div class="counter">
          <button class="round" data-act="dec" data-key="${key}" aria-label="${t().less}" ${value <= 0 ? 'aria-disabled="true"' : ""}>${I.minus}</button>
          <output aria-live="polite">${value}</output>
          <button class="round" data-act="inc" data-key="${key}" aria-label="${t().more}" ${value + otherValue >= max ? 'aria-disabled="true"' : ""}>${I.plus}</button>
        </div>`;
      return `
        ${header()}
        <section class="screen body service">
          <h1>${t().service.title}</h1>
          <div class="svc-cards" role="radiogroup" aria-label="${t().service.title}">
            ${["tawaf", "saee", "both"].map((id) => `
              <button class="svc ${S.service === id ? "on" : ""}" data-act="service" data-id="${id}" role="radio" aria-checked="${S.service === id}">
                <span class="tick">${I.check}</span>
                ${serviceArt(id)}
                <span class="svc-name">${serviceName(id)}</span>
                <span class="svc-price">${money(K.PRICES[id])}</span>
              </button>`).join("")}
          </div>
          <div class="counters">
            <div class="ticket gold">
              <span class="ticket-ico">${I.band}</span>
              <div class="ticket-text">
                <strong>${t().service.regular}</strong>
                <span>${t().service.regularNote}</span>
              </div>
              ${counter("regular", S.regular, S.special)}
            </div>
            <div class="ticket blue">
              <span class="ticket-ico">${I.wheelchair}</span>
              <div class="ticket-text">
                <strong>${t().service.special}</strong>
                <span>${t().service.specialNote}</span>
              </div>
              ${counter("special", S.special, S.regular)}
            </div>
          </div>
          <p class="hint">${I.info}${t().service.limit}</p>
        </section>
        ${nav({ next: "toSlot", nextLabel: t().service.next, disabled: !S.service || total() === 0 })}`;
    },

    timeslot: () => `
      ${header()}
      <section class="screen body slot">
        <div class="slot-head">
          <h1>${t().slot.title}</h1>
          <div class="now-time">${I.clock}<span>${t().slot.now}</span><b id="now-clock">${clock(new Date())}</b></div>
        </div>
        <div class="slot-wrap">
          <div class="slots" role="listbox" aria-label="${t().slot.title}">
            ${slotGroups().map((day) => `
              <section class="slot-day-group">
                <h2 class="slot-day-title">${day.tomorrow ? t().slot.tomorrow : t().slot.today}</h2>
                ${day.hours.map((hr) => `
                  <div class="slot-hour">
                    <span class="slot-hour-label">${hr.night ? I.moon : I.sun}<bdi>${hr.label}</bdi></span>
                    <div class="slot-quarters">
                      ${hr.quarters.map((sl) => !sl ? `<span class="slot-gap" aria-hidden="true"></span>` : `
                        <button class="slot-btn ${sl.open ? "" : "full"} ${S.slot === sl.id ? "on" : ""}" role="option"
                                aria-selected="${S.slot === sl.id}" ${sl.open ? `data-act="slot" data-id="${sl.id}"` : 'aria-disabled="true"'}>
                          <bdi>${timeParts(sl.time).hm}</bdi>
                          ${sl.open ? "" : `<small>${t().slot.full}</small>`}
                        </button>`).join("")}
                    </div>
                  </div>`).join("")}
              </section>`).join("")}
          </div>
          <div class="scroll-hint">${I.chevronDown}<span>${t().slot.more}</span></div>
        </div>
      </section>
      ${nav({ next: "toSummary", nextLabel: t().slot.next, disabled: S.slot === null })}`,

    summary: () => {
      const sl = slots[S.slot];
      const price = K.PRICES[S.service];
      const each = t().summary.each.replace("{n}", money(price));
      return `
        ${header()}
        <section class="screen body summary">
          <h1>${t().summary.title}</h1>
          <div class="sum-grid">
            <div class="sum-tile">
              <span class="sum-art">${serviceArt(S.service)}</span>
              <div class="sum-text"><small>${t().summary.service}</small><strong>${serviceName(S.service)}</strong></div>
            </div>
            <div class="sum-tile">
              <span class="sum-ico">${I.clock}</span>
              <div class="sum-text"><small>${t().summary.time}</small><strong>${clock(sl.time)}</strong><span>${sl.tomorrow ? t().slot.tomorrow : t().slot.today}</span></div>
            </div>
            ${S.regular ? `
            <div class="sum-tile gold">
              <span class="sum-ico">${I.band}</span>
              <div class="sum-text"><small>${t().summary.gold}</small><strong>${money(price * S.regular)}</strong><span><span class="qty">${S.regular}</span>${each}</span></div>
            </div>` : ""}
            ${S.special ? `
            <div class="sum-tile blue">
              <span class="sum-ico">${I.band}</span>
              <div class="sum-text"><small>${t().summary.blue}</small><strong>${t().summary.free}</strong><span><span class="qty">${S.special}</span></span></div>
            </div>` : ""}
          </div>
          <div class="sum-total"><small>${t().summary.total}</small><strong>${money(price * S.regular)}</strong></div>
        </section>
        ${nav({ back: "edit", next: "toPay", nextLabel: t().summary.next })}`;
    },

    payment: () => {
      const method = (id, icon, title, note) => `
        <button class="pay ${S.pay === id ? "on" : ""}" data-act="pay" data-id="${id}" aria-pressed="${S.pay === id}">
          <span class="pay-ico">${icon}</span>
          <span class="pay-text"><span class="pay-title">${title}</span>${id === "card"
            ? `<span class="pay-logos" aria-label="${note}"><img src="assets/pay/mada.webp" alt="mada"><img src="assets/pay/visa.svg" alt="Visa"><img src="assets/pay/apple-pay.svg" alt="Apple Pay"></span>`
            : `<span class="pay-note">${note}</span>`}</span>
          <span class="radio"></span>
        </button>`;
      const demo = S.pay
        ? `<div class="pay-demo">${S.pay === "card" ? A.card : A.cash}<p>${S.pay === "card" ? t().pay.cardHow : t().pay.cashHow}</p></div>`
        : `<div class="pay-demo empty"><p>${t().pay.pick}</p></div>`;
      return `
        ${header()}
        <section class="screen body payment">
          <h1>${t().pay.title}</h1>
          <div class="pay-row">
            <div class="pay-side">
              ${method("card", I.card, t().pay.card, t().pay.cardNote)}
              ${method("cash", I.cash, t().pay.cash, t().pay.cashNote)}
              <p class="pay-total"><span>${t().summary.total}</span><b>${money(K.PRICES[S.service] * S.regular)}</b></p>
            </div>
            ${demo}
          </div>
        </section>
        ${nav({ next: "payNow", nextLabel: t().pay.next, disabled: !S.pay, nextIcon: false })}`;
    },

    confirmation: () => `
      ${header()}
      <section class="screen body confirm">
        <div class="conf-main">
          <div class="ref">
            <span class="ok">${I.check}</span>
            <div>
              <small>${t().done.ref}</small>
              <strong><bdi>${S.ref}</bdi></strong>
              <em>${I.camera}${t().done.photo}</em>
            </div>
          </div>
          ${S.regular ? `<div class="band-note gold"><span>${I.band}</span><div><b>${t().done.gold} <span class="qty">${S.regular}</span></b><p>${t().done.goldNote}</p></div></div>` : ""}
          ${S.special ? `<div class="band-note blue"><span>${I.band}</span><div><b>${t().done.blue} <span class="qty">${S.special}</span></b><p>${t().done.blueNote}</p></div></div>` : ""}
          <div class="map">
            <h2>${I.pin}${t().done.pickup}</h2>
            <svg viewBox="0 0 320 140" role="img" aria-label="${t().done.pickup}">
              <rect x="105" y="14" width="110" height="84" rx="12" class="m-haram"/>
              <image href="assets/img/tawaf.svg" x="128" y="18" width="64" height="56"/>
              <text x="160" y="90" class="m-label">${t().done.haram}</text>
              <path d="M58 108 C82 108 96 96 105 82" class="m-path"/>
              <path d="M264 46 C246 46 230 50 215 56" class="m-path"/>
              <circle cx="50" cy="110" r="9" class="m-pick"/><text x="50" y="134" class="m-label">${t().done.ajyad}</text>
              <circle cx="272" cy="44" r="9" class="m-pick"/><text x="272" y="70" class="m-label">${t().done.shubaika}</text>
              <circle cx="160" cy="122" r="7" class="m-here"/><text x="160" y="140" class="m-here-label">${t().done.here}</text>
            </svg>
          </div>
        </div>
        <div class="howto">
          <h2>${t().done.howTo}</h2>
          <video class="howto-video" src="assets/video/wristband.mp4" poster="assets/video/wristband-poster.jpg"
                 autoplay muted loop playsinline disablepictureinpicture aria-label="${t().done.howTo}"></video>
          <ol class="how-steps">
            ${t().done.howSteps.map((txt, i) => `<li class="${i === howStep ? "on" : ""}" data-how="${i}"><b>${i + 1}</b>${txt}</li>`).join("")}
          </ol>
        </div>
      </section>
      <footer class="nav conf-nav">
        <div class="clear">
          <span>${countdown(t().done.clear, "confirm-left", S.confirmLeft)}</span>
          <span class="meter"><i id="confirm-meter" style="width:${(S.confirmLeft / K.CONFIRM_CLEAR) * 100}%"></i></span>
        </div>
        <button class="btn primary" data-act="finish"><span>${t().done.finish}</span>${I.check}</button>
      </footer>`,

    rating: () => `
      <section class="screen rate">
        ${S.thanks
          ? `<div class="thanks"><span class="ok big">${I.check}</span><p>${t().rate.thanks}</p></div>`
          : `<h1>${t().rate.title}</h1>
             <p class="muted">${t().rate.body}</p>
             <div class="faces">
               <button class="face good" data-act="rate">${I.faceGood}<span>${t().rate.good}</span></button>
               <button class="face meh" data-act="rate">${I.faceOk}<span>${t().rate.ok}</span></button>
               <button class="face bad" data-act="rate">${I.faceBad}<span>${t().rate.bad}</span></button>
             </div>
             <p class="closing">${countdown(t().rate.closing, "rate-left", S.rateLeft)}</p>`}
      </section>`,
  };

  const overlays = () => {
    let html = "";
    if (S.processing) {
      html += `<div class="overlay processing" role="status">
        <span class="spinner"></span>
        <p>${t().pay.working}</p>
        ${S.pay === "card" ? `<small>${t().pay.keepCard}</small>` : ""}
      </div>`;
    }
    if (S.idle) {
      html += `<div class="overlay idle" role="alertdialog" aria-labelledby="idle-title">
        <div class="dialog">
          <span class="dialog-ico">${I.hourglass}</span>
          <h2 id="idle-title">${t().idle.title}</h2>
          <p>${t().idle.body}</p>
          <p class="warn-text">${countdown(t().idle.until, "idle-left", S.idleLeft)}</p>
          <div class="dialog-actions">
            <button class="btn ghost" data-act="restart">${I.refresh}<span>${t().idle.restart}</span></button>
            <button class="btn primary" data-act="stay"><span>${t().idle.stay}</span>${I.arrowEnd}</button>
          </div>
        </div>
      </div>`;
    }
    return html;
  };

  // ---------- render ----------
  // Copy what changed from `to` into `from`, keeping every element that already exists.
  // Images, the video, scroll positions and entry animations are left untouched, so a tap
  // changes only what it should and the screen never flickers.
  function morph(from, to) {
    if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) { from.replaceWith(to.cloneNode(true)); return; }
    if (from.nodeType !== 1) { if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue; return; }
    for (const a of [...from.attributes]) if (!to.hasAttribute(a.name)) from.removeAttribute(a.name);
    for (const a of [...to.attributes]) if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value);
    const f = [...from.childNodes], n = [...to.childNodes];
    n.forEach((child, i) => (i < f.length ? morph(f[i], child) : from.appendChild(child.cloneNode(true))));
    f.slice(n.length).forEach((child) => child.remove());
  }

  function render() {
    const dir = S.screen === "language" ? "ltr" : t().dir;
    document.documentElement.dir = dir;
    document.documentElement.lang = S.screen === "language" ? "en" : S.lang;
    const html = screens[S.screen]() + overlays() + `<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
    const sameScreen = kiosk.dataset.screen === S.screen && kiosk.dataset.lang === S.lang;
    kiosk.dataset.screen = S.screen;
    kiosk.dataset.lang = S.lang;
    if (sameScreen) {
      const next = document.createElement("template");
      next.innerHTML = html;
      const holder = kiosk.cloneNode(false);
      holder.append(next.content);
      morph(kiosk, holder);
      return;
    }
    kiosk.innerHTML = html;
    if (S.screen === "timeslot") watchScroll();
  }

  function watchScroll() {
    const list = $(".slots", kiosk);
    const hint = $(".scroll-hint", kiosk);
    const check = () => hint.classList.toggle("gone", list.scrollTop + list.clientHeight >= list.scrollHeight - 8);
    list.addEventListener("scroll", check, { passive: true });
    if (S.slot !== null) $(`[data-id="${S.slot}"]`, list)?.scrollIntoView({ block: "center" });
    check();
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast", kiosk);
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  }

  function shake(el) {
    if (!el) return;
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
  }

  const go = (screen) => {
    kiosk.dataset.nav = ORDER.indexOf(screen) >= ORDER.indexOf(S.screen) ? "forward" : "back";
    S.screen = screen;
    render();
  };

  function reset() {
    S = fresh();
    slots = K.makeSlots();
    howStep = 0;
    render();
  }

  // ---------- actions ----------
  const blocked = (btn) => btn.getAttribute("aria-disabled") === "true";
  const actions = {
    lang(btn) {
      const l = K.LANGUAGES.find((x) => x.code === btn.dataset.lang);
      S.lang = l.code;
      S.sessionLeft = K.SESSION_LIMIT;
      slots = K.makeSlots();
      go("service");
    },
    help() { toast(t().helpSent); },
    service(btn) { S.service = btn.dataset.id; render(); },
    inc(btn) { if (blocked(btn)) return shake(btn.closest(".counter")); S[btn.dataset.key]++; render(); },
    dec(btn) { if (blocked(btn)) return shake(btn.closest(".counter")); S[btn.dataset.key]--; render(); },
    slot(el) { S.slot = Number(el.dataset.id); render(); },
    pay(btn) { S.pay = btn.dataset.id; render(); },
    back() { go(ORDER[ORDER.indexOf(S.screen) - 1]); },
    edit() { go("service"); },
    toSlot(btn) { if (blocked(btn)) return shake($(".svc-cards", kiosk)); go("timeslot"); },
    toSummary(btn) { if (blocked(btn)) return shake($(".slots", kiosk)); go("summary"); },
    toPay() { go("payment"); },
    payNow(btn) {
      if (blocked(btn)) return shake($(".pay-side", kiosk));
      S.processing = true;
      render();
      setTimeout(() => {
        S.processing = false;
        S.ref = `HJ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
        S.confirmLeft = K.CONFIRM_CLEAR;
        howStep = 0;
        go("confirmation");
      }, K.PAY_DELAY * 1000);
    },
    finish() { S.rateLeft = K.RATE_CLOSE; go("rating"); },
    rate() { S.thanks = true; render(); setTimeout(reset, 2200); },
    stay() { S.idle = false; lastTouch = Date.now(); render(); },
    restart() { reset(); },
  };

  kiosk.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || !kiosk.contains(el)) return;
    actions[el.dataset.act]?.(el);
  });
  ["pointerdown", "keydown"].forEach((ev) =>
    kiosk.addEventListener(ev, () => { if (!S.idle) lastTouch = Date.now(); }, { passive: true }));

  // ---------- one clock for every countdown ----------
  let tick = 0;
  setInterval(() => {
    tick++;
    // ?still=1 freezes every countdown, so documentation screenshots and the layout check see a stable screen
    if (S.processing || document.documentElement.classList.contains("still")) return;

    if (inSession() && S.screen !== "confirmation") {
      S.sessionLeft--;
      const el = $("#session-left", kiosk);
      if (el) {
        el.textContent = mmss(Math.max(S.sessionLeft, 0));
        el.parentElement.classList.toggle("warn", S.sessionLeft <= 60);
      }
      if (S.sessionLeft <= 0) return reset();

      if (!S.idle && Date.now() - lastTouch >= K.IDLE_AFTER * 1000) {
        S.idle = true;
        S.idleLeft = K.IDLE_GRACE;
        render();
      } else if (S.idle) {
        S.idleLeft--;
        if (S.idleLeft <= 0) return reset();
        const il = $("#idle-left", kiosk);
        if (il) il.textContent = S.idleLeft;
      }
    }

    if (S.screen === "timeslot") {
      const nc = $("#now-clock", kiosk);
      if (nc) nc.innerHTML = clock(new Date());
    }

    if (S.screen === "confirmation") {
      S.confirmLeft--;
      if (S.confirmLeft <= 0) { S.rateLeft = K.RATE_CLOSE; return go("rating"); }
      $("#confirm-left", kiosk).textContent = S.confirmLeft;
      $("#confirm-meter", kiosk).style.width = `${(S.confirmLeft / K.CONFIRM_CLEAR) * 100}%`;
      if (tick % 3 === 0) {
        howStep = (howStep + 1) % 3;
        kiosk.querySelectorAll("[data-how]").forEach((li) => li.classList.toggle("on", Number(li.dataset.how) === howStep));
      }
    }

    if (S.screen === "rating" && !S.thanks) {
      S.rateLeft--;
      if (S.rateLeft <= 0) return reset();
      const rl = $("#rate-left", kiosk);
      if (rl) rl.textContent = S.rateLeft;
    }
  }, 1000);

  // Deep links for demos and screenshots: ?lang=ar&screen=summary&pay=cash&still=1
  const q = new URLSearchParams(location.search);
  if (q.get("lang") && window.I18N[q.get("lang")]) S.lang = q.get("lang");
  const target = q.get("screen");
  if (target && ORDER.includes(target)) {
    const at = ORDER.indexOf(target);
    if (at > 1) { S.service = "both"; S.regular = 2; S.special = 1; }
    if (at > 2) S.slot = slots.findIndex((s) => s.open && s.id > 3);
    if (at > 4) S.ref = "HJ-2026-418502";
    if (target === "payment" && q.get("pay")) S.pay = q.get("pay");
    S.screen = target;
  }
  if (q.get("still") === "1") document.documentElement.classList.add("still");

  render();
})();
