import type { TranslationDict } from '../types';

export const pt: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'Estúdio local no navegador para inverter imagens, negativos e códigos de cor.',
  nav: {
    imageInvert: 'Inverter Imagem',
    batchInvert: 'Em Lote',
    filmNegative: 'Negativo',
    colorCode: 'Códigos HEX',
    contrast: 'Contraste',
    cvd: 'Daltonismo',
    guides: 'Guias',
    privacy: 'Privacidade',
    themeToggle: 'Alternar tema escuro',
    languageLabel: 'Idioma',
    menu: 'Menu',
  },
  footer: {
    toolsHeading: 'Ferramentas',
    formatsHeading: 'Formatos e usos',
    resourcesHeading: 'Recursos',
    privacyNote: 'Processamento 100% local via Canvas. Seus arquivos nunca saem do dispositivo.',
    copyright: 'Color Invert. Ferramentas gratuitas de cor e imagem.',
  },
  ui: {
    uploadTitle: 'Arraste uma imagem, clique ou cole (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — processamento local',
    samplesLabel: 'Testar exemplo:',
    samplePhoto: 'Paisagem',
    sampleUi: 'UI Modo Escuro',
    sampleFilm: 'Filme 35mm',
    sampleDiagram: 'Planta técnica',
    viewSplit: 'Dividido',
    viewSide: 'Lado a lado',
    viewAfter: 'Invertida',
    viewBefore: 'Original',
    beforeLabel: 'Original',
    afterLabel: 'Invertida',
    modeLabel: 'Modo de inversão',
    modeRgb: 'RGB completo',
    modeHue: 'Preservar matiz',
    modeGrayscale: 'Tons de cinza',
    modeFilmC41: 'Filme C-41',
    modeFilmBw: 'Filme P&B',
    strengthLabel: 'Intensidade',
    brightnessLabel: 'Brilho',
    contrastLabel: 'Contraste',
    saturationLabel: 'Saturação',
    temperatureLabel: 'Temperatura',
    tintLabel: 'Tonalidade',
    channelsLabel: 'Canais e opções',
    preserveAlpha: 'Preservar transparência',
    autoContrast: 'Autocontraste',
    exportFormat: 'Formato de exportação',
    qualityLabel: 'Qualidade',
    downloadBtn: 'Baixar imagem invertida',
    copyImageBtn: 'Copiar imagem',
    copiedLabel: 'Copiado',
    resetBtn: 'Redefinir',
    pixelPrompt: 'Passe o cursor sobre a imagem para inspecionar pixels originais e invertidos',
    batchAddBtn: 'Adicionar imagens (até 50)',
    batchEmpty: 'Arraste até 50 imagens aqui ou clique para selecionar. Tudo é invertido localmente.',
    batchLimitNote: 'Suporta PNG, JPG, WebP, AVIF, GIF e BMP sem enviar para servidores.',
    batchDownloadZip: 'Baixar tudo em ZIP',
    batchClear: 'Limpar fila',
    batchTogglePreview: 'Original / Invertida',
    colorInputLabel: 'Digite uma cor HEX, RGB, HSL ou OKLCH',
    colorRandomBtn: 'Cor aleatória',
    colorOriginal: 'Cor original',
    colorRgbInverse: 'Inverso matemático RGB',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'Inverso de luminosidade OKLCH',
    colorOklchSub: 'Inverte L → 1 − L preservando o matiz',
    colorHueComplement: 'Complementar 180°',
    colorHueSub: 'Matiz oposto no círculo cromático',
    copyBtn: 'Copiar',
    bulkTitle: 'Inversor em massa de paletas HEX e CSS',
    bulkHint: 'Cole códigos HEX ou variáveis CSS (um por linha) para inverter toda a paleta.',
    bulkBtn: 'Inverter paleta',
    fgLabel: 'Primeiro plano (texto)',
    bgLabel: 'Fundo',
    swapBtn: 'Trocar',
    invertPairBtn: 'Inverter par',
    autoFixAA: 'Ajustar para AA (4.5:1)',
    autoFixAAA: 'Ajustar para AAA (7:1)',
    contrastRatioLabel: 'Razão de contraste WCAG 2.1',
    passLabel: 'Aprovado',
    failLabel: 'Reprovado',
    aaNormal: 'AA Texto normal (4.5:1)',
    aaLarge: 'AA Texto grande e UI (3:1)',
    aaaNormal: 'AAA Texto normal (7:1)',
    aaaLarge: 'AAA Texto grande (4.5:1)',
    specimenHeading: 'Contraste óptico legível em temas claros e escuros',
    specimenBody: 'Verifique textos, rótulos e botões nos limites de luminância WCAG 2.1 antes de publicar.',
    specimenButton: 'Ação principal',
    cvdProfileLabel: 'Perfil de visão',
    cvdMatrixTitle: 'Comparar todos os 8 perfis visuais',
    cvdDownloadBtn: 'Baixar PNG simulado',
    relatedToolsTitle: 'Mais ferramentas locais de cor',
    homeCrumb: 'Início',
  },
  pages: {
    home: {
      metaTitle: 'Inverter Cores de Imagem Online — Grátis e 100% Privado',
      metaDescription: 'Inverta cores de imagens PNG, JPG e WebP, converta negativos de filme ou transforme capturas em modo escuro no navegador sem enviar arquivos.',
      h1: 'Inverter cores de imagem online',
      subtitle: 'Inverta fotos, capturas de tela, PNGs transparentes e negativos diretamente no navegador com HTML5 Canvas. Sem upload e sem marca d’água.',
      howToTitle: 'Como inverter cores de uma imagem em três passos',
      steps: [
        {
          title: 'Carregue ou cole qualquer imagem',
          desc: 'Arraste PNG, JPG, WebP, AVIF, GIF, BMP ou SVG, cole com Ctrl+V ou teste um exemplo pronto.',
        },
        {
          title: 'Escolha o método de inversão',
          desc: 'Use RGB completo (255 − C), Preservar matiz para modo escuro, Tons de cinza ou Filme C-41.',
        },
        {
          title: 'Compare e baixe sem perdas',
          desc: 'Arraste o divisor comparativo, mantenha a transparência PNG e salve em PNG, JPG ou WebP.',
        },
      ],
      featuresTitle: 'Matemática de cores precisa e privacidade total',
      features: [
        {
          title: 'Zero uploads para servidores',
          desc: 'Cada pixel é processado dentro da aba do seu navegador via Canvas ImageData.',
        },
        {
          title: 'Modo escuro preservando os matizes',
          desc: 'Inverte apenas a luminosidade para manter botões, gráficos e cores de marca reconhecíveis.',
        },
        {
          title: 'Controle por canal R, G, B e alfa',
          desc: 'Ative canais individualmente, ajuste a força de 0% a 100% e preserve fundos transparentes.',
        },
      ],
      faqTitle: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Como funciona a inversão de cores online?',
          a: 'No modo RGB completo, cada canal é subtraído de 255 (R′ = 255 − R, G′ = 255 − G, B′ = 255 − B). No modo Preservar matiz, apenas a luminosidade é invertida.',
        },
        {
          q: 'Minhas fotos são enviadas para algum servidor?',
          a: 'Não. Todo o processamento ocorre localmente no navegador usando JavaScript e HTML5 Canvas.',
        },
        {
          q: 'Inverter um PNG mantém o fundo transparente?',
          a: 'Sim. A opção Preservar transparência vem ativada por padrão para PNG e WebP.',
        },
        {
          q: 'Qual modo usar para transformar documentos em modo escuro?',
          a: 'Use Preservar matiz para capturas coloridas e Tons de cinza para textos, partituras e desenhos técnicos.',
        },
      ],
    },
    batch: {
      metaTitle: 'Inverter Imagens em Lote Online — Até 50 Fotos em ZIP',
      metaDescription: 'Inverta as cores de até 50 imagens PNG, JPG ou WebP ao mesmo tempo no navegador e baixe tudo em um único arquivo ZIP.',
      h1: 'Inversor de imagens em lote',
      subtitle: 'Processe até 50 fotos, ícones ou documentos simultaneamente no navegador e baixe tudo em um único ZIP.',
      howToTitle: 'Como inverter várias imagens de uma vez',
      steps: [
        {
          title: 'Adicione até 50 arquivos',
          desc: 'Arraste ou selecione vários arquivos PNG, JPG, WebP, AVIF ou BMP.',
        },
        {
          title: 'Configure o modo global',
          desc: 'Escolha o modo de inversão, intensidade, formato e qualidade de saída.',
        },
        {
          title: 'Baixe individualmente ou em ZIP',
          desc: 'Visualize antes/depois e gere um arquivo ZIP local instantaneamente.',
        },
      ],
      featuresTitle: 'Processamento em lote rápido e privado',
      features: [
        {
          title: 'Sem filas de upload',
          desc: 'O processamento roda direto na sua CPU sem depender da velocidade de upload.',
        },
        {
          title: 'Empacotamento ZIP em memória',
          desc: 'Cria o arquivo ZIP localmente com sufixo -inverted pronto para uso.',
        },
        {
          title: 'Padronização total',
          desc: 'Aplique o mesmo perfil de cor a pacotes de ícones, slides ou rolos de filme.',
        },
      ],
      faqTitle: 'Perguntas sobre inversão em lote',
      faqs: [
        {
          q: 'Quantas imagens posso processar por vez?',
          a: 'Até 50 imagens por lote diretamente no navegador.',
        },
        {
          q: 'O download em ZIP precisa de servidor?',
          a: 'Não. O ZIP é montado localmente na memória do navegador.',
        },
      ],
    },
    film: {
      metaTitle: 'Conversor de Negativo de Filme para Positivo — Filme C-41',
      metaDescription: 'Converta scans de negativos 35mm coloridos e P&B em positivos naturais com remoção automática da máscara laranja C-41.',
      h1: 'Conversor de negativo de filme',
      subtitle: 'Transforme negativos 35mm e médio formato em positivos equilibrados removendo automaticamente a máscara laranja C-41.',
      howToTitle: 'Como converter negativos em positivos',
      steps: [
        {
          title: 'Carregue um scan ou foto com luz de fundo',
          desc: 'Abra seu negativo digitalizado ou teste com o negativo 35mm C-41 incluso.',
        },
        {
          title: 'Remova a máscara laranja automaticamente',
          desc: 'O modo Filme C-41 normaliza cada canal RGB antes da inversão para eliminar o tom azulado.',
        },
        {
          title: 'Ajuste temperatura e exporte',
          desc: 'Refine temperatura, tonalidade, brilho e contraste e salve em PNG ou JPG.',
        },
      ],
      featuresTitle: 'Revelação digital no navegador',
      features: [
        {
          title: 'Normalização por canal RGB',
          desc: 'Ajusta pontos preto e branco separadamente para cancelar a base laranja.',
        },
        {
          title: 'Predefinições C-41 e P&B',
          desc: 'Perfis dedicados para filmes coloridos e monocromáticos.',
        },
        {
          title: 'Ajuste fino de temperatura e matiz',
          desc: 'Corrija desvios de iluminação de mesas de luz LED ou telas.',
        },
      ],
      faqTitle: 'FAQ de negativos',
      faqs: [
        {
          q: 'Por que uma inversão simples deixa negativos coloridos azulados?',
          a: 'Negativos C-41 possuem uma máscara base laranja cujo inverso direto é ciano. Normalizar cada canal antes de inverter resolve isso.',
        },
        {
          q: 'Devo recortar as bordas do filme antes?',
          a: 'Recortar as bordas melhora a precisão do histograma, embora nosso algoritmo já ignore pequenas margens.',
        },
      ],
    },
    colorCode: {
      metaTitle: 'Inversor de Código de Cor — HEX, RGB, HSL e OKLCH',
      metaDescription: 'Inverta códigos HEX, RGB, HSL ou OKLCH na hora. Veja o inverso RGB (255 - C), luminosidade OKLCH para modo escuro e cor complementar 180°.',
      h1: 'Inversor de códigos de cor',
      subtitle: 'Digite qualquer valor HEX, RGB, HSL ou OKLCH para obter o inverso RGB, o inverso de luminosidade OKLCH e a cor complementar a 180°.',
      howToTitle: 'Três formas de inverter uma cor',
      steps: [
        {
          title: 'Digite ou escolha uma cor',
          desc: 'Informe HEX, RGB, HSL ou OKLCH ou use o seletor visual.',
        },
        {
          title: 'Compare os três resultados',
          desc: 'Analise lado a lado o inverso RGB, o inverso perceptual OKLCH e o complementar 180°.',
        },
        {
          title: 'Copie ou inverta uma paleta CSS',
          desc: 'Copie os códigos em um clique ou cole várias variáveis CSS no inversor em massa.',
        },
      ],
      featuresTitle: 'Escolha o modelo ideal',
      features: [
        {
          title: 'Inverso RGB (255 − C)',
          desc: 'Subtrai cada canal de 255 para obter o negativo exato.',
        },
        {
          title: 'Inverso OKLCH (1 − L)',
          desc: 'Inverte apenas a luminosidade preservando o matiz para criar temas escuros.',
        },
        {
          title: 'Complementar a 180°',
          desc: 'Gira o matiz em 180° mantendo a luminosidade original.',
        },
      ],
      faqTitle: 'FAQ de códigos de cor',
      faqs: [
        {
          q: 'Qual a diferença entre inverso RGB e OKLCH?',
          a: 'O inverso RGB muda brilho e matiz; o OKLCH inverte somente a luminosidade mantendo a cor da marca.',
        },
        {
          q: 'Posso inverter várias variáveis CSS juntas?',
          a: 'Sim, cole sua lista de códigos HEX ou variáveis CSS no campo de paleta em massa.',
        },
      ],
    },
    contrast: {
      metaTitle: 'Verificador de Contraste WCAG AA / AAA (OKLCH)',
      metaDescription: 'Verifique taxas de contraste WCAG 2.1 AA e AAA em tempo real e corrija cores automaticamente em OKLCH para atingir 4.5:1 ou 7:1.',
      h1: 'Verificador de contraste WCAG',
      subtitle: 'Meça o contraste entre texto e fundo conforme WCAG 2.1 e corrija pares reprovados em OKLCH sem perder o matiz.',
      howToTitle: 'Como validar e corrigir o contraste',
      steps: [
        {
          title: 'Defina texto e fundo',
          desc: 'Informe as cores, troque ou inverta o par em um clique.',
        },
        {
          title: 'Verifique AA e AAA',
          desc: 'Confira imediatamente os critérios 4.5:1, 3:1 e 7:1.',
        },
        {
          title: 'Corrija automaticamente em OKLCH',
          desc: 'Encontre a luminosidade acessível mais próxima preservando a cor.',
        },
      ],
      featuresTitle: 'Acessibilidade prática',
      features: [
        {
          title: 'Luminância oficial WCAG 2.1',
          desc: 'Cálculo exato com linearização sRGB.',
        },
        {
          title: 'Correção preservando o matiz',
          desc: 'Ajuste binário em OKLCH em um clique.',
        },
        {
          title: 'Prévia tipográfica ao vivo',
          desc: 'Teste títulos, textos e botões antes de exportar.',
        },
      ],
      faqTitle: 'FAQ de contraste WCAG',
      faqs: [
        {
          q: 'Qual contraste o WCAG AA exige?',
          a: 'Pelo menos 4.5:1 para texto normal e 3:1 para texto grande e componentes de interface.',
        },
        {
          q: 'Inverter um par mantém exatamente o mesmo contraste?',
          a: 'Não necessariamente por causa da curva gama sRGB; vale sempre conferir o par invertido.',
        },
      ],
    },
    cvd: {
      metaTitle: 'Simulador de Daltonismo Online — 8 Perfis de Visão',
      metaDescription: 'Simule 8 tipos de daltonismo (Protanopia, Deuteranopia, Tritanopia, Acromatopsia) em imagens e telas de UI diretamente no navegador.',
      h1: 'Simulador de daltonismo',
      subtitle: 'Visualize fotos, gráficos e interfaces em 8 perfis de deficiência visual de cores usando matrizes lineares de Machado.',
      howToTitle: 'Como testar imagens para daltonismo',
      steps: [
        {
          title: 'Envie uma tela ou gráfico',
          desc: 'Carregue PNG, JPG ou WebP ou use o gráfico diagnóstico integrado.',
        },
        {
          title: 'Compare os 8 perfis',
          desc: 'Analise Protanopia, Deuteranopia, Tritanopia, anomalias e Acromatopsia.',
        },
        {
          title: 'Baixe o PNG simulado',
          desc: 'Salve o resultado para revisões de acessibilidade.',
        },
      ],
      featuresTitle: 'Simulação em RGB linear',
      features: [
        {
          title: 'Matrizes de Machado (2009)',
          desc: 'Transformação científica em luz linear.',
        },
        {
          title: 'Grade comparativa de 8 perfis',
          desc: 'Identifique colisões vermelho/verde em segundos.',
        },
        {
          title: 'Testes 100% privados',
          desc: 'Nenhum protótipo sai do seu navegador.',
        },
      ],
      faqTitle: 'FAQ do simulador de daltonismo',
      faqs: [
        {
          q: 'Qual tipo de daltonismo é mais comum?',
          a: 'Deficiências vermelho-verde afetam cerca de 1 em cada 12 homens e 1 em cada 200 mulheres.',
        },
        {
          q: 'Como tornar gráficos acessíveis?',
          a: 'Combine contraste de luminosidade, padrões, ícones e rótulos diretos além da cor.',
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacidade e Processamento Local — Color Invert',
      metaDescription: 'O Color Invert processa imagens e cores 100% localmente no navegador via HTML5 Canvas. Sem uploads e sem rastreadores.',
      h1: 'Privacidade e processamento local',
      subtitle: 'Todos os cálculos acontecem na aba do seu navegador. Seus arquivos nunca saem do seu dispositivo.',
      paragraphs: [
        'O Color Invert é uma aplicação web estática. Ao selecionar ou colar uma imagem, o navegador lê o arquivo localmente com a File API e transforma os pixels via HTML5 Canvas 2D.',
        'Suas fotos, negativos e paletas nunca são enviados para servidores externos. Você pode confirmar isso na aba Rede das ferramentas de desenvolvedor.',
        'Apenas sua preferência de tema claro/escuro é salva em localStorage. Não há rastreadores publicitários nem armazenamento em nuvem.',
      ],
    },
  },
};
