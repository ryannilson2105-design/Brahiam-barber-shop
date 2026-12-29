(function () {
  "use strict";

  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  function closeMenu() {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  }

  const CONSENT_KEY = "brahiam_cookie_consent_v1";
  const banner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("cookie-accept");
  const declineBtn = document.getElementById("cookie-decline");

  function initAnalytics() {
    const params = new URLSearchParams(window.location.search);
    window.BRAHIAM_ANALYTICS = { consented: true, origin: params.get("utm_source") || "direto" };
  }

  let saved = null;
  try { saved = window.localStorage.getItem(CONSENT_KEY); } catch (_) {}
  if (saved === "accepted") initAnalytics();
  else if (!saved && banner) banner.hidden = false;

  if (acceptBtn && banner) {
    acceptBtn.addEventListener("click", function () {
      try { window.localStorage.setItem(CONSENT_KEY, "accepted"); } catch (_) {}
      banner.hidden = true;
      initAnalytics();
    });
  }
  if (declineBtn && banner) {
    declineBtn.addEventListener("click", function () {
      try { window.localStorage.setItem(CONSENT_KEY, "essential_only"); } catch (_) {}
      banner.hidden = true;
    });
  }

  const docs = {
    privacidade: {
      title: "Política de Privacidade (LGPD)",
      paragraphs: [
        "A Brahiam Barbershop respeita sua privacidade em conformidade com a Lei nº 13.709/2018 (LGPD).",
        "Este site institucional não coleta dados sensíveis nem bancários. Os agendamentos são direcionados aos canais oficiais da barbearia (WhatsApp e AppBarber).",
        "Cookies de medição de tráfego só são ativados mediante consentimento explícito no aviso de cookies."
      ]
    },
    termos: {
      title: "Termos de Uso",
      paragraphs: [
        "Este site apresenta os serviços (Corte, Barba, Visagismo e Prótese Capilar) e as duas unidades da Brahiam Barbershop em São Luís - MA.",
        "Horários, disponibilidade e valores são confirmados diretamente via WhatsApp ou plataforma oficial de agendamento."
      ]
    }
  };

  const modal = document.getElementById("legal-modal");
  const modalTitle = document.getElementById("legal-modal-title");
  const modalBody = document.getElementById("legal-modal-body");
  const modalClose = document.getElementById("legal-modal-close");

  function openModal(key) {
    const doc = docs[key];
    if (!doc || !modal) return;
    modalTitle.textContent = doc.title;
    modalBody.textContent = "";
    doc.paragraphs.forEach(function (t) {
      const p = document.createElement("p");
      p.textContent = t;
      modalBody.appendChild(p);
    });
    modal.hidden = false;
    if (modalClose) modalClose.focus();
  }
  function closeModal() { if (modal) modal.hidden = true; }

  document.querySelectorAll("[data-legal-open]").forEach(function (b) {
    b.addEventListener("click", function () { openModal(b.getAttribute("data-legal-open")); });
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeModal(); closeMenu(); } });
})();
