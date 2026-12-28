import type { LocaleCode } from './locales';
import type { ToolPageCopy } from './types';

export interface ExtraToolLocalePack {
  navSvg: string;
  navAfterimage: string;
  svg: ToolPageCopy;
  afterimage: ToolPageCopy;
}

export const EXTRA_TOOLS: Record<LocaleCode, ExtraToolLocalePack> = {
  en: {
    navSvg: 'SVG Inverter',
    navAfterimage: 'Afterimage Lab',
    svg: {
      metaTitle: 'Invert SVG Colors Online — Lossless Vector Tool',
      metaDescription: 'Invert SVG logos, icons, and vector diagrams in XML without rasterizing. Supports OKLCH dark mode, RGB invert, pure whiteout, and CSS Data URI.',
      h1: 'Vector SVG color inverter',
      subtitle: 'Invert logos, UI icons, and technical SVG diagrams directly in vector XML—preserving infinite sharpness with live swatch overrides and CSS Data URI export.',
      howToTitle: 'How to invert SVG vector colors cleanly',
      steps: [
        { title: 'Drop an .svg or paste SVG markup', desc: 'Upload any local .svg file or edit raw SVG XML directly in the browser without uploading to any server.' },
        { title: 'Pick OKLCH Dark Mode, RGB, or Pure White', desc: 'Flip dark text and backgrounds automatically while keeping accent colors legible, or convert any logo to crisp white.' },
        { title: 'Override individual swatches & export', desc: 'Click any detected vector color to tweak it manually, then download the lossless .svg or copy a CSS Data URI.' },
      ],
      featuresTitle: 'True vector inversion (no blurry PNG rasterization)',
      features: [
        { title: 'Zero rasterization loss', desc: 'Parses fill, stroke, stop-color, and inline CSS attributes via DOMParser so every Bezier curve stays infinitely sharp.' },
        { title: 'Live per-color override chips', desc: 'Every unique color in your SVG appears below the canvas—click any swatch to fine-tune brand accents before exporting.' },
        { title: 'Darkroom & light backdrop checker', desc: 'Preview transparent logos over obsidian dark, pure white, or optical checkerboard backgrounds immediately.' },
      ],
      faqTitle: 'SVG color inversion FAQ',
      faqs: [
        { q: 'Does this rasterize my SVG into a PNG?', a: 'No. Your output remains a 100% native vector .svg XML file with intact paths, viewBox, and sharp scaling at any resolution.' },
        { q: 'How do I turn a black SVG logo into white for dark mode?', a: 'Load your SVG and click Pure Whiteout—every fill and stroke becomes crisp #FFFFFF while preserving transparent regions.' },
      ],
    },
    afterimage: {
      metaTitle: 'Negative Afterimage Illusion Generator — Color Invert',
      metaDescription: 'Turn any photo into a 15-second negative afterimage optical illusion: stare at the inverted negative and watch a black-and-white photo bloom in color.',
      h1: 'Negative afterimage illusion lab',
      subtitle: 'Experience opponent-process color vision firsthand: stare at an oversaturated color negative for 15 seconds and watch a 100% grayscale photo glow in full vivid color.',
      howToTitle: 'How to trigger the negative color afterimage',
      steps: [
        { title: 'Choose a sample or drop any vivid photo', desc: 'Colorful skies, portraits, and landscapes create the strongest chromatic opponent adaptation in your retina.' },
        { title: 'Press Start and fixate on the center dot', desc: 'Keep your eyes steady on the black-and-white center dot for 15 seconds while your cone receptors adapt to the inverted colors.' },
        { title: 'Watch the grayscale image bloom in color', desc: 'When the countdown ends, the canvas swaps to a 100% monochrome photo—yet your brain paints it in vivid color for several seconds.' },
      ],
      featuresTitle: 'The visual neuroscience behind color inversion',
      features: [
        { title: 'Opponent-process retinal fatigue', desc: 'Staring at cyan fatigues blue/green cones; switching to neutral gray triggers an opposite red-orange signal—proving why inverted colors are biological complements.' },
        { title: 'Tunable opponent chroma boost', desc: 'Boost inverted chroma up to 240% to accelerate cone adaptation for crisp afterimages even in bright rooms.' },
        { title: 'Shareable 2-panel illusion poster export', desc: 'Download a side-by-side optical illusion PNG card with fixation dots and instructions ready to share.' },
      ],
      faqTitle: 'Negative afterimage FAQ',
      faqs: [
        { q: 'Is the second image really 100% black and white?', a: 'Yes! You can prove it immediately by looking slightly away from the center dot—the illusory color vanishes the instant your eyes shift.' },
        { q: 'Which photos work best for the Spanish Castle illusion?', a: 'Photos with large, bold patches of saturated color (skies, sunsets, bright clothing, color wheels) produce the clearest retinal afterimage.' },
      ],
    },
  },
  ru: {
    navSvg: 'SVG Инвертор',
    navAfterimage: 'Иллюзия послеобраза',
    svg: {
      metaTitle: 'Инвертор цветов SVG — Векторная тёмная тема онлайн',
      metaDescription: 'Инвертируйте цвета логотипов, иконок и схем SVG прямо в XML без растеризации. Режим OKLCH тёмной темы, полная RGB-инверсия, белый силуэт и экспорт CSS Data URI.',
      h1: 'Векторный SVG-инвертор цветов',
      subtitle: 'Инвертируйте логотипы, иконки и схемы прямо в векторном XML с сохранением идеальной чёткости, точечной заменой цветов и экспортом CSS Data URI.',
      howToTitle: 'Как инвертировать цвета SVG без потерь',
      steps: [
        { title: 'Загрузите .svg или вставьте код', desc: 'Перетащите локальный .svg файл или отредактируйте исходный XML-код прямо в браузере.' },
        { title: 'Выберите OKLCH, RGB или белый силуэт', desc: 'Адаптируйте логотип под тёмную тему с сохранением акцентов или перекрасьте в чистый белый за 1 клик.' },
        { title: 'Подправьте цвета и скачайте .SVG', desc: 'Кликните по любому найденному цвету для ручной замены и скачайте векторный файл или Data URI.' },
      ],
      featuresTitle: 'Настоящая векторная инверсия без размытия',
      features: [
        { title: 'Без растеризации в PNG', desc: 'Меняет атрибуты fill, stroke и stop-color прямо в DOM — кривые Безье остаются бесконечно чёткими.' },
        { title: 'Редактор найденных цветов SVG', desc: 'Все уникальные цвета файла выводятся под превью — можно точечно перекрасить любой элемент.' },
        { title: 'Проверка на тёмном и светлом фоне', desc: 'Мгновенно оценивайте прозрачные логотипы на тёмной, белой или шахматной подложке.' },
      ],
      faqTitle: 'Вопросы об инверсии SVG',
      faqs: [
        { q: 'Файл остаётся настоящим векторным SVG?', a: 'Да, инструмент переписывает цвета внутри XML и отдаёт чистый масштабируемый .svg без потери качества.' },
        { q: 'Как перекрасить чёрный логотип SVG в белый для тёмной темы?', a: 'Откройте файл и нажмите «В белый силуэт» — все заливки и обводки станут #FFFFFF.' },
      ],
    },
    afterimage: {
      metaTitle: 'Генератор оптической иллюзии послеобраза — Цвет из Ч/Б фото',
      metaDescription: 'Превратите любое фото в 15-секундную оптическую иллюзию негативного послеобраза (эффект Испанского замка): чёрно-белое фото оживает в цвете на ваших глазах.',
      h1: 'Лаборатория иллюзии послеобраза',
      subtitle: 'Проверьте физиологию инверсии на себе: смотрите 15 секунд в точку на негативе — и на 100% чёрно-белое фото вспыхнет яркими цветами прямо на сетчатке.',
      howToTitle: 'Как увидеть цвет на чёрно-белом фото',
      steps: [
        { title: 'Выберите пример или загрузите яркое фото', desc: 'Пейзажи с насыщенным небом, портреты и контрастные кадры дают самый сильный оптический эффект.' },
        { title: 'Запустите таймер и смотрите в центр', desc: 'Не отводите взгляд от центральной точки 15 секунд, пока колбочки сетчатки адаптируются к инвертированным цветам.' },
        { title: 'Наблюдайте цвет на Ч/Б снимке', desc: 'Когда кадр переключится на 100% чёрно-белый, мозг на несколько секунд «дорисует» реальные цвета.' },
      ],
      featuresTitle: 'Наука оппонентного цветового зрения',
      features: [
        { title: 'Адаптация колбочек сетчатки', desc: 'Усталость рецепторов к голубому на негативе рождает противоположный оранжевый сигнал на сером фоне.' },
        { title: 'Настройка усиления цвета', desc: 'Усиливайте насыщенность негатива до 240% для более быстрого и яркого эффекта.' },
        { title: 'Экспорт карточки-иллюзии в PNG', desc: 'Скачайте готовую двойную карточку «негатив + Ч/Б» с точками фиксации для отправки друзьям.' },
      ],
      faqTitle: 'Вопросы об иллюзии послеобраза',
      faqs: [
        { q: 'Вторая картинка правда на 100% чёрно-белая?', a: 'Да! Стоит чуть отвести взгляд в сторону от центральной точки — и цвета мгновенно исчезнут.' },
        { q: 'Какие фото лучше всего подходят для иллюзии?', a: 'Кадры с крупными яркими цветовыми пятнами: закаты, зелёная листва, яркие логотипы и портреты.' },
      ],
    },
  },
  es: {
    navSvg: 'Inversor SVG',
    navAfterimage: 'Ilusión Óptica',
    svg: {
      metaTitle: 'Invertir Colores SVG Online — Vector Modo Oscuro',
      metaDescription: 'Invierte logotipos e iconos SVG directamente en XML sin rasterizar. Modo oscuro OKLCH, inversión RGB, silueta blanca y copia CSS Data URI.',
      h1: 'Inversor vectorial de colores SVG',
      subtitle: 'Invierte logotipos, iconos y diagramas SVG en XML puro manteniendo nitidez infinita y edición individual de colores.',
      howToTitle: 'Cómo invertir colores de un archivo SVG',
      steps: [
        { title: 'Sube un .svg o pega el código', desc: 'Arrastra cualquier SVG o edita el XML directamente en tu navegador.' },
        { title: 'Elige OKLCH, RGB o Blanco puro', desc: 'Adapta iconos a modo oscuro respetando acentos o conviértelos a blanco puro.' },
        { title: 'Ajusta muestras y descarga .SVG', desc: 'Personaliza cada color detectado y descarga el SVG o copia su Data URI.' },
      ],
      featuresTitle: 'Inversión vectorial real sin desenfoque',
      features: [
        { title: 'Sin rasterización', desc: 'Modifica fill, stroke y stop-color en XML preservando cada curva vectorial.' },
        { title: 'Editor por color detectado', desc: 'Ajusta manualmente cualquier tono del archivo antes de exportar.' },
        { title: 'Fondos oscuro, claro y damero', desc: 'Comprueba al instante logotipos transparentes en cabeceras oscuras.' },
      ],
      faqTitle: 'Preguntas sobre inversión SVG',
      faqs: [
        { q: '¿Mi SVG se convierte en PNG?', a: 'No, el resultado sigue siendo un archivo vectorial .svg nativo y escalable.' },
        { q: '¿Cómo paso un logo SVG negro a blanco?', a: 'Carga tu SVG y pulsa Blanco puro para convertir todos los trazos a #FFFFFF.' },
      ],
    },
    afterimage: {
      metaTitle: 'Ilusión Óptica de Posimagen — Efecto Castillo Español',
      metaDescription: 'Convierte cualquier foto en una ilusión óptica de posimagen negativa de 15 segundos donde una foto en blanco y negro aparece a todo color.',
      h1: 'Laboratorio de ilusión de posimagen',
      subtitle: 'Fija la vista 15 segundos en el punto central del negativo invertido y observa cómo una fotografía 100 % blanco y negro cobra color vivo.',
      howToTitle: 'Cómo vivir la ilusión de color negativo',
      steps: [
        { title: 'Elige una foto colorida', desc: 'Paisajes, atardeceres y retratos intensos producen la adaptación más fuerte.' },
        { title: 'Fija la mirada 15 segundos', desc: 'No apartes la vista del punto central mientras tus conos retinianos se adaptan.' },
        { title: 'Observa el blanco y negro en color', desc: 'Al cambiar a escala de grises pura, tu cerebro pinta los colores reales durante segundos.' },
      ],
      featuresTitle: 'Neurociencia de la visión cromática oponente',
      features: [
        { title: 'Fatiga retiniana oponente', desc: 'Demuestra en vivo cómo el ojo humano procesa los pares de colores inversos.' },
        { title: 'Refuerzo de saturación ajustable', desc: 'Amplifica el negativo hasta el 240 % para una posimagen más nítida.' },
        { title: 'Tarjeta compartible en PNG', desc: 'Descarga la tarjeta doble con instrucciones y puntos de fijación.' },
      ],
      faqTitle: 'Preguntas sobre la ilusión de posimagen',
      faqs: [
        { q: '¿La imagen final es realmente 100 % blanco y negro?', a: 'Sí; basta desviar ligeramente la vista del punto para ver desaparecer el color.' },
        { q: '¿Qué fotos funcionan mejor?', a: 'Imágenes con grandes áreas de color saturado como cielos, mar y flores.' },
      ],
    },
  },
  fr: {
    navSvg: 'Inverseur SVG',
    navAfterimage: 'Illusion Optique',
    svg: {
      metaTitle: 'Inverser les Couleurs SVG en Ligne — Vecteur Mode Sombre',
      metaDescription: 'Inversez vos logos et icônes SVG directement en XML sans rastérisation : mode sombre OKLCH, inversion RVB, blanc pur et Data URI CSS.',
      h1: 'Inverseur vectoriel de couleurs SVG',
      subtitle: 'Inversez logos, icônes UI et schémas SVG directement en XML vectoriel sans aucune perte de netteté.',
      howToTitle: 'Inverser un SVG en trois étapes',
      steps: [
        { title: 'Importez un .svg ou collez le code', desc: 'Déposez votre fichier SVG local ou modifiez le balisage XML.' },
        { title: 'Choisissez OKLCH, RVB ou Blanc pur', desc: 'Adaptez vos icônes au mode sombre ou passez un logo noir en blanc pur.' },
        { title: 'Affinez et exportez le .SVG', desc: 'Modifiez chaque couleur détectée et téléchargez le vecteur ou le Data URI.' },
      ],
      featuresTitle: 'Inversion 100 % vectorielle',
      features: [
        { title: 'Zéro rastérisation', desc: 'Conserve toutes les courbes de Bézier et le viewBox intact.' },
        { title: 'Remplacement par couleur', desc: 'Cliquez sur n’importe quelle pastille détectée pour l’ajuster.' },
        { title: 'Aperçu sur fond sombre ou clair', desc: 'Testez instantanément la lisibilité sur thème sombre.' },
      ],
      faqTitle: 'FAQ inverseur SVG',
      faqs: [
        { q: 'Le fichier reste-t-il vectoriel ?', a: 'Oui, l’export produit un véritable fichier .svg XML redimensionnable à l’infini.' },
        { q: 'Comment passer un logo SVG noir en blanc ?', a: 'Sélectionnez simplement le mode Blanc pur en un clic.' },
      ],
    },
    afterimage: {
      metaTitle: 'Illusion d’Image Rémanente — Effet Château Espagnol',
      metaDescription: 'Transformez n’importe quelle photo en illusion optique de 15 secondes où une image 100 % noir et blanc apparaît en couleurs vives.',
      h1: 'Laboratoire d’illusion rémanente',
      subtitle: 'Fixez le point central du négatif pendant 15 secondes et regardez une photo 100 % noir et blanc s’illuminer en couleurs.',
      howToTitle: 'Comment tester l’illusion optique',
      steps: [
        { title: 'Choisissez une image vive', desc: 'Paysages et ciels saturés offrent le meilleur effet.' },
        { title: 'Fixez le point central 15 secondes', desc: 'Gardez le regard immobile pendant l’adaptation de vos cônes rétiniens.' },
        { title: 'Découvrez la couleur en N&B', desc: 'Votre cerveau projette les couleurs complémentaires sur la photo monochrome.' },
      ],
      featuresTitle: 'La science des couleurs complémentaires',
      features: [
        { title: 'Processus antagoniste rétinien', desc: 'Illustre directement le fonctionnement biologique des couleurs inverses.' },
        { title: 'Amplification chromatique', desc: 'Renforce le négatif jusqu’à 240 % pour un effet immédiat.' },
        { title: 'Export carte PNG partageable', desc: 'Téléchargez la double carte d’illusion prête à partager.' },
      ],
      faqTitle: 'FAQ illusion rémanente',
      faqs: [
        { q: 'La seconde photo est-elle vraiment noir et blanc ?', a: 'Oui à 100 %. Déplacez légèrement les yeux et la couleur disparaît instantanément.' },
        { q: 'Quelles photos marchent le mieux ?', a: 'Les images avec de grandes zones colorées et contrastées.' },
      ],
    },
  },
  de: {
    navSvg: 'SVG-Inverter',
    navAfterimage: 'Nachbild-Labor',
    svg: {
      metaTitle: 'SVG-Farben invertieren — Verlustfreier Dark Mode',
      metaDescription: 'Invertieren Sie SVG-Logos und Icons direkt im XML-Quelltext ohne Rasterung: OKLCH Dark Mode, RGB-Invertierung, Reinweiß und CSS Data URI.',
      h1: 'Vektor-SVG-Farbinverter',
      subtitle: 'Invertieren Sie Logos, UI-Icons und Diagramme direkt als scharfes XML-SVG mit Einzel-Farbkorrektur und Data-URI-Export.',
      howToTitle: 'SVG-Farben verlustfrei invertieren',
      steps: [
        { title: '.svg laden oder Code einfügen', desc: 'Datei lokal ablegen oder direkt im XML-Feld bearbeiten.' },
        { title: 'OKLCH, RGB oder Reinweiß wählen', desc: 'Perfekt für Dark-Mode-Icons oder weiße Logos auf dunklem Hintergrund.' },
        { title: 'Farben anpassen & .SVG laden', desc: 'Einzelne erkannte Farben per Klick ersetzen und als .svg speichern.' },
      ],
      featuresTitle: 'Echte Vektor-Invertierung',
      features: [
        { title: 'Keine Rasterung', desc: 'Alle Pfade und Kurven bleiben gestochen scharf.' },
        { title: 'Live-Farbchips', desc: 'Jede erkannte SVG-Farbe lässt sich gezielt überschreiben.' },
        { title: 'Dunkel- & Hell-Vorschau', desc: 'Prüfen Sie transparente Logos direkt auf dunklen Flächen.' },
      ],
      faqTitle: 'FAQ SVG-Inverter',
      faqs: [
        { q: 'Bleibt meine Datei eine echte Vektor-SVG?', a: 'Ja, alle Pfade bleiben unverändert als verlustfreies XML erhalten.' },
        { q: 'Wie färbe ich ein schwarzes Logo komplett weiß?', a: 'Wählen Sie mit einem Klick den Modus Reinweiß.' },
      ],
    },
    afterimage: {
      metaTitle: 'Negatives Nachbild — Optische Farbtäuschung (15s)',
      metaDescription: 'Verwandeln Sie jedes Foto in eine 15-Sekunden-Nachbild-Illusion: Starren Sie auf das Negativ und sehen Sie ein reines Schwarz-Weiß-Foto in Farbe.',
      h1: 'Nachbild-Illusions-Labor',
      subtitle: 'Fixieren Sie 15 Sekunden den Mittelpunkt des Farbnegativs und erleben Sie, wie ein 100 % Schwarz-Weiß-Foto farbig leuchtet.',
      howToTitle: 'So funktioniert die Farbtäuschung',
      steps: [
        { title: 'Farbenfrohes Foto wählen', desc: 'Landschaften mit kräftigem Himmel liefern den stärksten Effekt.' },
        { title: '15 Sekunden den Punkt fixieren', desc: 'Blick ruhig auf dem Mittelpunkt halten, während sich die Zapfen anpassen.' },
        { title: 'Schwarz-Weiß in Farbe sehen', desc: 'Beim Umschalten malt Ihre Netzhaut die echten Farben auf das Graubild.' },
      ],
      featuresTitle: 'Gegenfarbtheorie live erleben',
      features: [
        { title: 'Retinale Zapfen-Adaptation', desc: 'Zeigt unmittelbar, wie unser Auge komplementäre Negativfarben verarbeitet.' },
        { title: 'Einstellbare Farbverstärkung', desc: 'Bis 240 % für deutliche Nachbilder auch bei Tageslicht.' },
        { title: 'Teilbare PNG-Illusionskarte', desc: 'Laden Sie die Doppelkarte mit Anleitung herunter.' },
      ],
      faqTitle: 'FAQ Nachbild-Illusion',
      faqs: [
        { q: 'Ist das zweite Bild wirklich komplett Schwarz-Weiß?', a: 'Ja! Schauen Sie kurz zur Seite und alle Farben verschwinden sofort.' },
        { q: 'Welche Fotos eignen sich am besten?', a: 'Motive mit großen, gesättigten Farbflächen.' },
      ],
    },
  },
  pt: {
    navSvg: 'Inversor SVG',
    navAfterimage: 'Ilusão Óptica',
    svg: {
      metaTitle: 'Inverter Cores SVG Online — Vetor Modo Escuro sem Perdas',
      metaDescription: 'Inverta logotipos e ícones SVG direto no XML sem rasterizar: modo escuro OKLCH, inversão RGB, branco puro e exportação Data URI.',
      h1: 'Inversor vetorial de cores SVG',
      subtitle: 'Inverta logotipos, ícones e diagramas direto no XML vetorial preservando nitidez infinita e ajuste por cor.',
      howToTitle: 'Como inverter cores SVG',
      steps: [
        { title: 'Carregue um .svg ou cole o código', desc: 'Arraste seu arquivo SVG ou edite o XML localmente.' },
        { title: 'Escolha OKLCH, RGB ou Branco puro', desc: 'Adapte ativos para modo escuro mantendo as cores de destaque.' },
        { title: 'Ajuste cores e baixe o .SVG', desc: 'Personalize qualquer cor detectada e exporte em SVG ou Data URI.' },
      ],
      featuresTitle: 'Inversão vetorial pura',
      features: [
        { title: 'Zero rasterização', desc: 'Mantém todas as curvas vetoriais perfeitamente nítidas.' },
        { title: 'Edição por cor detectada', desc: 'Clique em qualquer amostra encontrada para substituir.' },
        { title: 'Prévia em fundo escuro e claro', desc: 'Teste logos transparentes instantaneamente.' },
      ],
      faqTitle: 'FAQ inversor SVG',
      faqs: [
        { q: 'O arquivo continua sendo um SVG vetorial?', a: 'Sim, todo o processamento é feito no XML vetorial original.' },
        { q: 'Como transformar um logo SVG preto em branco?', a: 'Clique no modo Branco puro para converter tudo em #FFFFFF.' },
      ],
    },
    afterimage: {
      metaTitle: 'Gerador de Ilusão de Pós-Imagem Negativa — Castelo Espanhol',
      metaDescription: 'Transforme qualquer foto em uma ilusão óptica de 15 segundos onde uma imagem 100% preto e branco aparece em cores vivas.',
      h1: 'Laboratório de ilusão de pós-imagem',
      subtitle: 'Olhe por 15 segundos para o ponto central do negativo e veja uma foto 100% preto e branco ganhar cores reais.',
      howToTitle: 'Como testar a ilusão óptica',
      steps: [
        { title: 'Escolha uma foto colorida', desc: 'Paisagens e cores saturadas geram o efeito mais intenso.' },
        { title: 'Fixe o olhar por 15 segundos', desc: 'Não mova os olhos do ponto central durante a contagem.' },
        { title: 'Veja o P&B ganhar cor', desc: 'Quando trocar para cinza puro, sua retina pintará a foto em cores vivas.' },
      ],
      featuresTitle: 'Ciência da visão de cores oponentes',
      features: [
        { title: 'Adaptação dos cones da retina', desc: 'Mostra na prática como o cérebro calcula cores inversas.' },
        { title: 'Reforço cromático ajustável', desc: 'Aumente a saturação negativa até 240%.' },
        { title: 'Cartão PNG compartilhável', desc: 'Baixe a imagem dupla com instruções prontas.' },
      ],
      faqTitle: 'FAQ ilusão de pós-imagem',
      faqs: [
        { q: 'A segunda imagem é realmente 100% P&B?', a: 'Sim! Desvie o olhar do ponto central e as cores somem na hora.' },
        { q: 'Quais fotos funcionam melhor?', a: 'Fotos com grandes áreas de cor vibrante.' },
      ],
    },
  },
  ja: {
    navSvg: 'SVG反転',
    navAfterimage: '残像錯視ラボ',
    svg: {
      metaTitle: 'SVGカラー反転ツール — ベクターのままダークモード変換',
      metaDescription: 'SVGロゴやアイコンをラスタライズせずXMLのまま色反転。OKLCHダークモード反転、RGB反転、純白化、CSS Data URIコピーに対応。',
      h1: 'ベクターSVGカラー反転',
      subtitle: 'ロゴやUIアイコンをベクターXMLのまま劣化なく反転。個別カラーの上書きやCSS Data URI書き出しに対応。',
      howToTitle: 'SVGカラー反転の手順',
      steps: [
        { title: '.svgを読み込むかコードを貼り付け', desc: 'ローカルSVGをドロップまたはXMLを直接編集します。' },
        { title: 'OKLCH・RGB・純白モードを選択', desc: 'ダークモード対応や白ロゴ化をワンクリックで行えます。' },
        { title: '個別微調整して.SVGを保存', desc: '検出色をクリックして上書きし、ベクターのまま保存できます。' },
      ],
      featuresTitle: '劣化ゼロのベクター処理',
      features: [
        { title: 'ラスタライズなし', desc: 'fill / stroke属性をXML上で直接変換し無限の解像度を維持。' },
        { title: '検出色ごとの上書き', desc: 'SVG内の全カラーをチップ表示し自由に差し替え可能。' },
        { title: '明暗背景プレビュー', desc: 'ダーク背景での視認性をその場で確認できます。' },
      ],
      faqTitle: 'SVG反転のFAQ',
      faqs: [
        { q: 'PNGに変換されてぼやけませんか？', a: 'いいえ、100%ネイティブなベクター.svgファイルのまま出力されます。' },
        { q: '黒いSVGロゴを白にするには？', a: '「純白モノクロ化」モードを選ぶだけで全パスが#FFFFFFになります。' },
      ],
    },
    afterimage: {
      metaTitle: '補色残像・光学錯視ジェネレーター（スパニッシュキャッスル効果）',
      metaDescription: '好きな写真を15秒の補色残像錯視テストに変換。反転ネガを見つめた直後、100%白黒の写真が鮮やかなカラーに見えます。',
      h1: '補色残像・錯視ラボ',
      subtitle: '反転ネガの中央点を15秒見つめるだけで、100%白黒の写真が鮮やかなカラーに見える網膜残像を体験できます。',
      howToTitle: '補色残像の体験手順',
      steps: [
        { title: '鮮やかな写真を選択', desc: '空や風景、鮮やかな配色の写真で強い効果が出ます。' },
        { title: '開始して中央の点を15秒注視', desc: '目を動かさず一点を見つめると錐体細胞が補色へ順応します。' },
        { title: '白黒写真がカラーに変化', desc: '切り替え直後、純粋なモノクロ画像が脳内で鮮やかに着色されます。' },
      ],
      featuresTitle: '反対色過程の視覚科学',
      features: [
        { title: '網膜の反対色順応', desc: '補色反転が人間の視覚生理と直結していることを体感できます。' },
        { title: '補色彩度ブースト', desc: '最大240%まで強調し明るい部屋でも鮮明な残像を誘発。' },
        { title: '共有用錯視カードPNG', desc: '左右並列の体験カードを1クリックで書き出せます。' },
      ],
      faqTitle: '残像錯視のFAQ',
      faqs: [
        { q: '切り替わった画像は本当に白黒ですか？', a: 'はい、視線を点から外すと瞬時に白黒へ戻ることで確認できます。' },
        { q: 'どんな写真が向いていますか？', a: '空や夕焼けなど大きく鮮やかな色面を持つ写真が最適です。' },
      ],
    },
  },
  ko: {
    navSvg: 'SVG 반전',
    navAfterimage: '잔상 착시 랩',
    svg: {
      metaTitle: 'SVG 색상 반전기 — 무손실 벡터 다크 모드 변환',
      metaDescription: 'SVG 로고와 아이콘을 래스터화 없이 XML에서 직접 반전합니다. OKLCH 다크 모드, RGB 반전, 순백 변환 및 CSS Data URI 지원.',
      h1: '벡터 SVG 색상 반전기',
      subtitle: '로고, UI 아이콘, 다이어그램을 손실 없는 벡터 XML로 반전하고 개별 색상 수정 및 Data URI 복사를 지원합니다.',
      howToTitle: 'SVG 색상 반전 3단계',
      steps: [
        { title: '.svg 파일 업로드 또는 코드 붙여넣기', desc: '로컬 SVG를 드롭하거나 XML 코드를 직접 편집하세요.' },
        { title: 'OKLCH, RGB 또는 순백 모드 선택', desc: '다크 모드용 아이콘이나 흰색 로고로 한 번에 변환합니다.' },
        { title: '색상 미세 조정 후 .SVG 저장', desc: '감지된 색상을 개별 수정하고 무손실 벡터로 다운로드하세요.' },
      ],
      featuresTitle: '선명한 순수 벡터 처리',
      features: [
        { title: '래스터화 없음', desc: '모든 경로와 곡선이 무한 해상도로 유지됩니다.' },
        { title: '감지 색상 개별 편집', desc: '추출된 스와치를 클릭해 원하는 색으로 덮어쓸 수 있습니다.' },
        { title: '다크/라이트 배경 미리보기', desc: '어두운 헤더에서의 가독성을 즉시 확인하세요.' },
      ],
      faqTitle: 'SVG 반전 FAQ',
      faqs: [
        { q: 'PNG로 변환되나요?', a: '아니요, 원본 해상도를 유지하는 순수 .svg 벡터 파일로 저장됩니다.' },
        { q: '검은색 로고를 흰색으로 바꾸려면?', a: '순백색 변환 버튼을 누르면 모든 선과 면이 #FFFFFF로 바뀝니다.' },
      ],
    },
    afterimage: {
      metaTitle: '보색 잔상 착시 생성기 — 스페인 성 착시 효과',
      metaDescription: '원하는 사진을 15초 보색 잔상 착시로 만들어 보세요. 반전 네거티브를 응시하면 100% 흑백 사진이 선명한 컬러로 보입니다.',
      h1: '보색 잔상 착시 연구실',
      subtitle: '반전된 네거티브의 중앙 점을 15초 동안 응시하면 100% 흑백 사진이 생생한 컬러로 피어나는 시각 과학을 체험하세요.',
      howToTitle: '잔상 착시 체험 방법',
      steps: [
        { title: '선명한 사진 선택', desc: '하늘이나 풍경 등 색채가 풍부한 사진이 가장 효과적입니다.' },
        { title: '시작 후 중앙 점 15초 응시', desc: '눈을 움직이지 말고 점을 바라보며 원추세포를 순응시키세요.' },
        { title: '흑백 사진이 컬러로 변신', desc: '흑백 전환 직후 몇 초간 뇌가 실제 색상을 입혀 보여줍니다.' },
      ],
      featuresTitle: '반대색 시각 원리 체험',
      features: [
        { title: '망막 보색 순응', desc: '색상 반전이 인간 시각의 생물학적 보색임을 직접 체험합니다.' },
        { title: '채도 부스트 조절', desc: '최대 240%까지 높여 더 선명한 잔상을 유도합니다.' },
        { title: '공유용 착시 카드 저장', desc: '안내 문구가 포함된 2분할 PNG 카드를 다운로드하세요.' },
      ],
      faqTitle: '잔상 착시 FAQ',
      faqs: [
        { q: '전환된 사진이 정말 100% 흑백인가요?', a: '네, 시선을 점에서 살짝 옮기면 즉시 흑백으로 돌아오는 것을 볼 수 있습니다.' },
        { q: '어떤 사진이 가장 잘 되나요?', a: '넓고 선명한 색 영역이 있는 풍경과 노을 사진이 좋습니다.' },
      ],
    },
  },
  zh: {
    navSvg: 'SVG 矢量反色',
    navAfterimage: '视觉错觉实验',
    svg: {
      metaTitle: '在线 SVG 矢量反色工具 — 无损暗黑模式图标转换',
      metaDescription: '直接在 XML 中反转 SVG 标志、图标和矢量图颜色，绝不栅格化失真。支持 OKLCH 暗黑模式、RGB 反色、纯白剪影及 CSS Data URI 导出。',
      h1: 'SVG 矢量颜色反转器',
      subtitle: '直接在矢量 XML 中反转 Logo、UI 图标和示意图，保留无限放大清晰度，并支持单色微调与 Data URI 一键复制。',
      howToTitle: '三步无损反转 SVG 颜色',
      steps: [
        { title: '拖入 .svg 文件或粘贴源码', desc: '在浏览器本地直接解析 XML，零上传。' },
        { title: '选择 OKLCH 暗黑、RGB 或纯白模式', desc: '一键将黑色图标转为暗黑主题或纯白 Logo。' },
        { title: '单独微调色块并导出 .SVG', desc: '点击下方任意识别出的颜色即可自定义替换并导出矢量文件。' },
      ],
      featuresTitle: '真正的无损矢量反色',
      features: [
        { title: '零栅格化模糊', desc: '直接改写 fill、stroke 与 stop-color 属性，路径永远锐利。' },
        { title: '逐色微调面板', desc: '自动提取 SVG 内全部唯一颜色并支持单独覆盖。' },
        { title: '深浅背景实时预览', desc: '在暗房、纯白和棋盘格背景间一键切换验证效果。' },
      ],
      faqTitle: 'SVG 反色常见问题',
      faqs: [
        { q: '导出的文件还会是矢量 SVG 吗？', a: '是的，输出保持 100% 原生 .svg XML 矢量格式。' },
        { q: '如何一键把黑色 SVG Logo 变白？', a: '选择“纯白剪影”模式即可将所有填充与描边转为 #FFFFFF。' },
      ],
    },
    afterimage: {
      metaTitle: '负片后像视觉错觉生成器 — 西班牙城堡彩色错觉',
      metaDescription: '把任意照片变成 15 秒负片补色视觉错觉：盯住反色负片中心点后，100% 黑白照片会在你眼中呈现出鲜艳色彩。',
      h1: '负片后像视觉错觉实验室',
      subtitle: '亲眼体验人眼拮抗色觉原理：紧盯反色负片中心圆点 15 秒，让一张 100% 黑白照片在视野中绽放鲜艳色彩。',
      howToTitle: '如何触发彩色后像错觉',
      steps: [
        { title: '选择示例或上传鲜艳照片', desc: '蓝天、日落与色彩饱和的画面效果最震撼。' },
        { title: '点击开始并紧盯中心圆点 15 秒', desc: '保持视线不动，让视网膜视锥细胞对反色产生适应。' },
        { title: '见证黑白照瞬间变彩色', desc: '倒计时结束后画面切换为纯黑白，但你的大脑会为它染上真实色彩。' },
      ],
      featuresTitle: '颜色反转背后的视觉神经科学',
      features: [
        { title: '视网膜拮抗色适应', desc: '直观演示为何反色正是人类视觉系统的生理互补色。' },
        { title: '可调补色饱和度增强', desc: '最高 240% 增强负片彩度，在明亮环境下也能触发清晰后像。' },
        { title: '导出可分享的双格错觉图', desc: '一键生成带注视点和说明的 PNG 错觉卡片发给朋友体验。' },
      ],
      faqTitle: '视觉错觉常见问题',
      faqs: [
        { q: '切换后的照片真的是 100% 黑白吗？', a: '是的！只要稍微把目光移开中心点，彩色错觉就会立刻消失。' },
        { q: '哪些照片效果最好？', a: '具有大面积鲜艳色块的风景、晚霞和色轮图像效果最强。' },
      ],
    },
  },
  it: {
    navSvg: 'Inverti SVG',
    navAfterimage: 'Illusione Ottica',
    svg: {
      metaTitle: 'Inverti Colori SVG — Vettoriale Dark Mode Online',
      metaDescription: 'Inverti loghi e icone SVG direttamente in XML senza rasterizzare: Dark Mode OKLCH, inversione RGB, bianco puro e copia CSS Data URI.',
      h1: 'Invertitore vettoriale SVG',
      subtitle: 'Inverti loghi, icone UI e diagrammi direttamente in XML vettoriale mantenendo nitidezza infinita.',
      howToTitle: 'Come invertire un file SVG',
      steps: [
        { title: 'Carica un .svg o incolla il codice', desc: 'Trascina un file locale o modifica il codice XML nel browser.' },
        { title: 'Scegli OKLCH, RGB o Bianco puro', desc: 'Adatta loghi alla dark mode o convertili in bianco puro in un clic.' },
        { title: 'Rifinisci i colori ed esporta .SVG', desc: 'Sovrascrivi i singoli colori rilevati e scarica il vettore o Data URI.' },
      ],
      featuresTitle: 'Inversione 100% vettoriale',
      features: [
        { title: 'Zero rasterizzazione', desc: 'Curve e tracciati restano sempre perfettamente nitidi.' },
        { title: 'Modifica per singolo colore', desc: 'Clicca su qualsiasi colore rilevato per personalizzarlo.' },
        { title: 'Sfondo scuro, chiaro o scacchiera', desc: 'Verifica subito la resa su header scuri.' },
      ],
      faqTitle: 'FAQ invertitore SVG',
      faqs: [
        { q: 'Il file resta un vero SVG vettoriale?', a: 'Sì, l’output rimane un file XML .svg nativo scalabile all’infinito.' },
        { q: 'Come rendere bianco un logo SVG nero?', a: 'Seleziona la modalità Bianco puro con un solo clic.' },
      ],
    },
    afterimage: {
      metaTitle: 'Illusione Ottica Post-Immagine — Castello Spagnolo',
      metaDescription: 'Trasforma qualsiasi foto in un’illusione ottica di 15 secondi in cui un’immagine 100% in bianco e nero appare a colori vividi.',
      h1: 'Laboratorio illusione post-immagine',
      subtitle: 'Fissa il punto centrale del negativo per 15 secondi e osserva una foto 100% bianco e nero accendersi di colori reali.',
      howToTitle: 'Come provare l’illusione ottica',
      steps: [
        { title: 'Scegli una foto vivace', desc: 'Paesaggi e tramonti saturi creano l’effetto più intenso.' },
        { title: 'Fissa il punto centrale 15 secondi', desc: 'Tieni lo sguardo fermo mentre i coni della retina si adattano.' },
        { title: 'Guarda il B/N diventare a colori', desc: 'Al cambio su scala di grigi pura, il cervello dipinge i colori naturali.' },
      ],
      featuresTitle: 'La scienza dei colori opponenti',
      features: [
        { title: 'Adattamento retinico', desc: 'Dimostra dal vivo il legame biologico tra colori inversi e percezione.' },
        { title: 'Spinta cromatica regolabile', desc: 'Amplifica il negativo fino al 240% per un effetto immediato.' },
        { title: 'Scheda PNG condivisibile', desc: 'Scarica la doppia immagine pronta da condividere.' },
      ],
      faqTitle: 'FAQ illusione post-immagine',
      faqs: [
        { q: 'La seconda foto è davvero al 100% bianco e nero?', a: 'Sì: sposta leggermente lo sguardo dal punto e i colori svaniscono subito.' },
        { q: 'Quali foto funzionano meglio?', a: 'Immagini con ampie aree di colore saturo.' },
      ],
    },
  },
};
