import type { TranslationDict } from '../types';

export const es: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Estudio local de inversión de imágenes, negativos y colores en tu navegador.',
  nav: {
    imageInvert: 'Invertir Imagen',
    batchInvert: 'Lote',
    filmNegative: 'Negativo',
    colorCode: 'Códigos HEX',
    contrast: 'Contraste',
    cvd: 'Daltonismo',
    guides: 'Guías',
    privacy: 'Privacidad',
    themeToggle: 'Cambiar tema oscuro',
    languageLabel: 'Idioma',
    menu: 'Menú',
  },
  footer: {
    toolsHeading: 'Herramientas',
    formatsHeading: 'Formatos y usos',
    resourcesHeading: 'Recursos',
    privacyNote: 'Procesamiento 100 % local en Canvas. Tus archivos nunca salen de tu dispositivo.',
    copyright: 'Color Invert. Herramientas gratuitas de color e imagen.',
  },
  ui: {
    uploadTitle: 'Arrastra una imagen, haz clic o pega (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG. Procesado local.',
    samplesLabel: 'Probar ejemplo:',
    samplePhoto: 'Paisaje',
    sampleUi: 'Modo oscuro UI',
    sampleFilm: 'Película 35mm',
    sampleDiagram: 'Plano técnico',
    viewSplit: 'Dividida',
    viewSide: 'Lado a lado',
    viewAfter: 'Invertida',
    viewBefore: 'Original',
    beforeLabel: 'Original',
    afterLabel: 'Invertida',
    modeLabel: 'Modo de inversión',
    modeRgb: 'RGB completo',
    modeHue: 'Preservar tono',
    modeGrayscale: 'Escala de grises',
    modeFilmC41: 'Película C-41',
    modeFilmBw: 'Película B/N',
    strengthLabel: 'Intensidad de inversión',
    brightnessLabel: 'Brillo',
    contrastLabel: 'Contraste',
    saturationLabel: 'Saturación',
    temperatureLabel: 'Temperatura',
    tintLabel: 'Matiz',
    channelsLabel: 'Canales y opciones',
    preserveAlpha: 'Preservar transparencia',
    autoContrast: 'Autocontraste',
    exportFormat: 'Formato de salida',
    qualityLabel: 'Calidad',
    downloadBtn: 'Descargar imagen invertida',
    copyImageBtn: 'Copiar imagen',
    copiedLabel: 'Copiado',
    resetBtn: 'Restablecer',
    pixelPrompt: 'Mueve el cursor sobre la imagen para inspeccionar píxeles originales e invertidos',
    batchAddBtn: 'Añadir imágenes (hasta 50)',
    batchEmpty: 'Arrastra hasta 50 imágenes aquí o haz clic para seleccionarlas. Todas se invierten en local.',
    batchLimitNote: 'Compatible con PNG, JPG, WebP, AVIF, GIF y BMP sin subir archivos.',
    batchDownloadZip: 'Descargar todo en ZIP',
    batchClear: 'Vaciar cola',
    batchTogglePreview: 'Original / Invertida',
    colorInputLabel: 'Introduce un color HEX, RGB, HSL u OKLCH',
    colorRandomBtn: 'Color aleatorio',
    colorOriginal: 'Color original',
    colorRgbInverse: 'Inverso matemático RGB',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'Inverso de luminosidad OKLCH',
    colorOklchSub: 'Invierte L → 1 − L y conserva el tono',
    colorHueComplement: 'Complementario 180°',
    colorHueSub: 'Tono opuesto en el círculo cromático',
    copyBtn: 'Copiar',
    bulkTitle: 'Inversor masivo de paletas HEX y CSS',
    bulkHint: 'Pega códigos HEX o variables CSS (uno por línea) para invertir toda la paleta.',
    bulkBtn: 'Invertir paleta',
    fgLabel: 'Primer plano (texto)',
    bgLabel: 'Fondo',
    swapBtn: 'Intercambiar',
    invertPairBtn: 'Invertir par',
    autoFixAA: 'Ajustar a AA (4.5:1)',
    autoFixAAA: 'Ajustar a AAA (7:1)',
    contrastRatioLabel: 'Relación de contraste WCAG 2.1',
    passLabel: 'Aprobado',
    failLabel: 'No cumple',
    aaNormal: 'AA Texto normal (4.5:1)',
    aaLarge: 'AA Texto grande y UI (3:1)',
    aaaNormal: 'AAA Texto normal (7:1)',
    aaaLarge: 'AAA Texto grande (4.5:1)',
    specimenHeading: 'Contraste óptico legible en temas claros y oscuros',
    specimenBody: 'Comprueba la legibilidad de textos, etiquetas y botones según los umbrales de luminancia WCAG 2.1 antes de publicar tu diseño.',
    specimenButton: 'Acción principal',
    cvdProfileLabel: 'Perfil de visión',
    cvdMatrixTitle: 'Comparar los 8 perfiles visuales',
    cvdDownloadBtn: 'Descargar PNG simulado',
    relatedToolsTitle: 'Más herramientas locales de color',
    homeCrumb: 'Inicio',
  },
  pages: {
    home: {
      metaTitle: 'Invertir Colores de Imagen Online | Gratis y Privado',
      metaDescription: 'Invierte los colores de imágenes PNG, JPG y WebP, convierte negativos de película o pasa capturas a modo oscuro al instante en tu navegador sin subir archivos.',
      h1: 'Invertir colores de una imagen online',
      subtitle: 'Invierte fotos, capturas, archivos PNG y negativos fotográficos directamente en tu navegador con HTML5 Canvas. Sin subidas ni marcas de agua.',
      howToTitle: 'Cómo invertir colores de una imagen en tres pasos',
      steps: [
        {
          title: 'Carga o pega cualquier imagen',
          desc: 'Arrastra un archivo PNG, JPG, WebP, AVIF, GIF, BMP o SVG, pega desde el portapapeles con Ctrl+V o elige una muestra integrada.',
        },
        {
          title: 'Elige el método de inversión',
          desc: 'Selecciona Negativo RGB completo (255 − C), Preservar tono para capturas en modo oscuro, Escala de grises o eliminación de máscara naranja C-41.',
        },
        {
          title: 'Compara y descarga sin pérdidas',
          desc: 'Desliza la cortina comparativa, conserva la transparencia PNG si la necesitas y exporta en PNG, JPG o WebP o copia al portapapeles.',
        },
      ],
      featuresTitle: 'Precisión cromática y privacidad total',
      features: [
        {
          title: 'Cero subidas al servidor',
          desc: 'Cada píxel se calcula dentro de tu navegador mediante Canvas ImageData. Tus documentos, escaneos y diseños privados nunca salen de tu equipo.',
        },
        {
          title: 'Modo oscuro sin alterar los colores de marca',
          desc: 'La inversión RGB clásica convierte el azul en naranja. El modo Preservar tono invierte la luminosidad manteniendo intactos los matices.',
        },
        {
          title: 'Control de canales R, G, B y transparencia',
          desc: 'Activa o desactiva canales individuales, regula la intensidad del 0 % al 100 %, aplica autocontraste y protege el canal alfa de tus PNG.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Cómo funciona la inversión de colores online?',
          a: 'En modo RGB completo se resta cada canal a 255 (R′ = 255 − R, G′ = 255 − G, B′ = 255 − B), convirtiendo el blanco en negro y el rojo en cian. En modo Preservar tono solo se invierte la luminosidad manteniendo el tono original.',
        },
        {
          q: '¿Se suben mis imágenes a algún servidor?',
          a: 'No. Todo el procesamiento se ejecuta al 100 % en local dentro de tu navegador mediante JavaScript y HTML5 Canvas.',
        },
        {
          q: '¿Se mantiene el fondo transparente de los archivos PNG?',
          a: 'Sí. La opción Preservar transparencia está activada por defecto para mantener intacto el canal alfa al exportar en PNG o WebP.',
        },
        {
          q: '¿Qué modo conviene para pasar documentos o capturas a modo oscuro?',
          a: 'Usa Preservar tono para interfaces y gráficos con color, o Escala de grises para documentos en blanco y negro, partituras y planos.',
        },
      ],
    },
    batch: {
      metaTitle: 'Invertir Imágenes por Lotes Online | Hasta 50 Fotos Gratis',
      metaDescription: 'Invierte colores de hasta 50 imágenes PNG, JPG o WebP a la vez en tu navegador y descárgalas todas juntas en un archivo ZIP sin subir nada.',
      h1: 'Inversor de colores por lotes',
      subtitle: 'Procesa hasta 50 fotos, iconos o documentos simultáneamente en local y descarga todo en un solo archivo ZIP.',
      howToTitle: 'Cómo invertir varias imágenes a la vez',
      steps: [
        {
          title: 'Añade hasta 50 archivos',
          desc: 'Arrastra o selecciona múltiples imágenes PNG, JPG, WebP, AVIF o BMP de una sola vez.',
        },
        {
          title: 'Define el modo global',
          desc: 'Aplica inversión RGB, Preservar tono, Escala de grises o Película C-41 y elige formato y calidad de salida.',
        },
        {
          title: 'Descarga una por una o en ZIP',
          desc: 'Revisa cada miniatura antes y después y empaqueta toda la cola invertida en un archivo ZIP en segundos.',
        },
      ],
      featuresTitle: 'Ventajas del procesamiento local por lotes',
      features: [
        {
          title: 'Sin colas ni límites de ancho de banda',
          desc: 'Al ejecutarse en tu propio CPU, procesar decenas de archivos resulta instantáneo sin esperar subidas.',
        },
        {
          title: 'Empaquetado ZIP integrado',
          desc: 'Genera el archivo ZIP directamente en memoria con nombres limpios y sin dependencias externas.',
        },
        {
          title: 'Resultados homogéneos',
          desc: 'Ideal para invertir packs de iconos, diapositivas o rollos completos de negativos con los mismos ajustes.',
        },
      ],
      faqTitle: 'Preguntas frecuentes sobre lotes',
      faqs: [
        {
          q: '¿Cuántas imágenes puedo invertir simultáneamente?',
          a: 'Hasta 50 imágenes por lote directamente en el navegador.',
        },
        {
          q: '¿La descarga en ZIP funciona sin conexión?',
          a: 'Sí. El archivo ZIP se crea localmente en la memoria del navegador.',
        },
      ],
    },
    film: {
      metaTitle: 'Convertidor de Negativos a Positivo | Película C-41',
      metaDescription: 'Convierte escaneos de negativos de película de 35mm y formato medio en positivos reales con eliminación automática de la máscara naranja C-41.',
      h1: 'Convertidor de negativos de película',
      subtitle: 'Transforma escaneos de negativos a color C-41 y blanco y negro en positivos equilibrados eliminando la máscara naranja automáticamente.',
      howToTitle: 'Cómo revelar negativos digitales en el navegador',
      steps: [
        {
          title: 'Sube un escaneo o foto a contraluz',
          desc: 'Carga un negativo escaneado o fotografiado sobre una pantalla blanca, o prueba el negativo de 35mm incluido.',
        },
        {
          title: 'Neutraliza la máscara naranja C-41',
          desc: 'El modo Película C-41 normaliza el histograma de cada canal RGB antes de invertir, corrigiendo el tono azulado típico.',
        },
        {
          title: 'Ajusta balance y exporta',
          desc: 'Calibra temperatura, matiz, brillo y contraste con la vista dividida y guarda en PNG o JPG.',
        },
      ],
      featuresTitle: 'Conversión de cuarto oscuro en tu navegador',
      features: [
        {
          title: 'Normalización independiente por canal',
          desc: 'Recorta los percentiles de sombra y luz de rojo, verde y azul por separado para obtener colores naturales.',
        },
        {
          title: 'Preajustes C-41 y Blanco y Negro',
          desc: 'Alterna entre emulsiones negativas a color y película monocromática con curva gamma fotográfica.',
        },
        {
          title: 'Calibración fina de temperatura y matiz',
          desc: 'Compensa fácilmente dominantes de luz cálida o LED de tu mesa de luz.',
        },
      ],
      faqTitle: 'Preguntas sobre conversión de negativos',
      faqs: [
        {
          q: '¿Por qué un inversor normal deja los negativos de color muy azules?',
          a: 'Las películas C-41 tienen una base naranja incorporada. Al invertirla sin equilibrar canales por separado, el naranja se convierte en cian intenso.',
        },
        {
          q: '¿Conviene recortar los bordes perforados antes de convertir?',
          a: 'Sí, encuadrar solo la foto mejora el cálculo del histograma, aunque nuestro algoritmo ya descarta pequeños bordes.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Invertir Código de Color | Inversor HEX, RGB, HSL y OKLCH',
      metaDescription: 'Invierte cualquier código HEX, RGB, HSL u OKLCH al instante. Obtén el inverso RGB (255 - C), el inverso de luminosidad OKLCH y el complementario a 180°.',
      h1: 'Inversor de códigos de color',
      subtitle: 'Introduce un color HEX, RGB, HSL u OKLCH para calcular su inverso RGB, su inversión de luminosidad OKLCH para modo oscuro y su complementario a 180°.',
      howToTitle: 'Cómo invertir códigos de color',
      steps: [
        {
          title: 'Introduce o selecciona un color',
          desc: 'Escribe cualquier código HEX, RGB, HSL u OKLCH o usa el selector cromático.',
        },
        {
          title: 'Compara las tres fórmulas de inversión',
          desc: 'Visualiza el inverso matemático RGB, el inverso perceptual OKLCH y el tono complementario a 180°.',
        },
        {
          title: 'Copia o invierte una paleta CSS entera',
          desc: 'Copia los valores en un clic o pega tus variables CSS en el inversor masivo.',
        },
      ],
      featuresTitle: 'Tres modelos complementarios de inversión',
      features: [
        {
          title: 'Inverso matemático RGB',
          desc: 'Resta cada canal a 255 para obtener el negativo exacto del color.',
        },
        {
          title: 'Inverso de luminosidad OKLCH',
          desc: 'Invierte únicamente la claridad perceptual (1 − L) manteniendo el tono original, perfecto para temas oscuros.',
        },
        {
          title: 'Complementario a 180°',
          desc: 'Gira el tono medio círculo manteniendo la saturación y luminosidad.',
        },
      ],
      faqTitle: 'Preguntas sobre códigos de color',
      faqs: [
        {
          q: '¿En qué se diferencia el inverso RGB del inverso OKLCH?',
          a: 'El inverso RGB invierte brillo y tono a la vez. El inverso OKLCH solo invierte la luminosidad y conserva tu color de marca.',
        },
        {
          q: '¿Puedo invertir varias variables CSS a la vez?',
          a: 'Sí, pega cualquier lista de códigos HEX o reglas CSS en el bloque inferior para convertir toda la paleta.',
        },
      ],
    },
    contrast: {
      metaTitle: 'Comprobador de Contraste WCAG AA / AAA con Ajuste Automático',
      metaDescription: 'Verifica la relación de contraste WCAG 2.1 entre texto y fondo y corrige automáticamente colores en espacio OKLCH para alcanzar 4.5:1 o 7:1.',
      h1: 'Comprobador de contraste WCAG',
      subtitle: 'Mide la relación de contraste según WCAG 2.1 (AA y AAA) y corrige automáticamente pares inaccesibles sin perder el tono original.',
      howToTitle: 'Cómo comprobar y corregir el contraste',
      steps: [
        {
          title: 'Define texto y fondo',
          desc: 'Introduce los colores o intercámbialos e inviértelos en un clic para evaluar el modo oscuro.',
        },
        {
          title: 'Revisa los niveles AA y AAA',
          desc: 'Comprueba al instante si cumple 4.5:1 para texto normal, 3:1 para texto grande y 7:1 para AAA.',
        },
        {
          title: 'Corrige automáticamente en OKLCH',
          desc: 'Pulsa Ajustar a AA o AAA para encontrar la luminosidad accesible más cercana manteniendo el tono.',
        },
      ],
      featuresTitle: 'Accesibilidad precisa para interfaces reales',
      features: [
        {
          title: 'Fórmula oficial WCAG 2.1',
          desc: 'Linealiza sRGB con precisión IEC 61966-2-1 para calcular la luminancia relativa exacta.',
        },
        {
          title: 'Corrección automática respetando el tono',
          desc: 'Búsqueda binaria en OKLCH que ajusta solo lo necesario para aprobar AA o AAA.',
        },
        {
          title: 'Vista previa tipográfica real',
          desc: 'Evalúa títulos, párrafos y botones antes de aplicar los cambios a tu CSS.',
        },
      ],
      faqTitle: 'Preguntas sobre contraste WCAG',
      faqs: [
        {
          q: '¿Qué relación exige WCAG AA?',
          a: 'Al menos 4.5:1 para texto normal y 3:1 para texto grande (24px normal o 18.67px negrita) y elementos gráficos.',
        },
        {
          q: '¿Invertir dos colores mantiene siempre el mismo contraste?',
          a: 'No exactamente debido a la curva gamma de sRGB; siempre conviene verificar el par invertido aquí.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Simulador de Daltonismo Online | 8 Perfiles Visuales',
      metaDescription: 'Simula 8 perfiles de daltonismo y deficiencia visual cromática sobre tus imágenes, gráficos y capturas UI directamente en el navegador.',
      h1: 'Simulador de daltonismo',
      subtitle: 'Previsualiza imágenes, gráficos e interfaces en 8 perfiles de visión del color mediante matrices científicas lineales de Machado.',
      howToTitle: 'Cómo probar tus diseños para daltonismo',
      steps: [
        {
          title: 'Carga una captura o gráfico',
          desc: 'Arrastra cualquier PNG, JPG o WebP, o utiliza la carta de diagnóstico integrada.',
        },
        {
          title: 'Compara los 8 perfiles visuales',
          desc: 'Inspecciona Protanopía, Deuteranopía, Tritanopía, sus variantes anómalas y Acromatopsia.',
        },
        {
          title: 'Exporta la simulación en PNG',
          desc: 'Descarga la vista simulada para compartir en revisiones de diseño y auditorías de accesibilidad.',
        },
      ],
      featuresTitle: 'Simulación científica en RGB lineal',
      features: [
        {
          title: 'Matrices calibradas en luz lineal',
          desc: 'Convierte de sRGB a luz lineal antes de aplicar las matrices fisiológicas de Machado (2009).',
        },
        {
          title: 'Hoja de contacto con los 8 perfiles',
          desc: 'Detecta al instante conflictos entre rojo y verde en estados de error, gráficas y mapas.',
        },
        {
          title: 'Privacidad 100 % local',
          desc: 'Audita prototipos confidenciales sin enviarlos a ningún servidor.',
        },
      ],
      faqTitle: 'Preguntas sobre el simulador de daltonismo',
      faqs: [
        {
          q: '¿Cuál es el tipo de daltonismo más frecuente?',
          a: 'La deficiencia rojo-verde (deuteranomalía y deuteranopía) afecta aproximadamente a 1 de cada 12 hombres y 1 de cada 200 mujeres.',
        },
        {
          q: '¿Cómo mejorar un gráfico si dos colores se confunden?',
          a: 'Combina diferencias de luminosidad, patrones, etiquetas directas e iconos además del color.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacidad y Procesamiento Local | Color Invert',
      metaDescription: 'Color Invert procesa todas las imágenes y colores localmente en tu navegador usando HTML5 Canvas. Cero subidas y cero rastreo.',
      h1: 'Privacidad y procesamiento local',
      subtitle: 'Cada cálculo de píxeles y color ocurre dentro de tu navegador. Ningún archivo sale de tu dispositivo.',
      paragraphs: [
        'Color Invert funciona como una aplicación web estática. Al abrir o pegar una imagen, el navegador la lee en memoria local con la API File y procesa los píxeles mediante HTML5 Canvas 2D.',
        'Tus imágenes, negativos y paletas nunca se envían a ningún servidor ni servicio en la nube. Puedes verificarlo en la pestaña Red de las herramientas de desarrollo de tu navegador.',
        'Solo guardamos opcionalmente tu preferencia de tema claro/oscuro en localStorage. No usamos rastreadores publicitarios ni almacenamos archivos.',
      ],
    },
  },
};
