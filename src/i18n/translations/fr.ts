import type { TranslationDict } from '../types';

export const fr: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Studio local d’inversion d’images, de négatifs argentiques et de couleurs.',
  nav: {
    imageInvert: 'Inverser Image',
    batchInvert: 'Par lot',
    filmNegative: 'Négatif Film',
    colorCode: 'Codes Couleur',
    contrast: 'Contraste',
    cvd: 'Daltonisme',
    guides: 'Guides',
    privacy: 'Confidentialité',
    themeToggle: 'Basculer le thème sombre',
    languageLabel: 'Langue',
    menu: 'Menu',
  },
  footer: {
    toolsHeading: 'Outils',
    formatsHeading: 'Formats et usages',
    resourcesHeading: 'Ressources',
    privacyNote: 'Traitement 100 % local via Canvas. Vos fichiers ne quittent jamais votre appareil.',
    copyright: 'Color Invert. Outils gratuits d’optique et de couleur.',
  },
  ui: {
    uploadTitle: 'Déposez une image, cliquez ou collez (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — traitement local',
    samplesLabel: 'Tester un exemple :',
    samplePhoto: 'Paysage',
    sampleUi: 'UI Mode Sombre',
    sampleFilm: 'Film 35mm',
    sampleDiagram: 'Plan technique',
    viewSplit: 'Rideau',
    viewSide: 'Côte à côte',
    viewAfter: 'Inversée',
    viewBefore: 'Originale',
    beforeLabel: 'Originale',
    afterLabel: 'Inversée',
    modeLabel: 'Mode d’inversion',
    modeRgb: 'RVB complet',
    modeHue: 'Teinte préservée',
    modeGrayscale: 'Niveaux de gris',
    modeFilmC41: 'Film C-41',
    modeFilmBw: 'Film N&B',
    strengthLabel: 'Intensité',
    brightnessLabel: 'Luminosité',
    contrastLabel: 'Contraste',
    saturationLabel: 'Saturation',
    temperatureLabel: 'Température',
    tintLabel: 'Teinte',
    channelsLabel: 'Canaux et options',
    preserveAlpha: 'Conserver la transparence',
    autoContrast: 'Contraste auto',
    exportFormat: 'Format d’export',
    qualityLabel: 'Qualité',
    downloadBtn: 'Télécharger l’image inversée',
    copyImageBtn: 'Copier l’image',
    copiedLabel: 'Copié',
    resetBtn: 'Réinitialiser',
    pixelPrompt: 'Survolez l’image pour inspecter les valeurs originales et inversées',
    batchAddBtn: 'Ajouter des images (jusqu’à 50)',
    batchEmpty: 'Déposez jusqu’à 50 images ici ou cliquez pour sélectionner. Inversion 100 % locale.',
    batchLimitNote: 'Prend en charge PNG, JPG, WebP, AVIF, GIF et BMP sans envoi serveur.',
    batchDownloadZip: 'Tout télécharger en ZIP',
    batchClear: 'Vider la liste',
    batchTogglePreview: 'Originale / Inversée',
    colorInputLabel: 'Saisissez un code HEX, RGB, HSL ou OKLCH',
    colorRandomBtn: 'Couleur aléatoire',
    colorOriginal: 'Couleur d’origine',
    colorRgbInverse: 'Inverse mathématique RVB',
    colorRgbSub: '255 − R, 255 − V, 255 − B',
    colorOklchInverse: 'Inverse de clarté OKLCH',
    colorOklchSub: 'Inverse L → 1 − L en gardant la teinte',
    colorHueComplement: 'Complémentaire à 180°',
    colorHueSub: 'Teinte opposée sur le cercle chromatique',
    copyBtn: 'Copier',
    bulkTitle: 'Inverseur de palette HEX et CSS',
    bulkHint: 'Collez plusieurs codes HEX ou variables CSS (une par ligne) pour inverser toute la palette.',
    bulkBtn: 'Inverser la palette',
    fgLabel: 'Texte (premier plan)',
    bgLabel: 'Arrière-plan',
    swapBtn: 'Permuter',
    invertPairBtn: 'Inverser la paire',
    autoFixAA: 'Corriger vers AA (4.5:1)',
    autoFixAAA: 'Corriger vers AAA (7:1)',
    contrastRatioLabel: 'Ratio de contraste WCAG 2.1',
    passLabel: 'Conforme',
    failLabel: 'Échec',
    aaNormal: 'AA Texte normal (4.5:1)',
    aaLarge: 'AA Grand texte & UI (3:1)',
    aaaNormal: 'AAA Texte normal (7:1)',
    aaaLarge: 'AAA Grand texte (4.5:1)',
    specimenHeading: 'Contraste optique lisible en thème clair et sombre',
    specimenBody: 'Vérifiez vos textes, libellés et boutons face aux seuils de luminance WCAG 2.1 avant mise en production.',
    specimenButton: 'Action principale',
    cvdProfileLabel: 'Profil visuel',
    cvdMatrixTitle: 'Comparer les 8 profils visuels',
    cvdDownloadBtn: 'Télécharger le PNG simulé',
    relatedToolsTitle: 'Autres outils couleur locaux',
    homeCrumb: 'Accueil',
  },
  pages: {
    home: {
      metaTitle: 'Inverser les Couleurs d’une Image — Gratuit et Privé',
      metaDescription: 'Inversez les couleurs PNG, JPG et WebP, convertissez vos négatifs argentiques ou passez vos captures en mode sombre localement dans le navigateur.',
      h1: 'Inverser les couleurs d’une image en ligne',
      subtitle: 'Inversez photos, captures d’écran, PNG transparents et négatifs directement dans votre navigateur grâce à HTML5 Canvas. Zéro envoi serveur.',
      howToTitle: 'Comment inverser une image en trois étapes',
      steps: [
        {
          title: 'Importez ou collez votre image',
          desc: 'Glissez un fichier PNG, JPG, WebP, AVIF, GIF, BMP ou SVG, collez avec Ctrl+V ou essayez un exemple intégré.',
        },
        {
          title: 'Choisissez le mode d’inversion',
          desc: 'Sélectionnez RVB complet (255 − C), Teinte préservée pour les interfaces sombres, Niveaux de gris ou Film C-41.',
        },
        {
          title: 'Comparez et exportez sans perte',
          desc: 'Faites glisser le rideau avant/après, préservez le canal alpha PNG et téléchargez en PNG, JPG ou WebP.',
        },
      ],
      featuresTitle: 'Précision colorimétrique et confidentialité absolue',
      features: [
        {
          title: 'Aucun transfert sur serveur',
          desc: 'Chaque pixel est traité localement dans votre onglet via Canvas ImageData. Vos documents restent strictement privés.',
        },
        {
          title: 'Mode sombre fidèle aux teintes',
          desc: 'L’inversion RVB classique transforme le bleu en orange. Le mode Teinte préservée inverse la clarté tout en conservant vos couleurs.',
        },
        {
          title: 'Contrôle fin R, V, B et transparence',
          desc: 'Activez chaque canal séparément, ajustez l’intensité de 0 % à 100 %, activez le contraste auto et conservez la transparence PNG.',
        },
      ],
      faqTitle: 'Questions fréquentes',
      faqs: [
        {
          q: 'Comment fonctionne l’inversion des couleurs ?',
          a: 'En mode RVB complet, chaque composante est soustraite à 255 (R′ = 255 − R, V′ = 255 − V, B′ = 255 − B). En mode Teinte préservée, seule la luminosité est inversée afin de préserver la teinte d’origine.',
        },
        {
          q: 'Mes images sont-elles envoyées sur un serveur ?',
          a: 'Non. Tout est exécuté localement dans votre navigateur via JavaScript et HTML5 Canvas, même hors ligne une fois la page chargée.',
        },
        {
          q: 'La transparence des PNG est-elle conservée ?',
          a: 'Oui, l’option Conserver la transparence est activée par défaut pour préserver le canal alpha en PNG et WebP.',
        },
        {
          q: 'Quel mode choisir pour convertir un document en mode sombre ?',
          a: 'Choisissez Teinte préservée pour les captures d’écran colorées, ou Niveaux de gris pour les documents texte et schémas noir et blanc.',
        },
      ],
    },
    batch: {
      metaTitle: 'Inverser des Images par Lot — Jusqu’à 50 Fichiers en ZIP',
      metaDescription: 'Inversez les couleurs de jusqu’à 50 images PNG, JPG ou WebP en une fois localement et téléchargez l’ensemble dans une archive ZIP.',
      h1: 'Inversion d’images par lot',
      subtitle: 'Traitez jusqu’à 50 photos, icônes ou scans simultanément dans votre navigateur et téléchargez tout en un seul fichier ZIP.',
      howToTitle: 'Comment traiter un lot d’images',
      steps: [
        {
          title: 'Ajoutez jusqu’à 50 fichiers',
          desc: 'Sélectionnez ou déposez vos fichiers PNG, JPG, WebP, AVIF ou BMP en une seule action.',
        },
        {
          title: 'Réglez l’inversion globale',
          desc: 'Choisissez le mode d’inversion, l’intensité, le format et la qualité appliqués à tout le lot.',
        },
        {
          title: 'Exportez à l’unité ou en ZIP',
          desc: 'Vérifiez chaque aperçu et générez une archive ZIP instantanée directement en mémoire.',
        },
      ],
      featuresTitle: 'Traitement rapide sans serveur',
      features: [
        {
          title: 'Aucune file d’attente réseau',
          desc: 'Vos images sont traitées à la vitesse de votre processeur sans temps d’envoi.',
        },
        {
          title: 'Archive ZIP locale',
          desc: 'Création directe du fichier ZIP dans le navigateur avec noms suffixés -inverted.',
        },
        {
          title: 'Cohérence sur toute la série',
          desc: 'Idéal pour les packs d’icônes, diapositives ou pellicules scannées.',
        },
      ],
      faqTitle: 'FAQ traitement par lot',
      faqs: [
        {
          q: 'Combien d’images puis-je inverser en même temps ?',
          a: 'Jusqu’à 50 images par lot directement dans votre navigateur.',
        },
        {
          q: 'L’export ZIP envoie-t-il mes fichiers en ligne ?',
          a: 'Jamais. L’archive est assemblée localement dans la mémoire du navigateur.',
        },
      ],
    },
    film: {
      metaTitle: 'Convertisseur de Négatif Argentique en Positif — Film C-41',
      metaDescription: 'Convertissez vos scans de négatifs 35mm couleur C-41 et noir et blanc en positifs naturels avec suppression automatique du masque orange.',
      h1: 'Convertisseur de négatif argentique',
      subtitle: 'Transformez vos scans de films 35mm et moyen format en positifs équilibrés avec suppression automatique du masque orange C-41.',
      howToTitle: 'Comment convertir un négatif photo',
      steps: [
        {
          title: 'Importez un scan ou une photo rétroéclairée',
          desc: 'Chargez votre négatif scanné ou photographié sur table lumineuse, ou testez le négatif 35mm intégré.',
        },
        {
          title: 'Supprimez le masque orange C-41',
          desc: 'La normalisation indépendante par canal RVB neutralise automatiquement la dominante cyan.',
        },
        {
          title: 'Affinez la balance et exportez',
          desc: 'Ajustez température, teinte, luminosité et contraste puis exportez en PNG ou JPG.',
        },
      ],
      featuresTitle: 'Qualité chambre noire sans logiciel lourd',
      features: [
        {
          title: 'Normalisation par canal RVB',
          desc: 'Recale automatiquement les points noir et blanc de chaque canal pour neutraliser la base orange.',
        },
        {
          title: 'Modes C-41 et Noir & Blanc',
          desc: 'Deux profils dédiés aux émulsions couleur et argentiques noir et blanc.',
        },
        {
          title: 'Correction température et teinte',
          desc: 'Compensez facilement la dominante de votre source lumineuse.',
        },
      ],
      faqTitle: 'FAQ négatifs argentiques',
      faqs: [
        {
          q: 'Pourquoi une inversion simple rend-elle mes négatifs bleus ?',
          a: 'Les films C-41 possèdent un masque orange intégré dont l’inverse mathématique est cyan. Il faut normaliser chaque canal avant d’inverser.',
        },
        {
          q: 'Faut-il recadrer les perforations avant conversion ?',
          a: 'Un recadrage serré améliore le calcul de l’histogramme, même si notre écrêtage ignore déjà les fines bordures.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Inverseur de Code Couleur — HEX, RGB, HSL et OKLCH',
      metaDescription: 'Inversez instantanément un code HEX, RGB, HSL ou OKLCH : inverse RVB (255 - C), clarté inversée OKLCH pour mode sombre et complémentaire 180°.',
      h1: 'Inverseur de codes couleur',
      subtitle: 'Entrez un code HEX, RGB, HSL ou OKLCH pour obtenir son inverse RVB, son équivalent mode sombre OKLCH et sa teinte complémentaire à 180°.',
      howToTitle: 'Comment inverser un code couleur',
      steps: [
        {
          title: 'Saisissez ou choisissez une couleur',
          desc: 'Entrez un code HEX, RGB, HSL ou OKLCH ou utilisez le sélecteur visuel.',
        },
        {
          title: 'Comparez les trois inverses',
          desc: 'Visualisez côte à côte l’inverse RVB, l’inverse de clarté OKLCH et le complémentaire à 180°.',
        },
        {
          title: 'Copiez ou convertissez toute une palette CSS',
          desc: 'Copiez chaque format en un clic ou collez vos variables CSS dans l’inverseur en bloc.',
        },
      ],
      featuresTitle: 'Trois approches pour chaque usage',
      features: [
        {
          title: 'Inverse RVB (255 − C)',
          desc: 'Calcule l’opposé exact canal par canal en sRGB.',
        },
        {
          title: 'Clarté inversée OKLCH (1 − L)',
          desc: 'Inverse uniquement la luminosité perceptuelle en gardant la teinte pour concevoir un thème sombre.',
        },
        {
          title: 'Complémentaire 180°',
          desc: 'Fait pivoter la teinte de 180 degrés sur le cercle chromatique.',
        },
      ],
      faqTitle: 'FAQ codes couleur',
      faqs: [
        {
          q: 'Quelle différence entre inverse RVB et inverse OKLCH ?',
          a: 'L’inverse RVB change à la fois la teinte et la luminosité, alors que l’inverse OKLCH ne retourne que la luminosité tout en conservant la couleur d’identité.',
        },
        {
          q: 'Puis-je inverser toute une feuille de variables CSS ?',
          a: 'Oui, collez vos codes HEX ou variables CSS dans le convertisseur de palette ci-dessous.',
        },
      ],
    },
    contrast: {
      metaTitle: 'Vérificateur de Contraste WCAG AA / AAA & Correction OKLCH',
      metaDescription: 'Calculez le ratio de contraste WCAG 2.1 entre texte et fond et corrigez automatiquement la couleur en OKLCH pour atteindre 4.5:1 ou 7:1.',
      h1: 'Vérificateur de contraste WCAG',
      subtitle: 'Mesurez vos ratios de contraste selon WCAG 2.1 (AA et AAA) et corrigez automatiquement vos paires tout en préservant votre teinte.',
      howToTitle: 'Vérifier et corriger le contraste',
      steps: [
        {
          title: 'Choisissez texte et arrière-plan',
          desc: 'Saisissez vos couleurs, inversez la paire ou permutez les deux rôles en un clic.',
        },
        {
          title: 'Vérifiez les seuils AA et AAA',
          desc: 'Contrôlez les ratios pour texte normal (4.5:1 / 7:1) et grand texte / UI (3:1 / 4.5:1).',
        },
        {
          title: 'Corrigez automatiquement en OKLCH',
          desc: 'Cliquez sur Corriger vers AA ou AAA pour ajuster la clarté sans dénaturer la teinte.',
        },
      ],
      featuresTitle: 'Accessibilité rigoureuse',
      features: [
        {
          title: 'Calcul exact de luminance WCAG 2.1',
          desc: 'Linéarisation sRGB conforme IEC 61966-2-1.',
        },
        {
          title: 'Correction automatique respectueuse de la teinte',
          desc: 'Ajuste la clarté OKLCH juste au seuil requis.',
        },
        {
          title: 'Aperçu typographique en direct',
          desc: 'Testez titres, paragraphes et boutons avant déploiement.',
        },
      ],
      faqTitle: 'FAQ contraste WCAG',
      faqs: [
        {
          q: 'Quel ratio est exigé pour WCAG AA ?',
          a: 'Au minimum 4.5:1 pour le texte normal et 3:1 pour le grand texte et les composants d’interface.',
        },
        {
          q: 'Inverser une paire conforme garantit-il le même contraste ?',
          a: 'Pas toujours à cause de la courbe gamma sRGB ; revérifiez toujours la paire inversée.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Simulateur de Daltonisme en Ligne — 8 Profils Visuels',
      metaDescription: 'Simulez 8 profils de daltonisme (Protanopie, Deutéranopie, Tritanopie, Achromatopsie) sur vos images et maquettes directement dans le navigateur.',
      h1: 'Simulateur de daltonisme',
      subtitle: 'Testez photos, graphiques et interfaces selon 8 profils de déficience visuelle chromatique calculés par matrices linéaires de Machado.',
      howToTitle: 'Tester l’accessibilité chromatique',
      steps: [
        {
          title: 'Chargez une maquette ou un graphique',
          desc: 'Déposez n’importe quel PNG, JPG ou WebP ou utilisez la mire de test intégrée.',
        },
        {
          title: 'Comparez les 8 profils',
          desc: 'Observez Protanopie, Deutéranopie, Tritanopie, leurs formes partielles et l’Achromatopsie.',
        },
        {
          title: 'Exportez l’aperçu simulé',
          desc: 'Téléchargez le PNG simulé pour vos revues d’accessibilité.',
        },
      ],
      featuresTitle: 'Simulation en RVB linéaire',
      features: [
        {
          title: 'Matrices de Machado (2009)',
          desc: 'Conversion sRGB vers lumière linéaire avant application des matrices physiologiques.',
        },
        {
          title: 'Planche contact 8 profils',
          desc: 'Repérez immédiatement les collisions rouge/vert dans vos graphiques.',
        },
        {
          title: 'Traitement local confidentiel',
          desc: 'Auditez vos interfaces internes sans envoi sur serveur.',
        },
      ],
      faqTitle: 'FAQ simulateur de daltonisme',
      faqs: [
        {
          q: 'Quel type de daltonisme est le plus courant ?',
          a: 'Les déficiences rouge-vert (deutéranomalie et deutéranopie) touchent environ 1 homme sur 12 et 1 femme sur 200.',
        },
        {
          q: 'Comment rendre un graphique lisible pour tous ?',
          a: 'Associez des écarts de luminosité, des motifs, des icônes et des étiquettes directes aux couleurs.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Confidentialité et Traitement Local — Color Invert',
      metaDescription: 'Color Invert traite toutes vos images et couleurs localement dans votre navigateur via HTML5 Canvas. Zéro transfert, zéro traceur.',
      h1: 'Confidentialité et traitement local',
      subtitle: 'Chaque calcul s’effectue dans votre onglet. Vos fichiers ne quittent jamais votre appareil.',
      paragraphs: [
        'Color Invert est une application web statique. Lorsque vous ouvrez ou collez une image, votre navigateur la lit en mémoire locale via l’API File et modifie les pixels avec HTML5 Canvas 2D.',
        'Aucune image, aucun négatif et aucune palette n’est transmis à un serveur ou un cloud tiers. Vous pouvez le vérifier dans l’onglet Réseau de votre navigateur.',
        'Seul votre choix éventuel de thème clair/sombre est stocké dans localStorage. Aucun cookie publicitaire ni suivi n’est utilisé.',
      ],
    },
  },
};
