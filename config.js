// SunForge Mandanten-Konfiguration.
// Die offene Plattform zeigt alles; ein White-Label-Mandant bekommt eine
// eigene Kopie dieser Datei (anderes Branding-Ziel, Filter, ausgeblendete Teile).
window.SF_CONFIG = {
  mandant: "sunforge",
  zeige: {
    hersteller: true,       // Showroom/Hersteller-Verzeichnis
    installateure: true,    // Installateur-Verzeichnis
    karte: true             // Referenz-Karte
  },
  gate: {
    aktiv: true, // Beta-Vorhang: Seite erst nach Passworteingabe sichtbar
    sha256: "703faa6cb516fbcad810ee7241fa8501bd695c689378529d0a028c813d204661"
  },
  anfrage: {
    email: "anfrage@sunforge.ch", // Lead-Posteingang (Platzhalter — anpassen, sobald Mail eingerichtet)
    demo: false                   // true = Demo-Modus erzwingen; ?demo=1 in der URL geht immer
  },
  filter: {
    hersteller: null,       // z.B. ["megasol"] => nur diese Paletten (White-Label)
    referenz_hersteller: null, // z.B. ["megasol"] => nur deren Referenzen
    referenz_ausfuehrung: null // z.B. ["<installateur-slug>"] => nur eigene Referenzen
  }
};
