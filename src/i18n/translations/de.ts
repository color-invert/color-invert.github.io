import type { TranslationDict } from '../types';

export const de: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Lokales Browser-Studio für Bild-, Filmnegativ- und Farbinvertierung.',
  nav: {
    imageInvert: 'Bild invertieren',
    batchInvert: 'Stapel',
    filmNegative: 'Filmnegativ',
    colorCode: 'Farbcodes',
    contrast: 'Kontrast',
    cvd: 'Farbenblindheit',
    guides: 'Guides',
    privacy: 'Datenschutz',
    themeToggle: 'Dunkelkammer-Modus umschalten',
    languageLabel: 'Sprache',
    menu: 'Menü',
  },
  footer: {
    toolsHeading: 'Werkzeuge',
    formatsHeading: 'Formate & Anwendungen',
    resourcesHeading: 'Ressourcen',
    privacyNote: '100 % lokale Canvas-Verarbeitung. Ihre Dateien verlassen niemals Ihr Gerät.',
    copyright: 'Color Invert. Kostenlose Online-Farbwerkzeuge.',
  },
  ui: {
    uploadTitle: 'Bild ablegen, auswählen oder einfügen (Strg+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — lokale Verarbeitung',
    samplesLabel: 'Beispiel testen:',
    samplePhoto: 'Landschaft',
    sampleUi: 'UI Dark Mode',
    sampleFilm: '35mm-Film',
    sampleDiagram: 'Zeichnung',
    viewSplit: 'Geteilt',
    viewSide: 'Nebeneinander',
    viewAfter: 'Invertiert',
    viewBefore: 'Original',
    beforeLabel: 'Original',
    afterLabel: 'Invertiert',
    modeLabel: 'Invertierungsmodus',
    modeRgb: 'Voll-RGB',
    modeHue: 'Farbton erhalten',
    modeGrayscale: 'Graustufen',
    modeFilmC41: 'C-41 Film',
    modeFilmBw: 'S/W-Film',
    strengthLabel: 'Stärke',
    brightnessLabel: 'Helligkeit',
    contrastLabel: 'Kontrast',
    saturationLabel: 'Sättigung',
    temperatureLabel: 'Temperatur',
    tintLabel: 'Farbton (Tint)',
    channelsLabel: 'Kanäle & Optionen',
    preserveAlpha: 'Transparenz erhalten',
    autoContrast: 'Autokontrast',
    exportFormat: 'Exportformat',
    qualityLabel: 'Qualität',
    downloadBtn: 'Invertiertes Bild herunterladen',
    copyImageBtn: 'Bild kopieren',
    copiedLabel: 'Kopiert',
    resetBtn: 'Zurücksetzen',
    pixelPrompt: 'Maus über das Bild bewegen, um Original- und invertierte Pixel zu prüfen',
    batchAddBtn: 'Bilder hinzufügen (bis zu 50)',
    batchEmpty: 'Bis zu 50 Bilder hier ablegen oder auswählen. Alle Dateien werden lokal invertiert.',
    batchLimitNote: 'Unterstützt PNG, JPG, WebP, AVIF, GIF und BMP ohne Server-Upload.',
    batchDownloadZip: 'Alle als ZIP laden',
    batchClear: 'Liste leeren',
    batchTogglePreview: 'Original / Invertiert',
    colorInputLabel: 'HEX-, RGB-, HSL- oder OKLCH-Farbe eingeben',
    colorRandomBtn: 'Zufallsfarbe',
    colorOriginal: 'Ausgangsfarbe',
    colorRgbInverse: 'Mathematisches RGB-Invers',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'OKLCH-Helligkeitsinvers',
    colorOklchSub: 'Kehrt L → 1 − L um, Farbton bleibt erhalten',
    colorHueComplement: '180°-Komplementärfarbe',
    colorHueSub: 'Gegenüberliegender Farbton im Farbkreis',
    copyBtn: 'Kopieren',
    bulkTitle: 'HEX- & CSS-Paletten-Inverter',
    bulkHint: 'HEX-Codes oder CSS-Variablen (eine pro Zeile) einfügen, um die ganze Palette zu invertieren.',
    bulkBtn: 'Palette invertieren',
    fgLabel: 'Vordergrund (Text)',
    bgLabel: 'Hintergrund',
    swapBtn: 'Tauschen',
    invertPairBtn: 'Paar invertieren',
    autoFixAA: 'Auf AA korrigieren (4.5:1)',
    autoFixAAA: 'Auf AAA korrigieren (7:1)',
    contrastRatioLabel: 'WCAG 2.1 Kontrastverhältnis',
    passLabel: 'Bestanden',
    failLabel: 'Fehlgeschlagen',
    aaNormal: 'AA Normaler Text (4.5:1)',
    aaLarge: 'AA Großer Text & UI (3:1)',
    aaaNormal: 'AAA Normaler Text (7:1)',
    aaaLarge: 'AAA Großer Text (4.5:1)',
    specimenHeading: 'Klarer optischer Kontrast in hellen und dunklen Themes',
    specimenBody: 'Prüfen Sie Fließtext, Beschriftungen und Schaltflächen gegen WCAG 2.1 Luminanzgrenzen vor dem Release.',
    specimenButton: 'Hauptaktion',
    cvdProfileLabel: 'Sehprofil',
    cvdMatrixTitle: 'Alle 8 Sehprofile vergleichen',
    cvdDownloadBtn: 'Simuliertes PNG laden',
    relatedToolsTitle: 'Weitere lokale Farbwerkzeuge',
    homeCrumb: 'Start',
  },
  pages: {
    home: {
      metaTitle: 'Bildfarben online invertieren — Kostenlos & 100 % Lokal',
      metaDescription: 'Invertieren Sie Farben von PNG-, JPG- und WebP-Bildern, wandeln Sie Filmnegative um oder erstellen Sie Dark-Mode-Screenshots direkt im Browser ohne Upload.',
      h1: 'Bildfarben online invertieren',
      subtitle: 'Invertieren Sie Fotos, Screenshots, transparente PNGs und Filmnegative direkt im Browser per HTML5 Canvas. Ohne Upload, ohne Wasserzeichen.',
      howToTitle: 'Bildfarben in drei Schritten invertieren',
      steps: [
        {
          title: 'Bild laden oder einfügen',
          desc: 'Ziehen Sie PNG, JPG, WebP, AVIF, GIF, BMP oder SVG auf die Fläche, fügen Sie per Strg+V ein oder wählen Sie ein Testbild.',
        },
        {
          title: 'Invertierungsmodus wählen',
          desc: 'Wählen Sie Voll-RGB (255 − C), Farbton erhalten für Dark-Mode-Screenshots, Graustufen oder C-41 Filmnegativ.',
        },
        {
          title: 'Vergleichen und verlustfrei speichern',
          desc: 'Ziehen Sie den Vergleichsregler, bewahren Sie PNG-Transparenz und exportieren Sie als PNG, JPG oder WebP.',
        },
      ],
      featuresTitle: 'Präzise Farbmathematik bei voller Privatsphäre',
      features: [
        {
          title: 'Kein Server-Upload',
          desc: 'Jedes Pixel wird lokal per Canvas ImageData berechnet. Vertrauliche Scans und Entwürfe bleiben auf Ihrem Gerät.',
        },
        {
          title: 'Farbtontreue Dark-Mode-Invertierung',
          desc: 'Anders als klassisches RGB-Invertieren dreht der Modus Farbton erhalten nur die Helligkeit um und bewahrt Markenfarben.',
        },
        {
          title: 'Einzelne R-, G-, B-Kanäle & Alpha',
          desc: 'Schalten Sie Kanäle einzeln, regeln Sie die Stärke von 0 % bis 100 % und behalten Sie transparente PNG-Hintergründe.',
        },
      ],
      faqTitle: 'Häufige Fragen',
      faqs: [
        {
          q: 'Wie funktioniert die Farbinvertierung im Browser?',
          a: 'Im Voll-RGB-Modus wird jeder Farbkanal von 255 subtrahiert (R′ = 255 − R, G′ = 255 − G, B′ = 255 − B). Im Modus Farbton erhalten wird nur die Helligkeit gespiegelt.',
        },
        {
          q: 'Werden meine Bilder auf einen Server hochgeladen?',
          a: 'Nein. Alle Berechnungen laufen zu 100 % lokal per JavaScript und HTML5 Canvas in Ihrem Browser.',
        },
        {
          q: 'Bleibt ein transparenter PNG-Hintergrund erhalten?',
          a: 'Ja. Transparenz erhalten ist standardmäßig aktiv, sodass der Alphakanal beim PNG- oder WebP-Export intakt bleibt.',
        },
        {
          q: 'Welcher Modus eignet sich für Dokumente und Screenshots im Dark Mode?',
          a: 'Nutzen Sie Farbton erhalten für farbige UI-Screenshots oder Graustufen für Schwarz-Weiß-Dokumente, Noten und Baupläne.',
        },
      ],
    },
    batch: {
      metaTitle: 'Stapel-Farbinverter — Bis zu 50 Bilder als ZIP',
      metaDescription: 'Invertieren Sie bis zu 50 PNG-, JPG- oder WebP-Bilder gleichzeitig im Browser und laden Sie alles als ein ZIP-Archiv herunter.',
      h1: 'Stapel-Bildinverter',
      subtitle: 'Invertieren Sie bis zu 50 Fotos, Icons oder Scans gleichzeitig lokal im Browser und laden Sie alles als eine ZIP-Datei.',
      howToTitle: 'So funktioniert die Stapelverarbeitung',
      steps: [
        {
          title: 'Bis zu 50 Dateien auswählen',
          desc: 'Legen Sie mehrere PNG-, JPG-, WebP-, AVIF- oder BMP-Bilder gleichzeitig ab.',
        },
        {
          title: 'Globale Einstellungen festlegen',
          desc: 'Wählen Sie Modus, Stärke, Zielformat und Qualität für den gesamten Stapel.',
        },
        {
          title: 'Einzeln oder als ZIP speichern',
          desc: 'Prüfen Sie Vorher/Nachher pro Datei oder packen Sie alle Ergebnisse direkt lokal in ein ZIP-Archiv.',
        },
      ],
      featuresTitle: 'Schnelle lokale Stapelverarbeitung',
      features: [
        {
          title: 'Keine Upload-Wartezeiten',
          desc: 'Alle Dateien werden direkt mit voller CPU-Leistung lokal verarbeitet.',
        },
        {
          title: 'Integrierter ZIP-Export',
          desc: 'Erstellt ein sauberes ZIP-Archiv direkt im Arbeitsspeicher ohne Server.',
        },
        {
          title: 'Einheitliche Ergebnisse',
          desc: 'Ideal für Icon-Sets, Vorlesungsfolien oder ganze Filmrollen.',
        },
      ],
      faqTitle: 'FAQ Stapelverarbeitung',
      faqs: [
        {
          q: 'Wie viele Bilder kann ich gleichzeitig invertieren?',
          a: 'Bis zu 50 Bilder pro Durchgang direkt im Browser.',
        },
        {
          q: 'Benötigt der ZIP-Download eine Serververbindung?',
          a: 'Nein, das ZIP-Archiv wird vollständig lokal im Browser erzeugt.',
        },
      ],
    },
    film: {
      metaTitle: 'Filmnegativ-Konverter — C-41 Orangemaske entfernen',
      metaDescription: 'Wandeln Sie gescannte 35mm- und Mittelformat-Negative im Browser in natürliche Positive um – mit automatischer C-41 Orangemasken-Korrektur.',
      h1: 'Filmnegativ-Konverter',
      subtitle: 'Verwandeln Sie 35mm- und Mittelformat-Scans mit automatischer C-41 Orangemasken-Neutralisierung in ausgewogene Positive.',
      howToTitle: 'Filmnegative digital umwandeln',
      steps: [
        {
          title: 'Scan oder Durchlichtfoto laden',
          desc: 'Laden Sie Ihren Negativscan hoch oder testen Sie das eingebaute 35mm-C-41-Negativ.',
        },
        {
          title: 'C-41 Orangemaske entfernen',
          desc: 'Die getrennte RGB-Histogramm-Normalisierung neutralisiert den Cyan-Farbstich automatisch.',
        },
        {
          title: 'Farbbalance feinjustieren',
          desc: 'Passen Sie Temperatur, Tint, Helligkeit und Kontrast an und exportieren Sie als PNG oder JPG.',
        },
      ],
      featuresTitle: 'Dunkelkammer-Präzision im Browser',
      features: [
        {
          title: 'Kanalweise Histogramm-Korrektur',
          desc: 'Kalibriert Schwarz- und Weißpunkt für Rot, Grün und Blau unabhängig voneinander.',
        },
        {
          title: 'C-41 Farb- und S/W-Presets',
          desc: 'Eigene Profile für Farbnegativ- und Schwarz-Weiß-Emulsionen.',
        },
        {
          title: 'Feine Temperatur- & Tint-Regler',
          desc: 'Korrigiert Farbstiche von LED-Leuchttischen oder Smartphones.',
        },
      ],
      faqTitle: 'FAQ Filmnegative',
      faqs: [
        {
          q: 'Warum wirken Farbnegative nach normaler Invertierung stark blau?',
          a: 'C-41 Farbfilme besitzen eine orangefarbene Trägermaske. Ohne getrennte Kanalnormalisierung entsteht beim Invertieren ein starker Cyanstich.',
        },
        {
          q: 'Sollte der Filmrand vorher beschnitten werden?',
          a: 'Ja, ein enger Beschnitt verbessert die Histogramm-Grenzen, obwohl kleine Perforationsränder bereits ignoriert werden.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Farbcode-Inverter — HEX, RGB, HSL & OKLCH invertieren',
      metaDescription: 'Invertieren Sie HEX-, RGB-, HSL- und OKLCH-Farbcodes sofort: RGB-Invers (255 - C), OKLCH-Helligkeitsinvers für Dark Mode und 180°-Komplementärfarbe.',
      h1: 'Farbcode-Inverter',
      subtitle: 'Geben Sie beliebige HEX-, RGB-, HSL- oder OKLCH-Werte ein für RGB-Invers, OKLCH-Dark-Mode-Invers und 180°-Komplementärfarbe.',
      howToTitle: 'Drei Wege, einen Farbcode zu invertieren',
      steps: [
        {
          title: 'Farbe eingeben oder wählen',
          desc: 'Tippen Sie HEX, RGB, HSL oder OKLCH ein oder nutzen Sie den Farbwähler.',
        },
        {
          title: 'Drei Modelle direkt vergleichen',
          desc: 'Sehen Sie RGB-Invers, OKLCH-Helligkeitsumkehr und 180°-Komplementärfarbe nebeneinander.',
        },
        {
          title: 'Werte kopieren oder ganze CSS-Paletten invertieren',
          desc: 'Kopieren Sie einzelne Tokens oder wandeln Sie komplette CSS-Variablenlisten um.',
        },
      ],
      featuresTitle: 'Das richtige Modell für jeden Zweck',
      features: [
        {
          title: 'RGB-Invers (255 − C)',
          desc: 'Klassische kanalweise Subtraktion für fotografische Gegenfarben.',
        },
        {
          title: 'OKLCH-Helligkeitsinvers (1 − L)',
          desc: 'Kehrt nur die wahrgenommene Helligkeit um und bewahrt den Farbton für Dark Modes.',
        },
        {
          title: '180°-Komplementärton',
          desc: 'Dreht den Farbton um 180° bei gleicher Helligkeit und Sättigung.',
        },
      ],
      faqTitle: 'FAQ Farbcode-Inverter',
      faqs: [
        {
          q: 'Worin liegt der Unterschied zwischen RGB- und OKLCH-Invers?',
          a: 'RGB-Invers kehrt Helligkeit und Farbton um, während OKLCH nur die Helligkeit spiegelt und Ihren Markenfarbton bewahrt.',
        },
        {
          q: 'Kann ich mehrere HEX-Codes oder CSS-Variablen gleichzeitig invertieren?',
          a: 'Ja, fügen Sie einfach Ihre Liste in den Paletten-Inverter unten ein.',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAG Kontrastprüfer & Auto-Korrektur — AA / AAA Check',
      metaDescription: 'Prüfen Sie WCAG 2.1 AA- und AAA-Kontrastverhältnisse live und korrigieren Sie Textfarben automatisch im OKLCH-Raum auf 4.5:1 oder 7:1.',
      h1: 'WCAG Kontrastprüfer',
      subtitle: 'Messen Sie Kontrastverhältnisse nach WCAG 2.1 (AA/AAA) und passen Sie Farben per Klick im OKLCH-Raum farbtontreu an.',
      howToTitle: 'Kontrast prüfen und verbessern',
      steps: [
        {
          title: 'Text- und Hintergrundfarbe festlegen',
          desc: 'Geben Sie beide Farben ein oder tauschen bzw. invertieren Sie das Paar für Dark-Mode-Tests.',
        },
        {
          title: 'AA- und AAA-Grenzwerte prüfen',
          desc: 'Prüfen Sie sofort Normaltext (4.5:1 / 7:1) sowie großen Text und UI-Elemente (3:1 / 4.5:1).',
        },
        {
          title: 'Automatisch in OKLCH korrigieren',
          desc: 'Findet per Klick die nächstgelegene barrierefreie Helligkeit bei gleichem Farbton.',
        },
      ],
      featuresTitle: 'Präzise Barrierefreiheit',
      features: [
        {
          title: 'Offizielle WCAG 2.1 Luminanzformel',
          desc: 'Exakte sRGB-Linearisierung gemäß IEC 61966-2-1.',
        },
        {
          title: 'Farbtontreue Auto-Korrektur',
          desc: 'Binäre Suche in OKLCH statt hartem Sprung auf Schwarz oder Weiß.',
        },
        {
          title: 'Live-Typografie-Vorschau',
          desc: 'Prüfen Sie Überschriften, Fließtext und Buttons direkt im gewählten Paar.',
        },
      ],
      faqTitle: 'FAQ WCAG Kontrast',
      faqs: [
        {
          q: 'Welches Kontrastverhältnis verlangt WCAG AA?',
          a: 'Mindestens 4.5:1 für normalen Text und 3:1 für großen Text sowie Bedienelemente.',
        },
        {
          q: 'Behält ein invertiertes Farbpaar denselben Kontrast?',
          a: 'Wegen der nichtlinearen sRGB-Gamma-Kurve kann der Kontrast leicht abweichen – prüfen Sie invertierte Paare stets gegen.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Farbenblindheit-Simulator — 8 Sehprofile testen',
      metaDescription: 'Simulieren Sie 8 Arten von Farbsehschwäche direkt im Browser auf Ihren Bildern, Diagrammen und UI-Screenshots.',
      h1: 'Farbenblindheit-Simulator',
      subtitle: 'Prüfen Sie Fotos, Diagramme und Benutzeroberflächen in 8 wissenschaftlich kalibrierten Farbsehprofilen mit linearen Machado-Matrizen.',
      howToTitle: 'Designs auf Farbsehschwäche prüfen',
      steps: [
        {
          title: 'Screenshot oder Diagramm laden',
          desc: 'Legen Sie ein Bild ab oder testen Sie das integrierte Diagnose-Chart.',
        },
        {
          title: 'Alle 8 Sehprofile vergleichen',
          desc: 'Vergleichen Sie Protanopie, Deuteranopie, Tritanopie, Anomalien und Achromatopsie.',
        },
        {
          title: 'Simuliertes PNG exportieren',
          desc: 'Laden Sie die Simulation für Design-Reviews und Accessibility-Audits herunter.',
        },
      ],
      featuresTitle: 'Wissenschaftliche Simulation in linearem RGB',
      features: [
        {
          title: 'Machado-Matrizen (2009)',
          desc: 'Linearisierte sRGB-Transformation für präzise Zapfen-Simulation.',
        },
        {
          title: '8-fach-Übersicht',
          desc: 'Erkennen Sie Rot-Grün-Konflikte in Statusfarben und Diagrammen auf einen Blick.',
        },
        {
          title: '100 % lokal und privat',
          desc: 'Testen Sie interne Entwürfe ohne Upload.',
        },
      ],
      faqTitle: 'FAQ Farbenblindheit-Simulator',
      faqs: [
        {
          q: 'Welche Farbsehschwäche tritt am häufigsten auf?',
          a: 'Rot-Grün-Schwächen (Deuteranomalie und Deuteranopie) betreffen rund 1 von 12 Männern und 1 von 200 Frauen.',
        },
        {
          q: 'Wie mache ich Diagramme barrierefrei?',
          a: 'Nutzen Sie zusätzlich zur Farbe deutliche Helligkeitsunterschiede, Muster, Symbole und direkte Beschriftungen.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Datenschutz & Lokale Verarbeitung — Color Invert',
      metaDescription: 'Color Invert verarbeitet alle Bilder und Farben zu 100 % lokal im Browser mittels HTML5 Canvas. Keine Uploads, kein Tracking.',
      h1: 'Datenschutz und lokale Verarbeitung',
      subtitle: 'Jede Bild- und Farbberechnung findet direkt in Ihrem Browser statt. Keine Datei verlässt Ihr Gerät.',
      paragraphs: [
        'Color Invert ist eine rein statische Webanwendung. Wenn Sie ein Bild auswählen oder einfügen, liest Ihr Browser die Datei lokal über die File API und verarbeitet alle Pixel im HTML5 Canvas.',
        'Zu keinem Zeitpunkt werden Fotos, Scans oder Farbpaletten an Server oder Cloud-Dienste übertragen. Sie können dies jederzeit im Netzwerk-Tab Ihrer Entwicklertools prüfen.',
        'Lediglich Ihre optionale Theme-Einstellung (hell/dunkel) wird lokal im localStorage gespeichert. Es gibt keine Werbe-Tracker oder Benutzerkonten.',
      ],
    },
  },
};
