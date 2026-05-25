(function () {
  "use strict";

  /** Replace with your clinic WhatsApp number (country code, no + or spaces). Example: 919876543210 */
  var WHATSAPP_NUMBER = "919876543210";

  var LANG_KEY = "clinic-lang";
  var langOverlay = document.getElementById("lang-overlay");
  var langSwitch = document.getElementById("lang-switch");
  var langSwitchLabel = document.getElementById("lang-switch-label");
  var appointmentForm = document.getElementById("appointment-form");
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var visitDateInput = document.getElementById("visit-date");

  function getLang() {
    return localStorage.getItem(LANG_KEY) === "hi" ? "hi" : "en";
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    applyTranslations(lang);
    if (langSwitchLabel) {
      langSwitchLabel.textContent = lang === "hi" ? "हिं" : "EN";
    }
  }

  function t(key) {
    var lang = getLang();
    var strings = window.CLINIC_I18N[lang] || window.CLINIC_I18N.en;
    return strings[key] != null ? strings[key] : key;
  }

  function applyTranslations(lang) {
    var strings = window.CLINIC_I18N[lang] || window.CLINIC_I18N.en;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (strings[key] != null) {
        el.textContent = strings[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (strings[key] != null) {
        el.placeholder = strings[key];
      }
    });
    var timeSelect = document.getElementById("visit-time");
    if (timeSelect && timeSelect.options[0]) {
      timeSelect.options[0].textContent = strings.formTimeSelect;
    }
    document.title = strings.clinicName;
  }

  function showLangOverlay() {
    if (langOverlay) {
      langOverlay.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function hideLangOverlay() {
    if (langOverlay) {
      langOverlay.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function initLanguage() {
    var saved = localStorage.getItem(LANG_KEY);
    if (!saved) {
      showLangOverlay();
    } else {
      setLang(saved);
    }

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        setLang(lang);
        hideLangOverlay();
      });
    });

    if (langSwitch) {
      langSwitch.addEventListener("click", function () {
        setLang(getLang() === "en" ? "hi" : "en");
      });
    }
  }

  function initNav() {
    if (!navToggle || !navMenu) return;

    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setMinDate() {
    if (!visitDateInput) return;
    var today = new Date();
    var y = today.getFullYear();
    var m = String(today.getMonth() + 1).padStart(2, "0");
    var d = String(today.getDate()).padStart(2, "0");
    visitDateInput.min = y + "-" + m + "-" + d;
  }

  function formatDisplayDate(isoDate) {
    try {
      return new Date(isoDate + "T12:00:00").toLocaleDateString(
        getLang() === "hi" ? "hi-IN" : "en-IN",
        { weekday: "short", year: "numeric", month: "short", day: "numeric" }
      );
    } catch (e) {
      return isoDate;
    }
  }

  function formatTimeSlot(value) {
    var map = {
      "09:00": "9:00 AM",
      "10:00": "10:00 AM",
      "11:00": "11:00 AM",
      "12:00": "12:00 PM",
      "17:00": "5:00 PM",
      "18:00": "6:00 PM",
      "19:00": "7:00 PM",
    };
    return map[value] || value;
  }

  function buildWhatsAppMessage(data) {
    var lines = [
      t("whatsappGreeting"),
      "",
      t("whatsappRequest"),
      "",
      "* " + t("whatsappName") + ": " + data.name,
      "* " + t("whatsappPhone") + ": " + data.phone,
      "* " + t("whatsappDate") + ": " + formatDisplayDate(data.date),
      "* " + t("whatsappTime") + ": " + formatTimeSlot(data.time),
    ];
    if (data.reason && data.reason.trim()) {
      lines.push("* " + t("whatsappReason") + ": " + data.reason.trim());
    }
    return lines.join("\n");
  }

  function validateForm(name, phone, date, time) {
    if (!name.trim()) {
      alert(t("formErrorName"));
      return false;
    }
    var digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      alert(t("formErrorPhone"));
      return false;
    }
    if (!date) {
      alert(t("formErrorDate"));
      return false;
    }
    if (!time) {
      alert(t("formErrorTime"));
      return false;
    }
    return true;
  }

  function initAppointment() {
    if (!appointmentForm) return;

    appointmentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("patient-name").value;
      var phone = document.getElementById("patient-phone").value;
      var date = document.getElementById("visit-date").value;
      var time = document.getElementById("visit-time").value;
      var reason = document.getElementById("visit-reason").value;

      if (!validateForm(name, phone, date, time)) return;

      var message = buildWhatsAppMessage({
        name: name.trim(),
        phone: phone.trim(),
        date: date,
        time: time,
        reason: reason,
      });

      var url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  function initYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  initLanguage();
  initNav();
  setMinDate();
  initAppointment();
  initYear();
})();
