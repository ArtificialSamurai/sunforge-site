/* =====================================================================
   SHOWROOM-DATEN: DEMO
   Alle Objekte, Firmen und Zahlen sind ERFUNDEN. Orte dienen nur dazu,
   dass die Karte lebt. Ein echter Showroom bekommt eine eigene Datei mit
   gleichem Aufbau (Objekte erst nach Freigabe durch die Beteiligten).

   foto:  null = Illustration, sonst Bildpfad (nur mit Bildrechten)
   Ausserhalb der Demo erscheint ein Objekt nur mit freigegeben:true,
   Foto und vollständigen Angaben (siehe vollstaendig() in kiosk.html).
   standort: "genau" = exakte Stecknadel, Adresse und QR-Code.
             Fehlt die Angabe, gilt der Standort als ungefähr.
   kette: Rolle -> Firma. Fehlende Rollen einfach weglassen.
   ===================================================================== */
window.SF_SHOWROOM = {
  name: "Ihr Showroom",
  demo: true,                    // zeigt den Hinweis "erfundene Objekte"
  ruhe_sekunden: 90,             // danach Rückfrage, dann Startbild
  /* Segmente = Filter. Entweder Feld + Werte oder eine Mindestleistung.
     Ein Objekt darf in mehreren Segmenten vorkommen. */
  segmente: [
    { name:"BIPV", feld:"anwendung", werte:["Fassade","Indach","Balkon","Vordach"] },
    { name:"EFH und MFH", feld:"gebaeude", werte:["EFH","MFH"] },
    { name:"Grossanlagen", ab_kwp:1000 },
    { name:"Spezial", feld:"anwendung", werte:["Alpin","Freifläche"] }
  ],
  rollen: [
    ["architektur", "Architektur"], ["fachplanung", "Fachplanung"],
    ["hersteller", "Module"], ["ausfuehrung", "Ausführung"]
  ],
  objekte: [
    { id:"schulhaus-lindenmatt", standort:"genau", adresse:"Beispielstrasse 11", name:"Schulhaus Lindenmatt", ort:"Basel", lat:47.557, lon:7.588, jahr:2025, gebaeude:"Schule", anwendung:"Fassade", farbe:"#A4573A", farbname:"Terrakotta", flaeche_m2:640, leistung_kwp:83, foto:null,
      text:"Die Module übernehmen die Aufgabe der Fassadenplatten und nehmen den Ton der Backsteinbauten im Quartier auf.",
      kette:{architektur:"Atelier Muster",fachplanung:"Planwerk Beispiel",hersteller:"Hersteller A",ausfuehrung:"Ihr Betrieb"} },
    { id:"wohnhaus-rebhalde", name:"Wohnhaus Rebhalde", ort:"Liestal", lat:47.484, lon:7.735, jahr:2024, gebaeude:"EFH", anwendung:"Indach", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:118, leistung_kwp:22, foto:null,
      text:"Die Module bilden die Dachhaut, vom First bis zur Traufe ohne sichtbaren Rahmen.",
      kette:{architektur:"Büro Vorlage",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"siedlung-am-bach", standort:"genau", adresse:"Beispielstrasse 10", name:"Siedlung am Bach", ort:"Olten", lat:47.350, lon:7.905, jahr:2025, gebaeude:"MFH", anwendung:"Balkon", farbe:"#4D6A86", farbname:"Graublau", flaeche_m2:290, leistung_kwp:38, foto:null,
      text:"Brüstungen aus Modulglas geben den Balkonen Sichtschutz und der Siedlung ihr Gesicht.",
      kette:{architektur:"Atelier Muster",fachplanung:"Ingenieure Demo",hersteller:"Hersteller C",ausfuehrung:"Ihr Betrieb"} },
    { id:"werkhof-nord", standort:"genau", adresse:"Beispielstrasse 1", name:"Werkhof Nord", ort:"Aarau", lat:47.392, lon:8.045, jahr:2023, gebaeude:"Gewerbe", anwendung:"Fassade", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:910, leistung_kwp:164, foto:null,
      text:"Grossformatige Module auf drei Gebäudeseiten liefern auch morgens und abends Strom.",
      kette:{architektur:"Büro Vorlage",fachplanung:"Planwerk Beispiel",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"bushof-zentrum", standort:"genau", adresse:"Beispielstrasse 2", name:"Bushof Zentrum", ort:"Solothurn", lat:47.208, lon:7.537, jahr:2024, gebaeude:"Öffentlich", anwendung:"Vordach", farbe:"#5E7C6B", farbname:"Lichtdurchlässig", flaeche_m2:420, leistung_kwp:55, foto:null,
      text:"Unter dem Dach aus lichtdurchlässigen Modulen bleibt es trocken und trotzdem hell.",
      kette:{architektur:"Studio Exempel",fachplanung:"Ingenieure Demo",hersteller:"Hersteller C",ausfuehrung:"Ihr Betrieb"} },
    { id:"hofgut-weidli", standort:"genau", adresse:"Beispielstrasse 6", name:"Hofgut Weidli", ort:"Delémont", lat:47.365, lon:7.344, jahr:2023, gebaeude:"Gewerbe", anwendung:"Indach", farbe:"#8A4A34", farbname:"Ziegelrot", flaeche_m2:530, leistung_kwp:69, foto:null,
      text:"Rote Module fügen sich in die Dachlandschaft des Dorfkerns ein.",
      kette:{architektur:"Studio Exempel",hersteller:"Hersteller A",ausfuehrung:"Ihr Betrieb"} },
    { id:"bibliothek-seefeld", standort:"genau", adresse:"Beispielstrasse 9", name:"Bibliothek Seefeld", ort:"Luzern", lat:47.050, lon:8.309, jahr:2025, gebaeude:"Öffentlich", anwendung:"Fassade", farbe:"#6C7F4E", farbname:"Moosgrün", flaeche_m2:380, leistung_kwp:46, foto:null,
      text:"Schmale, senkrecht gesetzte Module gliedern die Fassade im Takt der Bücherregale dahinter.",
      kette:{architektur:"Atelier Muster",fachplanung:"Planwerk Beispiel",hersteller:"Hersteller A",ausfuehrung:"Ihr Betrieb"} },
    { id:"turmhaus-gleis-9", standort:"genau", adresse:"Beispielstrasse 5", name:"Turmhaus Gleis 9", ort:"Zürich", lat:47.386, lon:8.517, jahr:2025, gebaeude:"MFH", anwendung:"Fassade", farbe:"#4D6A86", farbname:"Graublau", flaeche_m2:1450, leistung_kwp:196, foto:null,
      text:"Zwölf Geschosse, eine durchgehende Haut: Fenster und Module teilen sich dasselbe Raster.",
      kette:{architektur:"Studio Exempel",fachplanung:"Ingenieure Demo",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"kindergarten-holderweg", standort:"genau", adresse:"Beispielstrasse 7", name:"Kindergarten Holderweg", ort:"Bern", lat:46.952, lon:7.438, jahr:2024, gebaeude:"Schule", anwendung:"Indach", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:210, leistung_kwp:40, foto:null,
      text:"Der kleine Holzbau trägt ein vollständig solares Dach.",
      kette:{architektur:"Büro Vorlage",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"markthalle-ost", standort:"genau", adresse:"Beispielstrasse 3", name:"Markthalle Ost", ort:"Winterthur", lat:47.500, lon:8.730, jahr:2023, gebaeude:"Öffentlich", anwendung:"Vordach", farbe:"#C08A2E", farbname:"Goldton", flaeche_m2:310, leistung_kwp:37, foto:null,
      text:"Das goldfarbene Vordach markiert den Eingang und beschattet die Stände.",
      kette:{architektur:"Atelier Muster",fachplanung:"Planwerk Beispiel",hersteller:"Hersteller C",ausfuehrung:"Ihr Betrieb"} },
    { id:"solarfeld-grat", name:"Solarfeld Grat", ort:"Andermatt", lat:46.64, lon:8.61, jahr:2025, gebaeude:"Freiland", anwendung:"Alpin", farbe:"#24364A", farbname:"Dunkelblau", flaeche_m2:11200, leistung_kwp:2400, foto:null,
      text:"Steil gestellte, beidseitig aktive Module nutzen im Winter auch das Licht, das der Schnee zurückwirft.",
      kette:{fachplanung:"Ingenieure Demo",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"solarpark-kiesgrube", standort:"genau", adresse:"Beispielstrasse 12", name:"Solarpark Kiesgrube", ort:"Wil SG", lat:47.465, lon:9.05, jahr:2024, gebaeude:"Freiland", anwendung:"Freifläche", farbe:"#24364A", farbname:"Dunkelblau", flaeche_m2:23500, leistung_kwp:5100, foto:null,
      text:"Auf der ausgebeuteten Grube wächst zwischen den Modulreihen wieder Magerwiese.",
      kette:{fachplanung:"Planwerk Beispiel",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"logistikhalle-sued", standort:"genau", adresse:"Beispielstrasse 8", name:"Logistikhalle Süd", ort:"Härkingen", lat:47.305, lon:7.82, jahr:2023, gebaeude:"Gewerbe", anwendung:"Flachdach", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:15100, leistung_kwp:3200, foto:null,
      text:"Ost-West gestellte Module auf dem ganzen Hallendach, montiert im laufenden Betrieb.",
      kette:{fachplanung:"Ingenieure Demo",hersteller:"Hersteller B",ausfuehrung:"Ihr Betrieb"} },
    { id:"produktion-west", standort:"genau", adresse:"Beispielstrasse 4", name:"Produktion West", ort:"Freiburg", lat:46.8, lon:7.13, jahr:2025, gebaeude:"Gewerbe", anwendung:"Flachdach", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:6600, leistung_kwp:1400, foto:null,
      text:"Der Strom geht direkt in die Produktion darunter.",
      kette:{fachplanung:"Planwerk Beispiel",hersteller:"Hersteller C",ausfuehrung:"Ihr Betrieb"} },
    { id:"einfamilienhaus-sonnrain", name:"Einfamilienhaus Sonnrain", ort:"Sursee", lat:47.172, lon:8.11, jahr:2025, gebaeude:"EFH", anwendung:"Aufdach", farbe:"#2B3036", farbname:"Anthrazit", flaeche_m2:68, leistung_kwp:14, foto:null,
      text:"Aufgesetzte Anlage auf bestehendem Ziegeldach, mit Speicher im Keller.",
      kette:{fachplanung:"Planwerk Beispiel",hersteller:"Hersteller C",ausfuehrung:"Ihr Betrieb"} }
  ],
  /* PRIVATE HÄUSER: erscheinen nur als Zahl pro Ortschaft, ohne Name und Bild.
     lat/lon = ORTSZENTRUM. Nie Adresse, Name oder genaue Koordinaten eintragen,
     diese Datei ist im Internet lesbar. */
  privat: [
    { ort:"Liestal", lat:47.484, lon:7.735, haeuser:[["EFH","Aufdach",11],["EFH","Indach",16],["MFH","Aufdach",34]] },
    { ort:"Aesch BL", lat:47.471, lon:7.597, haeuser:[["EFH","Aufdach",9],["EFH","Aufdach",13]] },
    { ort:"Rheinfelden", lat:47.554, lon:7.794, haeuser:[["EFH","Indach",18],["MFH","Aufdach",41],["EFH","Aufdach",10],["EFH","Aufdach",12]] },
    { ort:"Laufen", lat:47.421, lon:7.499, haeuser:[["EFH","Aufdach",14]] },
    { ort:"Sursee", lat:47.172, lon:8.110, haeuser:[["MFH","Indach",38],["EFH","Aufdach",12]] },
    { ort:"Langenthal", lat:47.215, lon:7.790, haeuser:[["EFH","Aufdach",15],["EFH","Aufdach",9]] }
  ]
};
