document.addEventListener("DOMContentLoaded", () => {
  const config = window.WEDDING_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Apply editable text from config.js.
  $$('[data-config]').forEach((element) => {
    const key = element.dataset.config;
    if (typeof config[key] === "string") element.textContent = config[key];
  });

  // Set title and wedding details.
  if (config.groomName && config.brideName) {
    document.title = `${config.brideName} & ${config.groomName} | Cérémonie du Nikah`;
  }
  const timeLabel = $("#weddingTimeLabel");
  if (timeLabel && config.time) timeLabel.textContent = config.time;
  const dateLabel = $("#weddingDateLabel");
  if (dateLabel && config.dateLabel) dateLabel.textContent = config.dateLabel;

  // Google Maps : on ouvre le lien court exact dans un nouvel onglet.
  // Le lien court n'est pas une URL d'intégration ; la zone visuelle locale évite l'erreur d'iframe Google.
  const mapsButton = $("#mapsButton");
  const mapPreview = $("#mapPreview");
  if (mapsButton && config.mapsUrl) mapsButton.href = config.mapsUrl;
  if (mapPreview && config.mapsUrl) mapPreview.href = config.mapsUrl;

  // Helpers for smooth page-to-page transitions.
  function goToPage(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // PAGE 1 : enveloppe 3D (cover3d.js). Un tap sur le médaillon ouvre l'enveloppe,
  // puis la page 2 apparaît automatiquement. Si WebGL est indisponible, un repli simple est utilisé.
  const cover = $("#cover");
  const openButton = $("#openInvitation");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cover3d = window.Cover3D && cover ? window.Cover3D.create(cover, config) : null;
  window.weddingCover = cover3d;
  if (cover && !cover3d) cover.classList.add("no-3d");

  // Évite d'afficher brièvement une ancienne couverture de secours avant le rendu 3D final.
  const revealSite = () => document.documentElement.classList.add("site-ready");
  Promise.resolve(cover3d && cover3d.ready)
    .catch((error) => { console.warn("Cover 3D unavailable:", error); })
    .then(revealSite);

  function resetCover() {
    if (!cover || !cover.classList.contains("is-opening")) return;
    cover.classList.remove("is-opening");
    if (cover3d) cover3d.reset();
    if (openButton) {
      openButton.disabled = false;
      openButton.setAttribute("aria-label", "Ouvrir l'invitation");
    }
  }

  if (cover && openButton) {
    openButton.addEventListener("click", () => {
      if (cover.classList.contains("is-opening")) return;
      cover.classList.add("is-opening");
      openButton.disabled = true;
      openButton.setAttribute("aria-label", "Ouverture de l'invitation en cours");
      if (cover3d && !reducedMotion) cover3d.open(() => goToPage("bismillahPage"));
      else window.setTimeout(() => goToPage("bismillahPage"), reducedMotion ? 350 : 800);
    });

    // Quand on remonte tout en haut, l'enveloppe est de nouveau fermée, prête à être rouverte.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        if (entries[0].intersectionRatio < 0.15) window.setTimeout(() => {
          if (cover.getBoundingClientRect().bottom < window.innerHeight * 0.2) resetCover();
        }, 600);
      }, { threshold: [0, 0.05, 0.1, 0.15, 0.3] }).observe(cover);
    }
  }

  // Continue buttons between all pages.
  $$("[data-next]").forEach((button) => {
    button.addEventListener("click", () => goToPage(button.dataset.next));
  });

  // Countdown cible l'heure légale du Maroc, indépendamment du fuseau du visiteur.
  // config.weddingDateISO doit contenir un fuseau explicite (Z ou ±HH:MM).
  function parseWeddingDate() {
    if (!config.weddingDateISO) return null;
    const parsed = new Date(config.weddingDateISO);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const weddingDate = parseWeddingDate();
  const countdownEls = {
    days: $("#days"),
    hours: $("#hours"),
    minutes: $("#minutes"),
    seconds: $("#seconds")
  };
  const countdownNote = $("#countdownNote");

  if (weddingDate && Object.values(countdownEls).every(Boolean)) {
    const weekdayEl = $("#weddingWeekday");
    if (weekdayEl) {
      weekdayEl.textContent = new Intl.DateTimeFormat("fr-FR", {
        weekday: "long",
        timeZone: "Africa/Casablanca"
      }).format(weddingDate).toUpperCase();
    }

    let countdownInterval = null;
    function updateCountdown() {
      const difference = weddingDate.getTime() - Date.now();
      if (difference <= 0) {
        Object.values(countdownEls).forEach((element) => element.textContent = "00");
        if (countdownNote) countdownNote.textContent = "Le grand jour est arrivé !";
        if (countdownInterval !== null) {
          window.clearInterval(countdownInterval);
          countdownInterval = null;
        }
        return;
      }
      const days = Math.floor(difference / 86400000);
      const hours = Math.floor((difference % 86400000) / 3600000);
      const minutes = Math.floor((difference % 3600000) / 60000);
      const seconds = Math.floor((difference % 60000) / 1000);
      countdownEls.days.textContent = String(days).padStart(2, "0");
      countdownEls.hours.textContent = String(hours).padStart(2, "0");
      countdownEls.minutes.textContent = String(minutes).padStart(2, "0");
      countdownEls.seconds.textContent = String(seconds).padStart(2, "0");
    }
    updateCountdown();
    if (weddingDate.getTime() > Date.now()) {
      countdownInterval = window.setInterval(updateCountdown, 1000);
    }
  } else if (countdownNote) {
    countdownNote.textContent = "Veuillez vérifier la date dans config.js.";
  }

  // Reveal sections as they enter the viewport.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Reading progress indicator.
  const progressBar = $("#pageProgressBar");
  let progressTicking = false;
  function updateProgress() {
    if (!progressBar || progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
      progressTicking = false;
    });
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // RSVP popup. A blank endpoint is deliberately not presented as a sent RSVP.
  const rsvpForm = $("#rsvpForm");
  const dialog = $("#rsvpDialog");
  const dialogTitle = $("#dialogTitle");
  const dialogMessage = $("#dialogMessage");
  const closeDialog = () => {
    if (dialog && typeof dialog.close === "function" && dialog.open) dialog.close();
  };
  $("#closeDialog")?.addEventListener("click", closeDialog);
  $("#dialogOk")?.addEventListener("click", closeDialog);
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });

  function showDialog(title, message) {
    if (!dialog) return;
    if (dialogTitle) dialogTitle.textContent = title;
    if (dialogMessage) dialogMessage.textContent = message;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else window.alert(`${title}\n\n${message}`);
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!rsvpForm.reportValidity()) return;

      const formData = new FormData(rsvpForm);
      const payload = {
        name: String(formData.get("guestName") || "").trim(),
        attendance: String(formData.get("attendance") || ""),
        message: String(formData.get("guestMessage") || "").trim(),
        submittedAt: new Date().toISOString()
      };

      if (!config.rsvpEndpoint) {
        showDialog(
          "Merci pour votre réponse !",
          "Le formulaire visuel fonctionne, mais les réponses ne sont pas encore envoyées au couple. Il faudra connecter une destination gratuite (par exemple Google Sheets via Apps Script) pour les recevoir."
        );
        return;
      }

      const submitButton = $(".submit-rsvp", rsvpForm);
      if (submitButton) submitButton.disabled = true;
      try {
        await fetch(config.rsvpEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        showDialog("Merci !", "Votre réponse a été transmise au service de confirmation.");
        rsvpForm.reset();
      } catch (error) {
        console.error("RSVP submission failed:", error);
        showDialog("Envoi impossible", "La réponse n'a pas pu être transmise. Veuillez réessayer ou contacter le couple.");
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  console.log("Wedding invitation ready.");
});
