import type { TranslationDict } from '../types';

export const it: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Studio locale nel browser per invertire immagini, negativi fotografici e colori.',
  nav: {
    imageInvert: 'Inverti Immagine',
    batchInvert: 'In Blocco',
    filmNegative: 'Negativo Film',
    colorCode: 'Codici Colore',
    contrast: 'Contrasto',
    cvd: 'Daltonismo',
    guides: 'Guide',
    privacy: 'Privacy',
    themeToggle: 'Attiva tema camera oscura',
    languageLabel: 'Lingua',
    menu: 'Menu',
  },
  footer: {
    toolsHeading: 'Strumenti',
    formatsHeading: 'Formati e casi d’uso',
    resourcesHeading: 'Risorse',
    privacyNote: 'Elaborazione 100% locale su Canvas. I tuoi file non lasciano mai il dispositivo.',
    copyright: 'Color Invert. Strumenti gratuiti online per colore e immagini.',
  },
  ui: {
    uploadTitle: 'Trascina un’immagine, clicca o incolla (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — elaborazione locale',
    samplesLabel: 'Prova un esempio:',
    samplePhoto: 'Paesaggio',
    sampleUi: 'UI Dark Mode',
    sampleFilm: 'Pellicola 35mm',
    sampleDiagram: 'Schema tecnico',
    viewSplit: 'Divisa',
    viewSide: 'Affiancata',
    viewAfter: 'Invertita',
    viewBefore: 'Originale',
    beforeLabel: 'Originale',
    afterLabel: 'Invertita',
    modeLabel: 'Modalità di inversione',
    modeRgb: 'RGB completo',
    modeHue: 'Mantieni tonalità',
    modeGrayscale: 'Scala di grigi',
    modeFilmC41: 'Pellicola C-41',
    modeFilmBw: 'Pellicola B/N',
    strengthLabel: 'Intensità',
    brightnessLabel: 'Luminosità',
    contrastLabel: 'Contrasto',
    saturationLabel: 'Saturazione',
    temperatureLabel: 'Temperatura',
    tintLabel: 'Tinta',
    channelsLabel: 'Canali e opzioni',
    preserveAlpha: 'Mantieni trasparenza',
    autoContrast: 'Contrasto automatico',
    exportFormat: 'Formato esportazione',
    qualityLabel: 'Qualità',
    downloadBtn: 'Scarica immagine invertita',
    copyImageBtn: 'Copia immagine',
    copiedLabel: 'Copiato',
    resetBtn: 'Ripristina',
    pixelPrompt: 'Passa il cursore sull’immagine per leggere i pixel originali e invertiti',
    batchAddBtn: 'Aggiungi immagini (fino a 50)',
    batchEmpty: 'Trascina fino a 50 immagini qui o clicca per selezionarle. Tutte invertite in locale.',
    batchLimitNote: 'Supporta PNG, JPG, WebP, AVIF, GIF e BMP senza invio al server.',
    batchDownloadZip: 'Scarica tutto in ZIP',
    batchClear: 'Svuota coda',
    batchTogglePreview: 'Originale / Invertita',
    colorInputLabel: 'Inserisci un colore HEX, RGB, HSL o OKLCH',
    colorRandomBtn: 'Colore casuale',
    colorOriginal: 'Colore originale',
    colorRgbInverse: 'Inverso matematico RGB',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'Inverso luminosità OKLCH',
    colorOklchSub: 'Inverte L → 1 − L mantenendo la tonalità',
    colorHueComplement: 'Complementare 180°',
    colorHueSub: 'Tonalità opposta sulla ruota cromatica',
    copyBtn: 'Copia',
    bulkTitle: 'Invertitore multiplo di palette HEX e CSS',
    bulkHint: 'Incolla codici HEX o variabili CSS (una per riga) per invertire l’intera palette.',
    bulkBtn: 'Inverti palette',
    fgLabel: 'Primo piano (testo)',
    bgLabel: 'Sfondo',
    swapBtn: 'Scambia',
    invertPairBtn: 'Inverti coppia',
    autoFixAA: 'Correggi a AA (4.5:1)',
    autoFixAAA: 'Correggi a AAA (7:1)',
    contrastRatioLabel: 'Rapporto di contrasto WCAG 2.1',
    passLabel: 'Superato',
    failLabel: 'Non superato',
    aaNormal: 'AA Testo normale (4.5:1)',
    aaLarge: 'AA Testo grande e UI (3:1)',
    aaaNormal: 'AAA Testo normale (7:1)',
    aaaLarge: 'AAA Testo grande (4.5:1)',
    specimenHeading: 'Contrasto ottico leggibile in temi chiari e scuri',
    specimenBody: 'Verifica testi, etichette e pulsanti rispetto alle soglie WCAG 2.1 prima del rilascio.',
    specimenButton: 'Azione principale',
    cvdProfileLabel: 'Profilo visivo',
    cvdMatrixTitle: 'Confronta tutti gli 8 profili visivi',
    cvdDownloadBtn: 'Scarica PNG simulato',
    relatedToolsTitle: 'Altri strumenti colore locali',
    homeCrumb: 'Home',
  },
  pages: {
    home: {
      metaTitle: 'Inverti Colori Immagine Online — Gratis e 100% Privato',
      metaDescription: 'Inverti i colori di immagini PNG, JPG e WebP, converti negativi fotografici o trasforma screenshot in dark mode direttamente nel browser senza upload.',
      h1: 'Inverti i colori di un’immagine online',
      subtitle: 'Inverti foto, screenshot, PNG trasparenti e negativi su pellicola nel browser con HTML5 Canvas. Zero upload, zero filigrane.',
      howToTitle: 'Come invertire i colori in tre passaggi',
      steps: [
        {
          title: 'Carica o incolla un’immagine',
          desc: 'Trascina PNG, JPG, WebP, AVIF, GIF, BMP o SVG, incolla con Ctrl+V o prova un campione integrato.',
        },
        {
          title: 'Scegli il metodo di inversione',
          desc: 'Usa RGB completo (255 − C), Mantieni tonalità per screenshot in dark mode, Scala di grigi o Pellicola C-41.',
        },
        {
          title: 'Confronta e scarica senza perdite',
          desc: 'Trascina la tendina prima/dopo, conserva la trasparenza PNG ed esporta in PNG, JPG o WebP.',
        },
      ],
      featuresTitle: 'Precisione cromatica e privacy assoluta',
      features: [
        {
          title: 'Nessun caricamento su server',
          desc: 'Ogni pixel viene elaborato localmente nel browser tramite Canvas ImageData.',
        },
        {
          title: 'Dark mode che preserva le tonalità',
          desc: 'Inverte solo la luminosità mantenendo intatti i colori del brand e dei grafici.',
        },
        {
          title: 'Controllo canali R, G, B e trasparenza',
          desc: 'Attiva i singoli canali, regola l’intensità da 0% a 100% e mantieni il canale alfa.',
        },
      ],
      faqTitle: 'Domande frequenti',
      faqs: [
        {
          q: 'Come funziona l’inversione dei colori online?',
          a: 'In RGB completo ogni canale viene sottratto da 255 (R′ = 255 − R ecc.). In Mantieni tonalità si inverte solo la luminosità preservando la tinta originale.',
        },
        {
          q: 'Le mie immagini vengono caricate su un server?',
          a: 'No. Tutto avviene localmente nel browser con JavaScript e HTML5 Canvas.',
        },
        {
          q: 'Lo sfondo trasparente dei PNG viene preservato?',
          a: 'Sì, Mantieni trasparenza è attivo di default per esportazioni PNG e WebP.',
        },
        {
          q: 'Quale modalità conviene per trasformare documenti in dark mode?',
          a: 'Usa Mantieni tonalità per interfacce a colori e Scala di grigi per documenti e schemi in bianco e nero.',
        },
      ],
    },
    batch: {
      metaTitle: 'Inverti Immagini in Blocco Online — Fino a 50 File in ZIP',
      metaDescription: 'Inverti fino a 50 immagini PNG, JPG o WebP contemporaneamente nel browser e scaricale tutte in un unico archivio ZIP.',
      h1: 'Inversione immagini in blocco',
      subtitle: 'Elabora fino a 50 foto, icone o scansioni contemporaneamente nel browser e scarica tutto in un solo file ZIP.',
      howToTitle: 'Come invertire più immagini insieme',
      steps: [
        {
          title: 'Aggiungi fino a 50 file',
          desc: 'Trascina o seleziona più immagini PNG, JPG, WebP, AVIF o BMP in una volta.',
        },
        {
          title: 'Imposta le opzioni globali',
          desc: 'Scegli modalità, intensità, formato e qualità per l’intera coda.',
        },
        {
          title: 'Scarica singolarmente o in ZIP',
          desc: 'Controlla le anteprime e crea subito un archivio ZIP in memoria.',
        },
      ],
      featuresTitle: 'Elaborazione batch locale',
      features: [
        {
          title: 'Zero attese di upload',
          desc: 'Velocità legata solo alla tua CPU senza trasferimenti di rete.',
        },
        {
          title: 'ZIP integrato nel browser',
          desc: 'Crea il pacchetto ZIP localmente con suffisso -inverted.',
        },
        {
          title: 'Risultati uniformi',
          desc: 'Perfetto per set di icone, slide o rullini scansionati.',
        },
      ],
      faqTitle: 'FAQ elaborazione in blocco',
      faqs: [
        {
          q: 'Quante immagini posso invertire insieme?',
          a: 'Fino a 50 immagini per coda direttamente nel browser.',
        },
        {
          q: 'Il download ZIP richiede connessione al server?',
          a: 'No, il file ZIP viene creato localmente in memoria.',
        },
      ],
    },
    film: {
      metaTitle: 'Convertitore di Negativi su Pellicola in Positivo — C-41',
      metaDescription: 'Converti scansioni di negativi 35mm e medio formato C-41 o bianco e nero in positivi naturali rimuovendo la maschera arancione.',
      h1: 'Convertitore di negativi su pellicola',
      subtitle: 'Trasforma scansioni di pellicole 35mm e medio formato in positivi bilanciati con rimozione automatica della maschera arancione C-41.',
      howToTitle: 'Come convertire un negativo fotografico',
      steps: [
        {
          title: 'Carica una scansione o foto retroilluminata',
          desc: 'Apri il tuo negativo scansionato o prova il negativo 35mm C-41 integrato.',
        },
        {
          title: 'Neutralizza la maschera arancione C-41',
          desc: 'La normalizzazione indipendente per canale RGB elimina la dominante blu-ciano.',
        },
        {
          title: 'Rifinisci temperatura ed esporta',
          desc: 'Regola temperatura, tinta, luminosità e contrasto e salva in PNG o JPG.',
        },
      ],
      featuresTitle: 'Sviluppo digitale da camera oscura',
      features: [
        {
          title: 'Normalizzazione per canale RGB',
          desc: 'Calibra punto di nero e bianco su Rosso, Verde e Blu separatamente.',
        },
        {
          title: 'Preset C-41 e Bianco e Nero',
          desc: 'Profili dedicati per emulsioni a colori e monocromatiche.',
        },
        {
          title: 'Controllo fine di temperatura e tinta',
          desc: 'Compensa facilmente le dominanti dei piani luminosi LED.',
        },
      ],
      faqTitle: 'FAQ negativi fotografici',
      faqs: [
        {
          q: 'Perché una semplice inversione rende blu i negativi a colori?',
          a: 'Le pellicole C-41 hanno una base arancione che, se invertita senza normalizzare prima i canali, produce una forte dominante ciano.',
        },
        {
          q: 'Conviene ritagliare i bordi della pellicola prima?',
          a: 'Sì, un ritaglio pulito migliora l’istogramma, anche se il clipping percentuale ignora già piccoli bordi.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Invertitore Codici Colore — HEX, RGB, HSL e OKLCH',
      metaDescription: 'Inverti subito codici HEX, RGB, HSL o OKLCH: inverso RGB (255 - C), luminosità OKLCH per dark mode e complementare a 180°.',
      h1: 'Invertitore di codici colore',
      subtitle: 'Inserisci un colore HEX, RGB, HSL o OKLCH per ottenere inverso RGB, inverso di luminosità OKLCH e complementare a 180°.',
      howToTitle: 'Tre modi per invertire un colore',
      steps: [
        {
          title: 'Inserisci o seleziona un colore',
          desc: 'Digita HEX, RGB, HSL o OKLCH oppure usa il selettore visivo.',
        },
        {
          title: 'Confronta le tre formule',
          desc: 'Esamina inverso RGB, luminosità OKLCH per dark mode e tonalità complementare.',
        },
        {
          title: 'Copia o inverti un’intera palette CSS',
          desc: 'Copia i codici con un clic o incolla le variabili CSS nello strumento multiplo.',
        },
      ],
      featuresTitle: 'Tre modelli di inversione',
      features: [
        {
          title: 'Inverso RGB (255 − C)',
          desc: 'Calcola il negativo fotografico esatto canale per canale.',
        },
        {
          title: 'Inverso OKLCH (1 − L)',
          desc: 'Inverte solo la luminosità percettiva conservando la tonalità per temi scuri.',
        },
        {
          title: 'Complementare 180°',
          desc: 'Ruota la tinta di 180° mantenendo saturazione e chiarezza.',
        },
      ],
      faqTitle: 'FAQ codici colore',
      faqs: [
        {
          q: 'Che differenza c’è tra inverso RGB e OKLCH?',
          a: 'L’inverso RGB cambia sia tinta sia luminosità; OKLCH inverte solo la luminosità preservando il colore del brand.',
        },
        {
          q: 'Posso invertire più codici HEX o variabili CSS insieme?',
          a: 'Sì, incolla la lista nell’invertitore multiplo di palette qui sotto.',
        },
      ],
    },
    contrast: {
      metaTitle: 'Controllo Contrasto WCAG AA / AAA con Correzione OKLCH',
      metaDescription: 'Verifica i rapporti di contrasto WCAG 2.1 AA e AAA in tempo reale e correggi automaticamente i colori in OKLCH fino a 4.5:1 o 7:1.',
      h1: 'Controllo contrasto WCAG',
      subtitle: 'Misura il contrasto tra testo e sfondo secondo WCAG 2.1 e correggi le coppie non conformi in OKLCH preservando la tonalità.',
      howToTitle: 'Verificare e correggere il contrasto',
      steps: [
        {
          title: 'Imposta testo e sfondo',
          desc: 'Inserisci i colori, scambiali o inverti la coppia per testare la dark mode.',
        },
        {
          title: 'Controlla soglie AA e AAA',
          desc: 'Verifica subito testo normale (4.5:1 / 7:1) e testo grande / UI (3:1 / 4.5:1).',
        },
        {
          title: 'Correggi in OKLCH con un clic',
          desc: 'Trova la luminosità accessibile più vicina senza alterare la tinta.',
        },
      ],
      featuresTitle: 'Accessibilità affidabile',
      features: [
        {
          title: 'Luminanza ufficiale WCAG 2.1',
          desc: 'Linearizzazione sRGB accurata secondo IEC 61966-2-1.',
        },
        {
          title: 'Correzione fedele alla tonalità',
          desc: 'Ricerca binaria in OKLCH per raggiungere esattamente 4.5:1 o 7:1.',
        },
        {
          title: 'Anteprima tipografica dal vivo',
          desc: 'Valuta titoli, testi e pulsanti reali prima del deploy.',
        },
      ],
      faqTitle: 'FAQ contrasto WCAG',
      faqs: [
        {
          q: 'Quale rapporto richiede WCAG AA?',
          a: 'Almeno 4.5:1 per il testo normale e 3:1 per testo grande e componenti UI.',
        },
        {
          q: 'Invertire due colori mantiene identico il contrasto?',
          a: 'Non sempre a causa della curva gamma sRGB; conviene sempre verificare la coppia invertita.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Simulatore di Daltonismo Online — 8 Profili Visivi',
      metaDescription: 'Simula 8 tipi di daltonismo (Protanopia, Deuteranopia, Tritanopia, Acromatopsia) sulle tue immagini e UI direttamente nel browser.',
      h1: 'Simulatore di daltonismo',
      subtitle: 'Visualizza foto, grafici e interfacce attraverso 8 profili scientifici di daltonismo con matrici lineari di Machado.',
      howToTitle: 'Come testare l’accessibilità cromatica',
      steps: [
        {
          title: 'Carica una schermata o un grafico',
          desc: 'Trascina PNG, JPG o WebP oppure utilizza la mira diagnostica inclusa.',
        },
        {
          title: 'Confronta tutti gli 8 profili',
          desc: 'Esamina Protanopia, Deuteranopia, Tritanopia, anomalie e Acromatopsia.',
        },
        {
          title: 'Scarica il PNG simulato',
          desc: 'Esporta la simulazione per le revisioni di accessibilità.',
        },
      ],
      featuresTitle: 'Simulazione scientifica in RGB lineare',
      features: [
        {
          title: 'Matrici di Machado (2009)',
          desc: 'Conversione in luce lineare prima della trasformazione cromatica.',
        },
        {
          title: 'Griglia comparativa 8 profili',
          desc: 'Individua subito ambiguità rosso/verde nei grafici.',
        },
        {
          title: 'Test 100% locali',
          desc: 'Nessuna schermata viene inviata a server esterni.',
        },
      ],
      faqTitle: 'FAQ simulatore di daltonismo',
      faqs: [
        {
          q: 'Qual è la forma di daltonismo più diffusa?',
          a: 'Le deficienze rosso-verde colpiscono circa 1 uomo su 12 e 1 donna su 200.',
        },
        {
          q: 'Come rendere accessibili i grafici?',
          a: 'Affianca al colore contrasti di luminosità, pattern, icone ed etichette dirette.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacy ed Elaborazione Locale — Color Invert',
      metaDescription: 'Color Invert elabora immagini e colori al 100% localmente nel browser via HTML5 Canvas. Nessun upload e nessun tracciamento.',
      h1: 'Privacy ed elaborazione locale',
      subtitle: 'Ogni calcolo avviene nella scheda del tuo browser. I file non lasciano mai il dispositivo.',
      paragraphs: [
        'Color Invert è un’applicazione web statica. Quando carichi o incolli un’immagine, il browser la legge localmente con la File API e la trasforma tramite HTML5 Canvas 2D.',
        'Nessun file, negativo o palette viene mai inviato a server esterni. Puoi verificarlo nella scheda Rete degli strumenti per sviluppatori.',
        'Solo la preferenza opzionale del tema chiaro/scuro è salvata in localStorage. Non utilizziamo tracker pubblicitari.',
      ],
    },
  },
};
