/* Contact page — enquiry form + contact cards */
(function () {
  "use strict";
  const K = window.KPP;
  if (!K) return;
  const b = K.S.brand || {}, I = K.ICONS;

  /* Contact detail cards */
  K.set("#contactCards", `
    <a class="ccard__row" data-wa>
      <span class="ccard__ic">${I.whatsapp}</span>
      <span><span class="ccard__k">WhatsApp</span><span class="ccard__v">${b.whatsapp || ""}</span></span>
    </a>
    <a class="ccard__row" data-tel>
      <span class="ccard__ic">${I.phone}</span>
      <span><span class="ccard__k">Call us</span><span class="ccard__v">${b.phone || ""}</span></span>
    </a>
    <a class="ccard__row" data-mailto>
      <span class="ccard__ic">${I.mail}</span>
      <span><span class="ccard__k">Email</span><span class="ccard__v">${b.email || ""}</span></span>
    </a>
    <div class="ccard__row ccard__row--static">
      <span class="ccard__ic">${I.pin}</span>
      <span><span class="ccard__k">Visit us</span><span class="ccard__v">${b.address || ""}</span></span>
    </div>
    <div class="ccard__row ccard__row--static">
      <span class="ccard__ic">${I.clock}</span>
      <span><span class="ccard__k">Office hours</span><span class="ccard__v">Mon–Sat · 9:30 am – 7:00 pm IST</span></span>
    </div>`);

  /* Journey dropdown */
  const sel = K.$("#jSelect");
  if (sel) {
    (K.S.journeys || []).forEach((j) => {
      const o = document.createElement("option");
      o.value = j.title; o.textContent = j.title; sel.appendChild(o);
    });
    const misc = document.createElement("option");
    misc.value = "Not sure yet / Custom"; misc.textContent = "Not sure yet / Custom"; sel.appendChild(misc);

    const q = new URLSearchParams(location.search).get("journey");
    if (q) {
      const exists = Array.from(sel.options).some((o) => o.value === q);
      if (!exists) { const oc = document.createElement("option"); oc.value = q; oc.textContent = q; sel.appendChild(oc); }
      sel.value = q;
    }
  }

  /* Submit → compose WhatsApp message + show success */
  const form = K.$("#enquiryForm");
  const val = (id) => (K.$("#" + id) ? K.$("#" + id).value.trim() : "");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let bad = false;
      ["fName", "fPhone"].forEach((id) => {
        const el = K.$("#" + id);
        if (el && !el.value.trim()) { el.classList.add("invalid"); bad = true; }
      });
      if (bad) { const f = form.querySelector(".invalid"); if (f) f.focus(); return; }

      const lines = [
        "Namaste! I would like to enquire about a yatra.",
        "",
        "Name: " + val("fName"),
        "Phone: " + val("fPhone"),
        val("fEmail") ? "Email: " + val("fEmail") : "",
        (K.$("#jSelect") && K.$("#jSelect").value) ? "Journey: " + K.$("#jSelect").value : "",
        val("fDates") ? "Preferred dates: " + val("fDates") : "",
        val("fGroup") ? "Pilgrims: " + val("fGroup") : "",
        val("fMsg") ? "" : "", val("fMsg")
      ].filter((l) => l !== "");
      const wa = "https://wa.me/" + (b.whatsapp || "").replace(/[^0-9]/g, "") + "?text=" + encodeURIComponent(lines.join("\n"));
      const btn = K.$("#waSend"); if (btn) btn.href = wa;

      form.hidden = true;
      const s = K.$("#formSuccess"); if (s) { s.hidden = false; s.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });

    K.$$(".cform input, .cform textarea, .cform select").forEach((el) =>
      el.addEventListener("input", () => el.classList.remove("invalid")));
  }

  const again = K.$("#againBtn");
  if (again) again.addEventListener("click", () => {
    const s = K.$("#formSuccess"); if (s) s.hidden = true;
    if (form) { form.hidden = false; form.reset(); }
  });

  K.wireContacts();
  K.observeReveals();
})();
