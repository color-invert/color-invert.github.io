export interface FaqEntry {
  q: string;
  a: string;
}

export interface StepEntry {
  title: string;
  desc: string;
}

export interface FeatureEntry {
  title: string;
  desc: string;
}

export interface ToolPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  howToTitle: string;
  steps: [StepEntry, StepEntry, StepEntry];
  featuresTitle: string;
  features: [FeatureEntry, FeatureEntry, FeatureEntry];
  faqTitle: string;
  faqs: FaqEntry[];
}

export interface TranslationDict {
  siteName: string;
  tagline: string;
  nav: {
    imageInvert: string;
    batchInvert: string;
    filmNegative: string;
    colorCode: string;
    contrast: string;
    cvd: string;
    guides: string;
    privacy: string;
    themeToggle: string;
    languageLabel: string;
    menu: string;
  };
  footer: {
    toolsHeading: string;
    formatsHeading: string;
    resourcesHeading: string;
    privacyNote: string;
    copyright: string;
  };
  ui: {
    uploadTitle: string;
    uploadHint: string;
    samplesLabel: string;
    samplePhoto: string;
    sampleUi: string;
    sampleFilm: string;
    sampleDiagram: string;
    viewSplit: string;
    viewSide: string;
    viewAfter: string;
    viewBefore: string;
    beforeLabel: string;
    afterLabel: string;
    modeLabel: string;
    modeRgb: string;
    modeHue: string;
    modeGrayscale: string;
    modeFilmC41: string;
    modeFilmBw: string;
    strengthLabel: string;
    brightnessLabel: string;
    contrastLabel: string;
    saturationLabel: string;
    temperatureLabel: string;
    tintLabel: string;
    channelsLabel: string;
    preserveAlpha: string;
    autoContrast: string;
    exportFormat: string;
    qualityLabel: string;
    downloadBtn: string;
    copyImageBtn: string;
    copiedLabel: string;
    resetBtn: string;
    pixelPrompt: string;
    batchAddBtn: string;
    batchEmpty: string;
    batchLimitNote: string;
    batchDownloadZip: string;
    batchClear: string;
    batchTogglePreview: string;
    colorInputLabel: string;
    colorRandomBtn: string;
    colorOriginal: string;
    colorRgbInverse: string;
    colorRgbSub: string;
    colorOklchInverse: string;
    colorOklchSub: string;
    colorHueComplement: string;
    colorHueSub: string;
    copyBtn: string;
    bulkTitle: string;
    bulkHint: string;
    bulkBtn: string;
    fgLabel: string;
    bgLabel: string;
    swapBtn: string;
    invertPairBtn: string;
    autoFixAA: string;
    autoFixAAA: string;
    contrastRatioLabel: string;
    passLabel: string;
    failLabel: string;
    aaNormal: string;
    aaLarge: string;
    aaaNormal: string;
    aaaLarge: string;
    specimenHeading: string;
    specimenBody: string;
    specimenButton: string;
    cvdProfileLabel: string;
    cvdMatrixTitle: string;
    cvdDownloadBtn: string;
    relatedToolsTitle: string;
    homeCrumb: string;
  };
  pages: {
    home: ToolPageCopy;
    batch: ToolPageCopy;
    film: ToolPageCopy;
    colorCode: ToolPageCopy;
    contrast: ToolPageCopy;
    cvd: ToolPageCopy;
    privacy: {
      metaTitle: string;
      metaDescription: string;
      h1: string;
      subtitle: string;
      paragraphs: string[];
    };
  };
}
