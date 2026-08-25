/* Journeys listing page */
(function () {
  "use strict";
  const K = window.KPP;
  if (!K) return;
  K.set("#journeysGrid", (K.S.journeys || []).map(K.journeyCard).join(""));
  K.buildMandala(K.$("#ctaMandala"), { rays: 60 });
  K.wireContacts();
  K.observeReveals();
})();
