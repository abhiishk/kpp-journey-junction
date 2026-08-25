/* Journey detail page — reads ?id= and renders one journey */
(function () {
  "use strict";
  const K = window.KPP;
  if (!K) return;
  const I = K.ICONS, inr = K.inr, fmtDate = K.fmtDate;

  const id = new URLSearchParams(location.search).get("id");
  const j = id ? (K.S.journeys || []).find((x) => x.id === id) : (K.S.journeys || [])[0];

  if (!j) {
    K.set("#jHeroInner", `<div class="container page-hero__inner">
      <h1 class="display page-hero__title reveal is-in">Journey not found</h1>
      <p class="lead page-hero__sub reveal is-in">Please choose from our <a href="journeys.html" class="ilink">sacred journeys</a>.</p></div>`);
    K.buildMandala(K.$("#ctaMandala"), { rays: 60 });
    K.wireContacts(); K.observeReveals();
    return;
  }

  document.title = `${j.title} — KPP Journey Junction`;

  K.set("#jHeroInner", `
    <div class="container page-hero__inner jhero__inner">
      <a class="jhero__back reveal is-in" href="journeys.html">← All journeys</a>
      <p class="eyebrow is-centered reveal is-in" data-delay="1">${j.region}</p>
      <h1 class="display page-hero__title reveal is-in" data-delay="2">${j.title}</h1>
      <p class="lead page-hero__sub reveal is-in" data-delay="3">${j.subtitle}</p>
      <div class="jhero__meta reveal is-in" data-delay="4">
        <span>${I.calendar} ${j.days} Days · ${j.nights} Nights</span>
        <span>${I.clock} Next: ${fmtDate(j.nextDate)}</span>
        <span>${I.pinsm} From ${inr(j.priceFrom)}</span>
      </div>
    </div>`);

  K.set("#jOverview", `
    <div class="reveal jblock">
      <p class="eyebrow">The Journey</p>
      <h2 class="h2 jblock__h2">Overview</h2>
      <p class="jprose">${j.overview || j.desc}</p>
    </div>`);

  if (j.highlights && j.highlights.length) {
    K.set("#jHighlights", `
      <div class="reveal jblock">
        <h3 class="jblock__title">Journey highlights</h3>
        <ul class="jhl">${j.highlights.map((h) => `<li>${I.check}<span>${h}</span></li>`).join("")}</ul>
      </div>`);
  }

  if (j.itinerary && j.itinerary.length) {
    K.set("#jItinerary", `
      <div class="reveal jblock">
        <h3 class="jblock__title">Day-by-day itinerary</h3>
        <div class="timeline timeline--light">
          ${j.itinerary.map((d) => `
            <div class="tl-item">
              <div class="tl-day">Day ${d.day}</div>
              <h4 class="tl-title">${d.title}</h4>
              <p class="tl-desc">${d.desc}</p>
              <div class="tl-tags">${(d.tags || []).map((t) => `<span class="tl-tag">${t}</span>`).join("")}</div>
            </div>`).join("")}
        </div>
      </div>`);
  }

  K.set("#jIncl", `
    <div class="reveal jblock">
      <h3 class="jblock__title">What's included</h3>
      <div class="jincl">
        <ul class="jincl__col jincl__yes">${(j.inclusions || []).map((x) => `<li>${I.check}<span>${x}</span></li>`).join("")}</ul>
        <ul class="jincl__col jincl__no">${(j.exclusions || []).map((x) => `<li>${I.close}<span>${x}</span></li>`).join("")}</ul>
      </div>
    </div>`);

  K.set("#jBook", `
    <div class="jbook__price">From <b>${inr(j.priceFrom)}</b><span>per person</span></div>
    <ul class="jbook__facts">
      <li>${I.calendar}<span>${j.days} Days · ${j.nights} Nights</span></li>
      <li>${I.clock}<span>Next departure ${fmtDate(j.nextDate)}</span></li>
      <li>${I.group}<span>Small groups & private departures</span></li>
    </ul>
    <a class="btn btn--gold jbook__cta" href="contact.html?journey=${encodeURIComponent(j.title)}">Enquire about this yatra ${I.arrow}</a>
    <a class="btn btn--ghost-ink jbook__cta" data-wa>WhatsApp us</a>
    <p class="jbook__note">Customisable dates · Family & group rates available</p>`);

  K.buildMandala(K.$("#ctaMandala"), { rays: 60 });
  K.wireContacts();
  K.observeReveals();
})();
