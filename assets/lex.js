/* LEXGRAPH shared chrome + design tokens.
   One file, so no page can drift from the locked token set. */

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#FF0000",
        "background-light": "#E5E5E5",
        "background-dark": "#000000",
        "surface": "#FFFFFF",
        "text-ink": "#000000",
        "muted": "#888888",
        "accent": "#FF0000"
      },
      fontFamily: {
        "display": ["Inter", "Helvetica", "sans-serif"],
        "body": ["Inter", "Helvetica", "sans-serif"],
        "heading": ["Inter", "Helvetica", "sans-serif"],
        "mono": ["Inter", "Helvetica", "sans-serif"]
      },
      letterSpacing: { "tighter": "-0.05em", "tight": "-0.025em" },
      borderRadius: { "DEFAULT": "0px", "none": "0px" },
      borderWidth: { "1": "2px", "2": "4px" }
    }
  }
};

var LEX = (function () {
  var PAGES = [
    ["index.html", "LANDING"],
    ["login.html", "LOGIN"],
    ["signup.html", "SIGN UP"],
    ["persona.html", "PERSONA"],
    ["dashboard.html", "DASHBOARD"],
    ["upload.html", "UPLOAD"],
    ["pipeline.html", "PIPELINE"],
    ["explorer.html", "GRAPH EXPLORER"],
    ["chat.html", "ASK"],
    ["verify.html", "VERIFICATION"],
    ["history.html", "HISTORY"]
  ];
  var PERSONAS = ["LAWYER", "STUDENT", "CITIZEN", "MSME"];

  function persona() {
    var p = localStorage.getItem("lex.persona");
    return PERSONAS.indexOf(p) > -1 ? p : "LAWYER";
  }
  function setPersona(p) {
    localStorage.setItem("lex.persona", p);
    document.querySelectorAll("[data-persona-label]").forEach(function (el) {
      el.textContent = p + " MODE";
    });
  }
  function param(name) {
    return new URLSearchParams(location.search).get(name) || "";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function logQuery(q) {
    if (!q) return;
    var all = JSON.parse(localStorage.getItem("lex.history") || "[]");
    all.unshift({ q: q, persona: persona(), at: new Date().toISOString() });
    localStorage.setItem("lex.history", JSON.stringify(all.slice(0, 25)));
  }
  function history() {
    return JSON.parse(localStorage.getItem("lex.history") || "[]");
  }

  var LOGO =
    '<a class="flex items-center gap-4 text-inherit pointer-events-auto" href="index.html">' +
    '<div class="size-6 text-primary"><svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" fill="currentColor"></path>' +
    "</svg></div>" +
    '<h2 class="text-3xl font-heading font-black leading-tight tracking-tighter uppercase">LEXGRAPH</h2></a>';

  function header(dark) {
    var h = document.createElement("header");
    h.className =
      "fixed top-0 right-0 left-16 flex items-start justify-between whitespace-nowrap p-8 z-40 pointer-events-none " +
      (dark ? "text-surface" : "text-text-ink");
    h.innerHTML =
      LOGO +
      '<div class="flex flex-1 justify-end items-center gap-6 pointer-events-auto mt-2">' +
      '<span data-persona-label class="' +
      (dark ? "bg-surface text-text-ink" : "bg-text-ink text-surface") +
      ' px-3 py-1 text-xs font-black uppercase tracking-widest">' + persona() + ' MODE</span>' +
      '<a href="persona.html" title="Change lens" class="material-symbols-outlined hover:text-primary transition-colors">settings</a>' +
      '<a class="text-sm font-bold hover:text-primary uppercase tracking-tight hidden md:inline" href="verify.html">How verification works</a>' +
      '<button id="lex-index-btn" class="border-2 ' + (dark ? "border-surface" : "border-text-ink") +
      ' px-3 py-1 text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-surface hover:border-primary transition-colors">INDEX</button>' +
      "</div>";
    document.body.insertBefore(h, document.body.firstChild);
  }

  function rail() {
    var d = document.createElement("div");
    d.className = "rotated-search flex items-center bg-text-ink text-surface border-b-2 border-background-light";
    d.innerHTML =
      '<form class="w-full flex h-16">' +
      '<div class="search-container flex items-center w-full h-full bg-text-ink focus-within:bg-primary transition-colors">' +
      '<span class="material-symbols-outlined text-surface pl-8">search</span>' +
      '<input name="q" required value="' + esc(param("q")) +
      '" class="w-full h-full bg-transparent border-none focus:ring-0 text-surface font-mono text-lg placeholder:text-muted px-6 uppercase font-bold tracking-tight outline-none" placeholder="Enter legal query or case citation..." type="text"/>' +
      '<button class="h-full px-12 bg-primary text-surface font-mono text-xl font-black uppercase tracking-tighter hover:bg-surface hover:text-primary transition-colors" type="submit">SEARCH</button>' +
      "</div></form>";
    document.body.appendChild(d);
    d.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = d.querySelector("input").value.trim();
      if (!v) return;
      logQuery(v);
      location.href = "chat.html?q=" + encodeURIComponent(v);
    });
  }

  function footer(dark) {
    var f = document.createElement("footer");
    f.className =
      "ml-16 border-t-4 py-8 px-8 lg:px-16 mt-auto " +
      (dark ? "border-surface bg-background-dark text-surface" : "border-text-ink bg-surface text-text-ink");
    f.innerHTML =
      '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 font-mono text-sm uppercase font-bold tracking-tight">' +
      '<div class="flex flex-col gap-2"><span class="text-muted">SYSTEM_STATUS</span>' +
      '<span class="text-primary flex items-center gap-2"><span class="w-3 h-3 bg-primary inline-block blink"></span> OPERATIONAL</span></div>' +
      '<div class="flex flex-col gap-2"><span class="text-muted">DOCUMENTS_INDEXED</span><span class="text-xl">01 &middot; 249 PAGES</span></div>' +
      '<div class="flex flex-col gap-2"><span class="text-muted">LAST_UPDATE</span><span>2024-05-24 14:00 UTC</span></div>' +
      '<div class="flex flex-col gap-2"><span class="text-muted">VERIFICATION_NODE</span><span>us-east-alpha-09</span></div>' +
      "</div>";
    document.body.appendChild(f);
  }

  function indexOverlay() {
    var here = location.pathname.split("/").pop() || "index.html";
    var o = document.createElement("div");
    o.id = "lex-index";
    o.className = "fixed inset-0 z-[60] bg-text-ink text-surface p-8 lg:p-16 overflow-y-auto hidden";
    o.innerHTML =
      '<div class="flex justify-between items-start mb-12 gap-8">' +
      '<h2 class="font-heading text-4xl md:text-6xl font-black uppercase tracking-tighter border-l-[12px] border-primary pl-6">PAGE INDEX</h2>' +
      '<button id="lex-index-close" class="border-2 border-surface px-4 py-2 font-black uppercase text-sm tracking-widest hover:bg-primary hover:border-primary shrink-0">CLOSE &#10005;</button>' +
      "</div>" +
      '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface border-2 border-surface">' +
      PAGES.map(function (p, i) {
        return (
          '<a href="' + p[0] + '" class="block p-8 transition-colors ' +
          (p[0] === here ? "bg-primary text-surface" : "bg-text-ink text-surface hover:bg-primary") +
          '"><span class="block font-mono text-xs text-muted mb-2">' + String(i).padStart(2, "0") + "</span>" +
          '<span class="font-heading text-2xl font-black uppercase tracking-tighter">' + p[1] + "</span></a>"
        );
      }).join("") +
      "</div>";
    document.body.appendChild(o);
    document.getElementById("lex-index-btn").addEventListener("click", function () { o.classList.remove("hidden"); });
    o.querySelector("#lex-index-close").addEventListener("click", function () { o.classList.add("hidden"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") o.classList.add("hidden"); });
  }

  function wirePersonaPicks() {
    var pills = document.querySelectorAll("[data-persona-pick]");
    function paint() {
      pills.forEach(function (el) {
        var on = el.dataset.personaPick === persona();
        el.classList.toggle("bg-text-ink", on);
        el.classList.toggle("text-surface", on);
      });
    }
    pills.forEach(function (el) {
      el.addEventListener("click", function () { setPersona(el.dataset.personaPick); paint(); });
    });
    paint();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var dark = document.body.dataset.theme === "dark";
    header(dark);
    rail();
    footer(dark);
    indexOverlay();
    wirePersonaPicks();
  });

  return {
    persona: persona, setPersona: setPersona, param: param,
    esc: esc, logQuery: logQuery, history: history, PERSONAS: PERSONAS
  };
})();
