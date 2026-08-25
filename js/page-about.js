/* About page — render pillars + stats, build guru halo */
(function () {
  "use strict";
  const K = window.KPP;
  if (!K) return;

  K.set("#pillarsGrid", (K.S.pillars || []).map((p, i) => `
    <article class="pillar reveal" data-delay="${(i % 3) + 1}">
      <div class="pillar__icon">${K.ICONS[p.icon] || K.ICONS.lotus}</div>
      <h3>${p.title}</h3><p>${p.text}</p>
    </article>`).join(""));

  K.set("#statsGrid", (K.S.stats || []).map((s) => `
    <div class="stat"><div class="stat__num">${s.num}<span>${s.suffix}</span></div>
    <div class="stat__label">${s.label}</div></div>`).join(""));

  K.buildMandala(K.$("#guruHalo"), { rays: 84 });
  K.buildMandala(K.$("#ctaMandala"), { rays: 60 });
  K.wireContacts();
  K.observeReveals();
})();
