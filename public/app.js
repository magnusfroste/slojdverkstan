/* Slöjdverkstan – spel. Verktyg, material och hållbarhet. Slöjd åk 4–6. */
(function () {
  "use strict";
  var D = window.SLOJD;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var P = "#f7f2e6", K = "#2f2a24", TRA = "#c49a62", TRA2 = "#a97b45", TRA3 = "#d9b078",
      LJUS = "#e3cfb4", CREME = "#fffdf7", METALL = "#9aa3a8", METALL2 = "#c3cbd0",
      BL = "#4a7fa5", ROD = "#b5533f", GRON = "#6f9a5f", GUL = "#e8b53a", HUD = "#e8b48c";

  /* ---------- ritverktyg ---------- */
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function c(cx, cy, rad, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="' + f + '"/>'; }
  function p(pts, f, op) { return '<polygon points="' + pts + '" fill="' + f + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function lin(x1, y1, x2, y2, col, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function txt(x, y, s, size, col, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 700) + '" fill="' + (col || K) + '">' + s + '</text>';
  }
  function svg(inner) { return '<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Bild till frågan">' + inner + '</svg>'; }

  /* arbetsbänk: vägg, bänkskiva, träyta */
  function bank() {
    return r(0, 0, 600, 400, "#efe6d2") +
      lin(0, 250, 600, 250, "#ddd0b6", 2) +
      r(0, 300, 600, 100, "#8d6136") +
      r(0, 292, 600, 20, TRA2) + r(0, 292, 600, 8, "#c9a173") +
      lin(40, 336, 560, 336, "#7a5230", 2) + lin(40, 362, 560, 362, "#7a5230", 2);
  }
  function planka(x, y, w, h, f) {
    var s = r(x, y, w, h, f || TRA3, 3), i;
    for (i = 1; i < 4; i++) s += lin(x + 12, y + h * i / 4, x + w - 12, y + h * i / 4, "#c9a173", 1.5);
    return s;
  }
  function spik(x, y, lang) {
    return r(x - 4, y, 8, lang, METALL) + p((x - 13) + "," + y + " " + (x + 13) + "," + y + " " + x + "," + (y - 9), METALL2) +
      lin(x - 13, y, x + 13, y, METALL2, 3);
  }
  function skruv(x, y) {
    return r(x - 5, y, 10, 58, METALL) + r(x - 14, y - 12, 28, 14, METALL2, 3) +
      lin(x - 8, y - 5, x + 8, y - 5, K, 3) + lin(x, y - 12, x, y + 2, K, 3) +
      lin(x - 5, y + 12, x + 5, y + 22, METALL2, 2) + lin(x - 5, y + 28, x + 5, y + 38, METALL2, 2) +
      lin(x - 5, y + 44, x + 5, y + 52, METALL2, 2);
  }

  /* ---------- scenerna ---------- */
  var SCENER = {
    spik: function () {
      return bank() + planka(110, 232, 340, 62) +
        lin(120, 300, 440, 300, "#b98d5c", 2) +
        spik(300, 186, 56) +
        '<ellipse cx="300" cy="296" rx="46" ry="7" fill="#b98d5c" opacity=".7"/>';
    },
    saga: function () {
      return bank() + planka(90, 228, 420, 66) +
        lin(392, 214, 392, 310, K, 2, "10 8") +
        p("392,214 420,214 406,228", "#8d6136") +
        lin(360, 246, 420, 246, "#8d6136", 3) +
        txt(392, 348, "sågsnitt", 16, "#5d4a33", 400);
    },
    tyg_klippa: function () {
      return bank() +
        '<path d="M120 220 q60 -26 120 0 t120 0 t120 0 v92 q-60 22 -120 0 t-120 0 t-120 0 z" fill="#9ec6d8"/>' +
        '<path d="M120 220 q60 -26 120 0 t120 0 t120 0" stroke="#7fb2cf" stroke-width="3" fill="none"/>' +
        lin(300, 196, 300, 318, CREME, 3, "9 7") +
        c(340, 250, 6, CREME) + c(268, 268, 6, CREME) +
        txt(300, 352, "kritstreck", 16, "#5d4a33", 400);
    },
    som: function () {
      return bank() +
        '<path d="M130 214 q70 -22 140 0 t140 0 v104 q-70 24 -140 0 t-140 0 z" fill="#d8c3a5"/>' +
        lin(130, 262, 410, 262, "#a8845c", 2, "12 8") +
        '<path d="M250 250 q10 16 20 0" stroke="' + ROD + '" stroke-width="3" fill="none"/>' +
        '<path d="M300 262 q12 18 24 0" stroke="' + ROD + '" stroke-width="3" fill="none"/>' +
        '<path d="M352 256 q10 16 20 0" stroke="' + ROD + '" stroke-width="3" fill="none"/>' +
        lin(196, 262, 226, 300, ROD, 3) + lin(226, 300, 214, 330, ROD, 3) +
        txt(300, 356, "sömmen har gått upp", 16, "#5d4a33", 400);
    },
    skruv: function () {
      return bank() + planka(130, 238, 340, 58) + skruv(300, 176);
    },
    hylla: function () {
      var s = r(0, 0, 600, 400, "#efe6d2") + r(0, 300, 600, 100, "#e3d6bd") + planka(120, 236, 360, 20, TRA2);
      var cols = [BL, ROD, GRON, GUL, "#7a5a9a"], i;
      for (i = 0; i < 6; i++) {
        s += r(140 + i * 52, 236 - (74 + (i % 3) * 16), 38, 74 + (i % 3) * 16, cols[i % 5], 2);
      }
      s += lin(120, 300, 120, 340, "#8d6136", 6) + lin(480, 300, 480, 340, "#8d6136", 6);
      return s;
    },
    vante: function () {
      var s = r(0, 0, 600, 400, "#dfe9ef") + r(0, 300, 600, 100, "#f2f7fa");
      var i, a;
      for (i = 0; i < 7; i++) {
        a = i * Math.PI / 3.5;
        s += lin(500 + Math.cos(a) * 22, 86 + Math.sin(a) * 22, 500 + Math.cos(a) * 34, 86 + Math.sin(a) * 34, "#9fc0d0", 3);
      }
      s += '<path d="M230 130 q-30 0 -30 32 v34 q0 20 18 20 h10 v44 q0 26 28 26 h60 q28 0 28 -26 v-44 h10 q18 0 18 -20 v-34 q0 -32 -30 -32 h-20 v-14 q0 -16 -18 -16 h-16 q-18 0 -18 16 v14 z" fill="' + ROD + '"/>' +
        r(238, 208, 96, 16, "#f0d7c4") + r(238, 244, 96, 16, "#f0d7c4") +
        '<path d="M250 292 q30 14 60 0" stroke="#f0d7c4" stroke-width="4" fill="none"/>' +
        txt(300, 356, "en vante", 17, "#4a5a62", 400);
      return s;
    },
    handduk: function () {
      var s = r(0, 0, 600, 400, "#eef2f3") + lin(110, 130, 490, 130, METALL, 8) +
        r(110, 130, 20, 20, METALL, 4) + r(470, 130, 20, 20, METALL, 4) +
        r(170, 130, 240, 190, CREME, 4) + r(170, 130, 240, 14, BL) + r(170, 190, 240, 10, BL) + r(170, 300, 240, 14, BL);
      var i;
      for (i = 0; i < 5; i++) s += c(210 + i * 44, 240, 7, "#dbe7ee");
      for (i = 0; i < 4; i++) s += '<path d="M' + (196 + i * 60) + ' 330 q6 18 0 30 q-6 12 0 24" stroke="' + BL + '" stroke-width="3" fill="none" opacity=".65"/>';
      return s;
    },
    smycke: function () {
      return r(0, 0, 600, 400, "#efe6d2") + r(0, 300, 600, 100, "#e3d6bd") +
        '<ellipse cx="300" cy="210" rx="120" ry="34" fill="none" stroke="' + METALL2 + '" stroke-width="14"/>' +
        '<ellipse cx="300" cy="210" rx="120" ry="34" fill="none" stroke="#e9eef0" stroke-width="4"/>' +
        c(300, 176, 16, "#f2f8fa") + p("300,150 308,170 300,190 292,170", "#cfe3ea") +
        lin(300, 300, 300, 210, METALL, 3) +
        txt(300, 356, "tunt men starkt", 17, "#5d4a33", 400);
    },
    skjorta: function () {
      var s = r(0, 0, 600, 400, "#fdf3df") + c(500, 90, 40, GUL);
      var i, a;
      for (i = 0; i < 10; i++) { a = i * Math.PI / 5; s += lin(500 + Math.cos(a) * 50, 90 + Math.sin(a) * 50, 500 + Math.cos(a) * 66, 90 + Math.sin(a) * 66, GUL, 4); }
      s += '<path d="M240 120 l-90 40 24 52 44 -18 v130 h164 v-130 l44 18 24 -52 -90 -40 -30 30 h-60 z" fill="#a9c8b2"/>' +
        '<path d="M270 120 q30 30 60 0" stroke="#7fa58a" stroke-width="4" fill="none"/>' +
        lin(300, 150, 300, 320, "#7fa58a", 2, "8 6") +
        txt(300, 356, "sval i värmen", 17, "#5d4a33", 400);
      return s;
    },
    bomull: function () {
      var s = r(0, 0, 600, 400, "#dfe9ef") + r(0, 190, 600, 210, "#e6dcc4") +
        p("0,200 600,200 600,232 0,232", "#9fc0d0") +
        p("430,214 470,214 460,232 440,232", "#7a5a3a") + r(452, 196, 8, 20, "#7a5a3a");
      var i;
      for (i = 0; i < 5; i++) {
        s += lin(70 + i * 70, 300, 70 + i * 70, 240, "#6f7a4a", 3) +
          c(70 + i * 70, 232, 15, CREME) + c(58 + i * 70, 240, 11, "#f2f8fa") +
          c(82 + i * 70, 240, 11, "#f2f8fa") + c(70 + i * 70, 250, 10, "#f2f8fa");
      }
      s += '<path d="M470 100 q26 34 0 60 q-26 -26 0 -60 z" fill="#7fb2cf"/>' +
        txt(300, 372, "bomullsfält", 17, "#4a5a62", 400);
      return s;
    },
    teak: function () {
      var s = r(0, 0, 600, 400, "#dfe9ef") + r(0, 250, 600, 150, "#7f9a5e");
      var i;
      for (i = 0; i < 4; i++) {
        var x = 70 + i * 110;
        s += r(x - 8, 190, 16, 90, "#6b4b2e") + c(x, 170, 46, "#4f7a3a") + c(x - 34, 190, 30, "#5d8a4e") + c(x + 34, 190, 30, "#5d8a4e");
      }
      s += r(430, 330, 12, 22, "#8d6136") + r(392, 306, 96, 24, TRA3, 3) + r(392, 300, 12, 32, "#8d6136", 3) + r(476, 300, 12, 32, "#8d6136", 3) +
        txt(300, 382, "tropisk regnskog", 17, "#3f4a2f", 400);
      return s;
    },
    aluminium: function () {
      var s = r(0, 0, 600, 400, "#eef1e8") + r(0, 300, 600, 100, "#dde3d6");
      s += r(180, 176, 52, 120, METALL2, 8) + r(180, 176, 52, 14, METALL, 4) + r(188, 196, 36, 44, "#f2f8fa", 3) +
        r(256, 200, 52, 96, "#7fb2cf", 8) + r(256, 200, 52, 14, "#5d94b3", 4) + r(264, 218, 36, 34, "#f2f8fa", 3);
      var i, a;
      for (i = 0; i < 3; i++) {
        a = -0.5 + i * 0.5;
        s += '<path d="M' + (400 + i * 34) + ' 260 l18 -18 l18 18" stroke="' + GRON + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          lin(418 + i * 34, 242, 418 + i * 34, 210, GRON, 5);
      }
      s += p("470,150 500,200 484,200 500,250 456,196 474,196", GUL) +
        txt(300, 372, "samma burk, ny gång", 17, "#3f4a2f", 400);
      return s;
    },
    laga: function () {
      return bank() +
        '<path d="M180 150 q-40 0 -40 34 l-10 96 q0 20 20 20 h30 l10 -60 v110 h40 v-110 h20 v110 h40 v-110 l10 60 h30 q20 0 20 -20 l-10 -96 q0 -34 -40 -34 z" fill="#c9a0a8"/>' +
        lin(300, 200, 300, 300, "#8f6f78", 2, "10 8") +
        '<path d="M286 236 q14 18 28 0" stroke="' + ROD + '" stroke-width="3" fill="none"/>' +
        '<path d="M300 300 q16 22 32 4" stroke="' + ROD + '" stroke-width="3" fill="none"/>' +
        lin(330, 306, 366, 336, ROD, 3) +
        txt(300, 372, "en söm har brustit", 16, "#5d4a33", 400);
    },
    saga_saker: function () {
      return bank() + planka(80, 236, 440, 58) +
        r(140, 216, 34, 84, METALL, 5) + r(130, 292, 54, 12, METALL2, 3) +
        r(330, 210, 120, 16, METALL2, 3) + p("330,210 300,196 300,240 330,226", "#7d868b") +
        p("450,218 500,206 500,232 450,226", "#8d6136") +
        lin(378, 196, 378, 320, K, 2, "9 7") +
        txt(300, 356, "listen sitter fast i tvingen", 16, "#5d4a33", 400);
    }
  };

  function rita(u) {
    scen.innerHTML = svg(SCENER[u.ritning] ? SCENER[u.ritning]() : "");
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nasta").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = D.RATT + " " + u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) {
        forklaring.textContent = D.FEL1; forklaring.hidden = false;
        prata(D.FEL1);
      } else {
        markera(u.r, "puls");
        forklaring.textContent = D.FEL2 + " " + u.forklaring; forklaring.hidden = false;
        prata(D.FEL2);
        skicka("hint");
        S.svarad = true;
        visaNasta();
      }
    }
  }

  function visaNasta() {
    var b = $("nasta");
    b.hidden = false;
    b.textContent = (S.idx === items().length - 1) ? "Klar" : "Nästa";
    b.focus({ preventScroll: true });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    $("nasta").hidden = true;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA;
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    skicka("level", S.niva);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) {
        S.niva++; S.idx = 0; $("spela").hidden = false; visa();
        skicka("level", S.niva);
        prata(D.NIVAER[S.niva - 1].intro);
      } else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("nasta").addEventListener("click", nasta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
    else { var u = nu(); if (u) prata(u.fraga); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, rita: rita, SCENER: SCENER };
})();
