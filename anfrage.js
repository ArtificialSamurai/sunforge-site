/* =====================================================================
   SUNFORGE ANFRAGE-MODUL
   Selbständiges Overlay für Angebots-/Beratungsanfragen. Ohne Backend:
   Versand als strukturiertes Mail (mailto) an den SunForge-Posteingang,
   der die Anfrage an passende Anbieter vermittelt (Lead-Modell).

   Nutzung:  SF_ANFRAGE.open({ betreff: "…", zeilen: [["Label","Wert"],…] })
   Demo:     ?demo=1 in der URL (oder SF_CONFIG.anfrage.demo = true)
             => nichts wird versendet, stattdessen Vorschau des Mails.
             Gedacht fürs Onboarding: zeigt, wie ein Lead ankommt.

   Sicherheitsgrundsätze: jeder Wert wird vor dem Einsetzen in HTML
   escaped (esc()); der Mail-Body entsteht per encodeURIComponent.
   ===================================================================== */
(function(){
"use strict";

function esc(v){
  return String(v == null ? "" : v).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];
  });
}

var ACFG = (window.SF_CONFIG && window.SF_CONFIG.anfrage) || {};
var EMPFAENGER = ACFG.email || "anfrage@sunforge.ch";
var MANDANT = (window.SF_CONFIG && window.SF_CONFIG.mandant) || "sunforge";
var DEMO = ACFG.demo === true ||
  (function(){ try { return new URLSearchParams(location.search).get("demo") === "1"; } catch(e){ return false; } })();

/* ---------- Styles (einmalig injiziert, nutzt die Seiten-Variablen) ---------- */
var css = ""
+ ".sfa-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:900;display:flex;align-items:flex-start;justify-content:center;padding:4vh 16px;overflow:auto}"
+ ".sfa-modal{background:var(--bg,#F7F5F0);color:var(--ink,#211F1A);border:1px solid var(--line,#DAD5C8);border-radius:18px;max-width:560px;width:100%;padding:26px 28px 24px;position:relative;box-shadow:0 18px 60px rgba(0,0,0,.25)}"
+ ".sfa-modal h2{font-family:'Fraunces',Georgia,serif;font-weight:400;font-size:26px;margin:0 0 6px}"
+ ".sfa-sub{color:var(--muted,#5D5A50);font-size:14px;margin:0 0 16px;line-height:1.5}"
+ ".sfa-demo{position:absolute;top:18px;right:52px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--sun,#8A5E06);border:1px solid var(--sun,#8A5E06);border-radius:999px;padding:3px 10px}"
+ ".sfa-x{position:absolute;top:14px;right:14px;background:none;border:1px solid var(--line,#DAD5C8);border-radius:999px;color:var(--muted,#5D5A50);width:30px;height:30px;cursor:pointer;font-size:15px;line-height:1}"
+ ".sfa-ctx{border:1px solid var(--line,#DAD5C8);border-radius:12px;padding:12px 16px;margin-bottom:16px;font-size:13.5px}"
+ ".sfa-ctx b{display:inline-block;min-width:130px;color:var(--faint,#6B675C);font-weight:500}"
+ ".sfa-ctx div{padding:2px 0}"
+ ".sfa-form label{display:block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--faint,#6B675C);margin:12px 0 4px}"
+ ".sfa-form input,.sfa-form textarea{width:100%;box-sizing:border-box;background:var(--bg2,#EFECE4);color:var(--ink,#211F1A);border:1px solid var(--line,#DAD5C8);border-radius:10px;padding:10px 12px;font-family:inherit;font-size:15px}"
+ ".sfa-form input:focus,.sfa-form textarea:focus{outline:2px solid var(--sun-bg,#E9A83C);outline-offset:1px}"
+ ".sfa-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}"
+ "@media(max-width:480px){.sfa-row{grid-template-columns:1fr}}"
+ ".sfa-err{color:#A33B2E;font-size:13px;margin-top:10px;min-height:1em}"
+ ".sfa-consent{color:var(--faint,#6B675C);font-size:12px;margin-top:14px;line-height:1.5}"
+ ".sfa-actions{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}"
+ ".sfa-btn{border-radius:999px;padding:11px 22px;font-family:inherit;font-size:14.5px;cursor:pointer;border:1px solid var(--line,#DAD5C8)}"
+ ".sfa-btn.primary{background:var(--sun-bg,#E9A83C);border-color:var(--sun-bg,#E9A83C);color:#211F1A;font-weight:600}"
+ ".sfa-btn.ghost{background:none;color:var(--muted,#5D5A50)}"
+ ".sfa-preview{border:1px dashed var(--sun,#8A5E06);border-radius:12px;padding:14px 16px;margin-top:6px}"
+ ".sfa-preview .pt{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--sun,#8A5E06);margin-bottom:8px}"
+ ".sfa-preview .meta{font-size:13.5px;margin:2px 0}"
+ ".sfa-preview .meta b{display:inline-block;min-width:76px;color:var(--faint,#6B675C);font-weight:500}"
+ ".sfa-preview pre{white-space:pre-wrap;word-break:break-word;background:var(--bg2,#EFECE4);border:1px solid var(--line,#DAD5C8);border-radius:10px;padding:12px;font-size:12.5px;line-height:1.5;margin:10px 0 0;font-family:ui-monospace,Menlo,Consolas,monospace;max-height:40vh;overflow:auto}"
+ ".sfa-ok{font-size:14.5px;line-height:1.6}"
+ ".sfa-ok a{color:var(--sun,#8A5E06)}";

var styleEl = null;
function ensureStyles(){
  if (styleEl) return;
  styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);
}

/* ---------- Mail-Aufbau ---------- */
function baueMail(ctx, f){
  var betreff = "SunForge-Anfrage: " + (ctx.betreff || "Beratung");
  var L = [];
  L.push("Neue Anfrage über sunforge.ch");
  L.push("");
  L.push("— Kontakt —");
  L.push("Name: " + f.name);
  if (f.firma) L.push("Firma: " + f.firma);
  L.push("E-Mail: " + f.email);
  if (f.telefon) L.push("Telefon: " + f.telefon);
  if (f.ort) L.push("Projektort: " + f.ort);
  if (ctx.zeilen && ctx.zeilen.length){
    L.push("");
    L.push("— Projekt —");
    ctx.zeilen.forEach(function(z){ L.push(z[0] + ": " + z[1]); });
  }
  if (f.nachricht){
    L.push("");
    L.push("— Nachricht —");
    L.push(f.nachricht);
  }
  L.push("");
  L.push("—");
  L.push("Gesendet über sunforge.ch · Ansicht: " + MANDANT + (DEMO ? " · DEMO" : ""));
  var body = L.join("\n");
  return {
    an: EMPFAENGER,
    betreff: betreff,
    body: body,
    mailto: "mailto:" + EMPFAENGER
      + "?subject=" + encodeURIComponent(betreff)
      + "&body=" + encodeURIComponent(body)
  };
}

/* ---------- Overlay ---------- */
var backdrop = null;

function close(){
  if (backdrop){ backdrop.remove(); backdrop = null; }
  document.removeEventListener("keydown", aufEscape);
}
function aufEscape(e){ if (e.key === "Escape") close(); }

function open(ctx){
  ctx = ctx || {};
  ensureStyles();
  close();

  backdrop = document.createElement("div");
  backdrop.className = "sfa-backdrop";
  backdrop.innerHTML =
    '<div class="sfa-modal" role="dialog" aria-modal="true" aria-labelledby="sfa-titel">'
    + (DEMO ? '<span class="sfa-demo">Demo</span>' : '')
    + '<button class="sfa-x" aria-label="Schliessen">✕</button>'
    + '<h2 id="sfa-titel">' + esc(ctx.titel || 'Angebot anfragen') + '</h2>'
    + '<p class="sfa-sub">' + esc(ctx.einleitung || 'SunForge leitet Ihre Anfrage an den Hersteller bzw. passende Fachbetriebe weiter. Sie erhalten eine Kopie.') + '</p>'
    + ((ctx.zeilen && ctx.zeilen.length)
        ? '<div class="sfa-ctx">' + ctx.zeilen.map(function(z){
            return '<div><b>' + esc(z[0]) + '</b>' + esc(z[1]) + '</div>';
          }).join('') + '</div>' : '')
    + '<div class="sfa-form">'
    +   '<div class="sfa-row">'
    +     '<div><label for="sfa-name">Name *</label><input id="sfa-name" autocomplete="name"></div>'
    +     '<div><label for="sfa-firma">Firma / Büro</label><input id="sfa-firma" autocomplete="organization"></div>'
    +   '</div>'
    +   '<div class="sfa-row">'
    +     '<div><label for="sfa-email">E-Mail *</label><input id="sfa-email" type="email" autocomplete="email"></div>'
    +     '<div><label for="sfa-telefon">Telefon</label><input id="sfa-telefon" type="tel" autocomplete="tel"></div>'
    +   '</div>'
    +   '<label for="sfa-ort">Projektort (PLZ / Ort)</label><input id="sfa-ort">'
    +   '<label for="sfa-nachricht">Nachricht</label><textarea id="sfa-nachricht" rows="4" placeholder="Projektumfang, Zeitrahmen, Fragen …"></textarea>'
    +   '<div class="sfa-err" id="sfa-err" aria-live="polite"></div>'
    +   '<div class="sfa-actions">'
    +     '<button class="sfa-btn primary" id="sfa-senden">' + (DEMO ? 'Anfrage testen' : 'Anfrage senden') + '</button>'
    +     '<button class="sfa-btn ghost" id="sfa-abbrechen">Abbrechen</button>'
    +   '</div>'
    +   '<p class="sfa-consent">' + esc(ctx.zustimmung || 'Mit dem Absenden stimmen Sie zu, dass Ihre Angaben zur Vermittlung an passende Anbieter weitergegeben werden. Keine Planungs-, Statik- oder Preisaussage.') + '</p>'
    + '</div>'
    + '<div id="sfa-ergebnis"></div>'
    + '</div>';

  document.body.appendChild(backdrop);
  document.addEventListener("keydown", aufEscape);
  backdrop.addEventListener("click", function(e){ if (e.target === backdrop) close(); });
  backdrop.querySelector(".sfa-x").addEventListener("click", close);
  backdrop.querySelector("#sfa-abbrechen").addEventListener("click", close);
  backdrop.querySelector("#sfa-senden").addEventListener("click", function(){ senden(ctx); });
  backdrop.querySelector("#sfa-name").focus();
}

function senden(ctx){
  var $ = function(id){ return backdrop.querySelector(id); };
  var f = {
    name: $("#sfa-name").value.trim(),
    firma: $("#sfa-firma").value.trim(),
    email: $("#sfa-email").value.trim(),
    telefon: $("#sfa-telefon").value.trim(),
    ort: $("#sfa-ort").value.trim(),
    nachricht: $("#sfa-nachricht").value.trim()
  };
  var err = $("#sfa-err");
  if (!f.name){ err.textContent = "Bitte Namen angeben."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)){ err.textContent = "Bitte gültige E-Mail-Adresse angeben."; return; }
  err.textContent = "";

  var mail = baueMail(ctx, f);
  var form = backdrop.querySelector(".sfa-form");
  var out = $("#sfa-ergebnis");

  if (DEMO){
    form.style.display = "none";
    out.innerHTML =
      '<div class="sfa-preview">'
      + '<div class="pt">Demo-Modus — es wird nichts versendet</div>'
      + '<div class="meta"><b>An</b>' + esc(mail.an) + '</div>'
      + '<div class="meta"><b>Betreff</b>' + esc(mail.betreff) + '</div>'
      + '<pre>' + esc(mail.body) + '</pre>'
      + '</div>'
      + '<div class="sfa-actions">'
      + '<button class="sfa-btn ghost" id="sfa-zurueck">← Zurück zum Formular</button>'
      + '<button class="sfa-btn ghost" id="sfa-fertig">Schliessen</button>'
      + '</div>';
    out.querySelector("#sfa-zurueck").addEventListener("click", function(){
      out.innerHTML = ""; form.style.display = "";
    });
    out.querySelector("#sfa-fertig").addEventListener("click", close);
    return;
  }

  /* Normalmodus: Mail-Programm öffnen (unsichtbarer Anker, kein Seitenwechsel) */
  var a = document.createElement("a");
  a.href = mail.mailto;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();

  form.style.display = "none";
  out.innerHTML =
    '<div class="sfa-ok">Ihr E-Mail-Programm sollte sich mit der vorbereiteten Anfrage geöffnet haben — bitte dort absenden.<br><br>'
    + 'Falls sich nichts geöffnet hat: <a id="sfa-manuell" href="' + esc(mail.mailto) + '">Anfrage-Mail manuell öffnen</a> '
    + 'oder direkt an <a href="mailto:' + esc(mail.an) + '">' + esc(mail.an) + '</a> schreiben.</div>'
    + '<div class="sfa-actions"><button class="sfa-btn ghost" id="sfa-fertig">Schliessen</button></div>';
  out.querySelector("#sfa-fertig").addEventListener("click", close);
}

window.SF_ANFRAGE = { open: open, close: close, demo: DEMO };
})();
