/* =====================================================================
   SUNFORGE GATE — Passwort-Vorhang für die Beta-Phase.

   Sichtschutz, keine harte Sicherheit: die Seite liegt in einem
   öffentlichen Repo. Hält zufällige Besucher und Suchmaschinen fern,
   bis offiziell lanciert wird.

   Konfiguration in config.js:
     gate: { aktiv: true, sha256: "<hex>" }
   Freischaltung gilt pro Browser-Tab (sessionStorage).
   Neues Passwort setzen: SHA-256-Hash des Passworts in config.js
   eintragen (oder Claude sagen — er rechnet und pusht).
   ===================================================================== */
(function(){
"use strict";
var G = (window.SF_CONFIG && window.SF_CONFIG.gate) || {};
if (G.aktiv !== true || !G.sha256) return;
try { if (sessionStorage.getItem("sf-gate") === G.sha256) return; } catch(e){}

/* Inhalt verstecken, bevor er gerendert wird */
var hide = document.createElement("style");
hide.id = "sf-gate-hide";
hide.textContent = "body>:not(#sf-gate){display:none!important}";
document.head.appendChild(hide);

function sha256hex(s){
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function(buf){
    return Array.prototype.map.call(new Uint8Array(buf), function(b){
      return b.toString(16).padStart(2, "0");
    }).join("");
  });
}

function zeige(){
  var css = document.createElement("style");
  css.textContent = ""
    + "#sf-gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;"
    + "background:var(--bg,#F7F5F0);color:var(--ink,#211F1A);font-family:'Archivo',system-ui,sans-serif;padding:24px}"
    + "#sf-gate .box{max-width:360px;width:100%;text-align:center}"
    + "#sf-gate .wm{font-weight:600;letter-spacing:.14em;font-size:14px;margin-bottom:10px}"
    + "#sf-gate .wm b{color:var(--sun,#8A5E06)}"
    + "#sf-gate h1{font-family:'Fraunces',Georgia,serif;font-weight:300;font-size:26px;margin:0 0 6px}"
    + "#sf-gate p{color:var(--muted,#5D5A50);font-size:14px;margin:0 0 18px}"
    + "#sf-gate input{width:100%;box-sizing:border-box;background:var(--bg2,#EFECE4);color:var(--ink,#211F1A);"
    + "border:1px solid var(--line,#DAD5C8);border-radius:999px;padding:12px 18px;font-family:inherit;font-size:15px;text-align:center}"
    + "#sf-gate input:focus{outline:2px solid var(--sun-bg,#E9A83C)}"
    + "#sf-gate button{margin-top:12px;width:100%;border-radius:999px;padding:12px 18px;border:1px solid var(--sun-bg,#E9A83C);"
    + "background:var(--sun-bg,#E9A83C);color:#211F1A;font-weight:600;font-family:inherit;font-size:15px;cursor:pointer}"
    + "#sf-gate .err{color:#A33B2E;font-size:13px;min-height:1.2em;margin-top:10px}";
  document.head.appendChild(css);

  var el = document.createElement("div");
  el.id = "sf-gate";
  el.innerHTML = '<div class="box">'
    + '<div class="wm">SUN<b>FORGE</b></div>'
    + '<h1>Noch hinter dem Vorhang.</h1>'
    + '<p>Diese Seite ist noch nicht offiziell lanciert. Zugang mit Passwort.</p>'
    + '<input type="password" id="sf-gate-pw" autocomplete="off" aria-label="Passwort">'
    + '<button id="sf-gate-go">Öffnen</button>'
    + '<div class="err" id="sf-gate-err" aria-live="polite"></div>'
    + '</div>';
  document.body.appendChild(el);

  var pw = el.querySelector("#sf-gate-pw"), err = el.querySelector("#sf-gate-err");
  function pruefe(){
    if (!window.crypto || !crypto.subtle){ err.textContent = "Dieser Browser unterstützt die Freischaltung nicht."; return; }
    sha256hex(pw.value).then(function(h){
      if (h === G.sha256){
        try { sessionStorage.setItem("sf-gate", G.sha256); } catch(e){}
        el.remove(); hide.remove();
      } else {
        err.textContent = "Passwort stimmt nicht.";
        pw.select();
      }
    });
  }
  el.querySelector("#sf-gate-go").addEventListener("click", pruefe);
  pw.addEventListener("keydown", function(e){ if (e.key === "Enter") pruefe(); });
  pw.focus();
}

if (document.body) zeige();
else document.addEventListener("DOMContentLoaded", zeige);
})();
