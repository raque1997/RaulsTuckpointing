/* Raul's Tuckpointing and Masonry — Bilingual toggle, mobile menu, FAQ accordion, and form validation. */
(function () {
  "use strict";
  var TEXT = window.SITE_TEXT || { en: {}, es: {} };
  var KEY = "rtm-lang";
  var lang = "en";

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }

  function setLang(next) {
    lang = TEXT[next] ? next : "en";
    var dict = TEXT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"), v = dict[p[1]];
        if (v !== undefined) el.setAttribute(p[0], plain(v));
      });
    });
    document.querySelectorAll(".err:not([hidden])").forEach(function (el) {
      el.textContent = dict[el.getAttribute("data-err")];
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    save(lang);
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  setLang(saved() || "en");

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { menuBtn.click(); menuBtn.focus(); }
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var open = q.getAttribute("aria-expanded") !== "true";
      q.setAttribute("aria-expanded", String(open));
      document.getElementById(q.getAttribute("aria-controls")).hidden = !open;
    });
  });

  // Estimate form validation (local preview)
  var form = document.getElementById("estimate-form");
  if (!form) return;
  var ok = document.getElementById("form-ok");
  var rules = {
    "f-name": function (v) { return v.trim().length >= 2; },
    "f-phone": function (v) { var d = v.replace(/\D/g, ""); return d.length === 10 || (d.length === 11 && d[0] === "1"); },
    "f-email": function (v) { return v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    "f-service": function (v) { return v !== ""; },
    "f-city": function (v) { return v.trim().length >= 2; }
  };
  function check(id) {
    var input = document.getElementById(id), err = document.getElementById(id + "-err");
    var valid = rules[id](input.value);
    input.setAttribute("aria-invalid", String(!valid));
    if (valid) { err.hidden = true; input.removeAttribute("aria-describedby"); }
    else { err.textContent = TEXT[lang][err.getAttribute("data-err")]; err.hidden = false; input.setAttribute("aria-describedby", id + "-err"); }
    return valid;
  }
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("blur", function () { if (input.value) check(id); });
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") check(id); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (id) { return !check(id); });
    if (bad.length) { document.getElementById(bad[0]).focus(); return; }
    form.hidden = true;
    ok.hidden = false;
    ok.focus();
  });
  document.getElementById("form-again").addEventListener("click", function () {
    form.reset();
    Object.keys(rules).forEach(function (id) { document.getElementById(id).removeAttribute("aria-invalid"); });
    ok.hidden = true;
    form.hidden = false;
    document.getElementById("f-name").focus();
  });
})();
