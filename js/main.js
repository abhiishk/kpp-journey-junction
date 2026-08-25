/* =========================================================================
   TIRTH VAIBHAV — main.js
   Renders all content from window.SITE (see data.js) and wires up the
   interactions. When the FastAPI admin panel is ready, replace the single
   line marked >> DATA SOURCE << with `const S = await (await fetch('/api/content')).json();`
   ========================================================================= */
(function () {
  "use strict";

  // >> DATA SOURCE <<
  const S = window.SITE || {};

  const NS = "http://www.w3.org/2000/svg";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from((c || document).querySelectorAll(s));
  const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const fmtDate = (iso) => {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };
  const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const set = (sel, html) => { const n = $(sel); if (n) n.innerHTML = html; };

  /* ---------------------------------------------------------- Icons ---- */
  const ICONS = {
    palace:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 21V10m16 11V10M4 10l2-3m14 3-2-3M9 21v-4a3 3 0 0 1 6 0v4M8 10V7l4-4 4 4v3"/></svg>`,
    lotus:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4c1.8 2.2 1.8 5.6 0 8-1.8-2.4-1.8-5.8 0-8Z"/><path d="M12 12c-2.6-1.4-6-.8-8 1 2 2.4 5.4 3 8 1.6M12 12c2.6-1.4 6-.8 8 1-2 2.4-5.4 3-8 1.6"/><path d="M4 13c-.6 3 1.4 6 8 7 6.6-1 8.6-4 8-7"/></svg>`,
    route:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/></svg>`,
    thali:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/></svg>`,
    group:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3 3 0 0 1 0 5.6M17.5 20a5.5 5.5 0 0 0-3-4.9"/></svg>`,
    concierge:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><path d="M2 13h4v5H4a2 2 0 0 1-2-2v-3ZM22 13h-4v5h2a2 2 0 0 0 2-2v-3Z"/><path d="M18 18v1a3 3 0 0 1-3 3h-3"/></svg>`,
    calendar:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>`,
    peak:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20 10 6l4 7 2-3 5 10Z"/><path d="M8.5 11 10 8.5"/></svg>`,
    heli:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M12 6v3M6 9h9a4 4 0 0 1 4 4v1H9a3 3 0 0 1-3-3Z"/><path d="M6 14v3h6M19 14l2 3"/></svg>`,
    star:    `<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.8l1.2-6.6L2.5 9l6.6-.9Z"/></svg>`,
    pin:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    phone:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c0 9 6 15 15 15l0-3.5-4-1.5-2 2c-2.5-1.2-4.8-3.5-6-6l2-2L11 5Z"/></svg>`,
    mail:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>`,
    pinsm:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>`,
    facebook:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .3-1.5 1.6-1.5H17V2.5h-2.5C11.7 2.5 10.5 4 10.5 6.4V9H8v3h2.5v9.5H14V12h2.4l.6-3Z"/></svg>`,
    instagram:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1c.3-1.9.3-3.8.3-3.8s0-1.9-.3-3.8ZM10 15V9l5.2 3Z"/></svg>`,
    whatsapp:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5 0a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.5.5 0 0 0 0-.5c0-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3A2.8 2.8 0 0 0 6.5 9c0 1.7 1.2 3.3 1.4 3.5s2.4 3.7 5.9 5c2.2.8 2.4.6 2.9.6s1.4-.6 1.6-1.1.2-1 .1-1.1Z"/></svg>`,
    arrow:   `<span class="arrow" aria-hidden="true">→</span>`
  };

  const MINI_SKYLINE = `<svg class="jcard__mini-skyline" viewBox="0 0 200 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#ffffff" opacity="0.92"><rect x="14" y="60" width="16" height="30"/><path d="M14 60l8-14 8 14z"/><rect x="40" y="56" width="34" height="34"/><path d="M40 56q17-26 34 0z"/><rect x="85" y="40" width="30" height="50"/><path d="M88 40Q100 2 112 40z"/><rect x="98" y="6" width="4" height="8"/><circle cx="100" cy="5" r="3.2"/><rect x="126" y="56" width="34" height="34"/><path d="M126 56q17-26 34 0z"/><rect x="170" y="60" width="16" height="30"/><path d="M170 60l8-14 8 14z"/></g></svg>`;

  const FINIAL = `<svg class="jcard__finial" viewBox="0 0 24 34" aria-hidden="true"><g fill="currentColor"><path d="M12 0l3 6-3 3-3-3z"/><circle cx="12" cy="15" r="4.6"/><rect x="9" y="20" width="6" height="3" rx="1"/><path d="M6 25h12l-2 6H8z"/></g></svg>`;

  /* ------------------------------------------------ Mandala builder ---- */
  function svgEl(name, attrs) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function buildMandala(target, opt) {
    if (!target) return;
    opt = opt || {};
    const C = 300;
    const svg = svgEl("svg", { viewBox: "0 0 600 600", width: "100%", height: "100%" });

    // concentric rings
    [[268, .8, .35], [214, .8, .28], [150, 1, .4], [86, 1, .5]].forEach(([r, w, o]) =>
      svg.appendChild(svgEl("circle", { cx: C, cy: C, r, fill: "none", stroke: "#C39A3E", "stroke-width": w, opacity: o })));

    // outer rotating ray ring
    const rays = svgEl("g", { class: "rays" });
    const N = opt.rays || 72;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const long = i % 3 === 0;
      const r1 = long ? 214 : 236, r2 = long ? 268 : 258;
      rays.appendChild(svgEl("line", {
        x1: C + Math.cos(a) * r1, y1: C + Math.sin(a) * r1,
        x2: C + Math.cos(a) * r2, y2: C + Math.sin(a) * r2,
        stroke: long ? "#E4C878" : "#C39A3E", "stroke-width": long ? 1.4 : .8,
        opacity: long ? .7 : .4, "stroke-linecap": "round"
      }));
    }
    svg.appendChild(rays);

    // lotus petal ring
    const petals = svgEl("g", { class: "rays-2" });
    const P = 16;
    for (let i = 0; i < P; i++) {
      const deg = (360 / P) * i;
      const petal = svgEl("path", {
        d: "M300 128 C314 150 314 178 300 196 C286 178 286 150 300 128 Z",
        fill: "none", stroke: "#E4C878", "stroke-width": 1, opacity: .5,
        transform: `rotate(${deg} 300 300)`
      });
      petals.appendChild(petal);
    }
    svg.appendChild(petals);

    // inner spokes
    const spokes = svgEl("g", { class: "rays-2" });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      spokes.appendChild(svgEl("line", {
        x1: C + Math.cos(a) * 90, y1: C + Math.sin(a) * 90,
        x2: C + Math.cos(a) * 150, y2: C + Math.sin(a) * 150,
        stroke: "#C39A3E", "stroke-width": .7, opacity: .35
      }));
    }
    svg.appendChild(spokes);

    // sun core
    svg.appendChild(svgEl("circle", { cx: C, cy: C, r: 40, fill: "none", stroke: "#E4C878", "stroke-width": 1.4, opacity: .6 }));
    svg.appendChild(svgEl("circle", { cx: C, cy: C, r: 16, fill: "#E4C878", opacity: .9 }));

    target.appendChild(svg);
  }

  /* --------------------------------------------------------- Render ---- */
  function renderHeroTrust() {
    const picks = [S.stats?.[0], S.stats?.[1], S.stats?.[3]].filter(Boolean);
    set("#heroTrust", picks.map((s, i) => `
      ${i ? '<span class="t-sep" aria-hidden="true"></span>' : ""}
      <div class="t-item"><span class="t-num">${s.num}${s.suffix}</span><span class="t-label">${s.label}</span></div>
    `).join(""));
  }

  function renderStats() {
    set("#statsGrid", (S.stats || []).map((s) => `
      <div class="stat"><div class="stat__num">${s.num}<span>${s.suffix}</span></div>
      <div class="stat__label">${s.label}</div></div>
    `).join(""));
  }

  function renderJourneys() {
    set("#journeysGrid", (S.journeys || []).map((j, i) => `
      <article class="jcard reveal" data-delay="${(i % 3) + 1}">
        <div class="jcard__media" style="color:var(--gold)">
          ${FINIAL}
          <div class="jcard__arch" style="background:linear-gradient(158deg, ${j.accent}, ${j.accent2})">
            ${j.badge ? `<span class="jcard__badge">${j.badge}</span>` : ""}
            ${MINI_SKYLINE}
            <span class="jcard__region">${ICONS.pinsm} ${j.region}</span>
          </div>
        </div>
        <div class="jcard__body">
          <h3 class="jcard__title">${j.title}</h3>
          <p class="jcard__subtitle">${j.subtitle}</p>
          <p class="jcard__desc">${j.desc}</p>
          <div class="jcard__meta">
            <span>Duration<b>${j.days} Days</b></span>
            <span>Next Departure<b>${fmtDate(j.nextDate)}</b></span>
          </div>
          <div class="jcard__foot">
            <div class="jcard__price">From<b>${inr(j.priceFrom)}</b></div>
            <a class="jcard__link" href="journey.html?id=${j.id}" aria-label="View ${j.title}">View journey ${ICONS.arrow}</a>
          </div>
        </div>
      </article>
    `).join(""));
  }

  function renderPillars() {
    set("#pillarsGrid", (S.pillars || []).map((p, i) => `
      <article class="pillar reveal" data-delay="${(i % 3) + 1}">
        <div class="pillar__icon">${ICONS[p.icon] || ICONS.lotus}</div>
        <h3>${p.title}</h3><p>${p.text}</p>
      </article>
    `).join(""));
  }

  function renderItinerary() {
    const it = S.featuredItinerary;
    if (!it) return;
    const t = $('[data-itin="title"]'); if (t) t.textContent = it.title;
    const intro = $('[data-itin="intro"]'); if (intro) intro.textContent = it.intro;
    set("#itinFacts", (it.facts || []).map((f) =>
      `<div class="itin__fact">${ICONS[f.icon] || ICONS.calendar}<span>${f.text}</span></div>`).join(""));
    const _jr = (S.journeys || []).find((j) => j.id === it.journeyRef);
    const _days = (_jr && _jr.itinerary ? _jr.itinerary : []).slice(0, 6);
    set("#timeline", _days.map((d, i) => `
      <div class="tl-item reveal" data-delay="${Math.min(i, 5)}">
        <div class="tl-day">Day ${d.day}</div>
        <h3 class="tl-title">${d.title}</h3>
        <p class="tl-desc">${d.desc}</p>
        <div class="tl-tags">${(d.tags || []).map((x) => `<span class="tl-tag">${x}</span>`).join("")}</div>
      </div>`).join(""));
  }

  function renderDestinations() {
    set("#destGrid", (S.destinations || []).map((d) => `
      <article class="dest reveal ${d.wide ? "dest--wide" : ""}">
        <div class="dest__bg" style="background:linear-gradient(158deg, ${d.accent}, #1A050C)">${MINI_SKYLINE}</div>
        <div><div class="dest__name">${d.name}</div><div class="dest__meta">${d.meta}</div></div>
      </article>`).join(""));
  }

  function renderTestimonials() {
    set("#quoteTrack", (S.testimonials || []).map((q, i) => `
      <figure class="quote reveal" data-delay="${i + 1}">
        <div class="quote__mark" aria-hidden="true">&ldquo;</div>
        <div class="quote__stars" aria-label="${q.rating} out of 5">${ICONS.star.repeat(q.rating)}</div>
        <blockquote class="quote__text">${q.quote}</blockquote>
        <figcaption class="quote__who">
          <span class="quote__avatar" aria-hidden="true">${initials(q.name)}</span>
          <span><span class="quote__name">${q.name}</span><br><span class="quote__detail">${q.detail}</span></span>
        </figcaption>
      </figure>`).join(""));
  }

  function renderSteps() {
    set("#stepsGrid", (S.steps || []).map((s, i) => `
      <div class="step reveal" data-delay="${i + 1}">
        <div class="step__no">${String(i + 1).padStart(2, "0")}</div>
        <h3>${s.title}</h3><p>${s.text}</p>
      </div>`).join(""));
  }

  function renderFooterAndContact() {
    const b = S.brand || {};
    $$('[data-brand="established"]').forEach((n) => (n.textContent = b.established || ""));

    set("#footerContact", `
      <li>${ICONS.pin}<span>${b.address || ""}</span></li>
      <li>${ICONS.phone}<a href="tel:${(b.phone || "").replace(/\s/g, "")}">${b.phone || ""}</a></li>
      <li>${ICONS.mail}<a href="mailto:${b.email || ""}">${b.email || ""}</a></li>
    `);

    set("#footerJourneys", (S.journeys || []).slice(0, 5)
      .map((j) => `<a href="journey.html?id=${j.id}">${j.title}</a>`).join(""));

    set("#footerSocial", ["instagram", "facebook", "youtube", "whatsapp"]
      .map((k) => `<a href="#" aria-label="${k}" rel="noopener">${ICONS[k]}</a>`).join(""));

    const call = $("#ctaCall"), mail = $("#ctaMail");
    if (call) call.href = "tel:" + (b.phone || "").replace(/\s/g, "");
    if (mail) mail.href = "mailto:" + (b.email || "");

    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------- Interactions ---- */
  function initHeader() {
    const header = $("#header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initNav() {
    const toggle = $("#navToggle"), backdrop = $("#navBackdrop");
    const close = () => {
      document.body.classList.remove("nav-open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); }
    };
    const open = () => {
      document.body.classList.add("nav-open");
      if (toggle) { toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Close menu"); }
    };
    if (toggle) toggle.addEventListener("click", () =>
      document.body.classList.contains("nav-open") ? close() : open());
    if (backdrop) backdrop.addEventListener("click", close);
    $$("#nav a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 900) close(); });
  }

  function initReveal() {
    const items = $$(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach((n) => io.observe(n));
  }

  function initNewsletter() {
    const form = $("#newsForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#newsEmail");
      form.innerHTML = `<span style="color:var(--gold-2);font-size:.9rem;padding:.4rem 1rem;">ॐ Thank you — we'll be in touch with yatra updates.</span>`;
      if (email) email.blur();
    });
  }

  /* --------------------------------------------------------- Init ------ */
  function init() {
    try {
      buildMandala($("#heroMandala"), { rays: 84 });
      buildMandala($("#ctaMandala"), { rays: 60 });
      renderHeroTrust();
      renderStats();
      renderJourneys();
      renderPillars();
      renderItinerary();
      renderDestinations();
      renderTestimonials();
      renderSteps();
      renderFooterAndContact();
    } catch (err) { console.error("Render error:", err); }

    initHeader();
    initNav();
    initNewsletter();
    initReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
