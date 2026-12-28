import type { TranslationDict } from '../types';

export const ja: TranslationDict = {
  siteName: 'Color Invert',
  tagline: 'ブラウザ完結の画像・フィルムネガ・カラーコード反転スタジオ。',
  nav: {
    imageInvert: '画像反転',
    batchInvert: '一括反転',
    filmNegative: 'ネガ変換',
    colorCode: 'カラーコード',
    contrast: 'コントラスト',
    cvd: '色覚シミュ',
    guides: 'ガイド',
    privacy: 'プライバシー',
    themeToggle: 'ダークルーム切替',
    languageLabel: '言語',
    menu: 'メニュー',
  },
  footer: {
    toolsHeading: 'ツール',
    formatsHeading: '形式・用途別',
    resourcesHeading: 'リソース',
    privacyNote: '100% ブラウザ内の Canvas 処理。ファイルはサーバーへ送信されません。',
    copyright: 'Color Invert. 無料オンライン色反転ツール。',
  },
  ui: {
    uploadTitle: '画像をドロップ、選択、または貼り付け (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG（ローカル処理）',
    samplesLabel: 'サンプルで試す:',
    samplePhoto: '風景写真',
    sampleUi: 'UIダークモード',
    sampleFilm: '35mmネガ',
    sampleDiagram: '図面',
    viewSplit: '分割比較',
    viewSide: '並列表示',
    viewAfter: '反転後',
    viewBefore: '元画像',
    beforeLabel: '元画像',
    afterLabel: '反転後',
    modeLabel: '反転モード',
    modeRgb: 'RGB完全反転',
    modeHue: '色相保持反転',
    modeGrayscale: 'グレースケール',
    modeFilmC41: 'C-41フィルム',
    modeFilmBw: '白黒フィルム',
    strengthLabel: '反転強度',
    brightnessLabel: '明るさ',
    contrastLabel: 'コントラスト',
    saturationLabel: '彩度',
    temperatureLabel: '色温度',
    tintLabel: '色かぶり補正',
    channelsLabel: 'チャンネルと設定',
    preserveAlpha: '透過を維持',
    autoContrast: '自動コントラスト',
    exportFormat: '書き出し形式',
    qualityLabel: '画質',
    downloadBtn: '反転画像を保存',
    copyImageBtn: '画像をコピー',
    copiedLabel: 'コピー済',
    resetBtn: 'リセット',
    pixelPrompt: '画像上にカーソルを置くと元ピクセルと反転後カラーを確認できます',
    batchAddBtn: '画像を追加（最大50枚）',
    batchEmpty: '最大50枚の画像をドロップまたは選択してください。すべてブラウザ内で一括反転されます。',
    batchLimitNote: 'PNG, JPG, WebP, AVIF, GIF, BMP対応・サーバー送信なし。',
    batchDownloadZip: 'ZIPでまとめて保存',
    batchClear: 'クリア',
    batchTogglePreview: '元画像 / 反転後',
    colorInputLabel: 'HEX, RGB, HSL, OKLCH を入力',
    colorRandomBtn: 'ランダム色',
    colorOriginal: '元の色',
    colorRgbInverse: 'RGB数学的反転',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'OKLCH明度反転',
    colorOklchSub: '色相を保ち明度 L → 1 − L を反転',
    colorHueComplement: '180°補色',
    colorHueSub: '色相環の反対色',
    copyBtn: 'コピー',
    bulkTitle: 'HEX・CSSパレット一括反転',
    bulkHint: 'HEXコードやCSS変数を1行ずつ貼り付けるとパレット全体をまとめて反転します。',
    bulkBtn: 'パレットを反転',
    fgLabel: '前景色（文字）',
    bgLabel: '背景色',
    swapBtn: '入れ替え',
    invertPairBtn: 'ペアを反転',
    autoFixAA: 'AA (4.5:1) に自動調整',
    autoFixAAA: 'AAA (7:1) に自動調整',
    contrastRatioLabel: 'WCAG 2.1 コントラスト比',
    passLabel: '合格',
    failLabel: '不合格',
    aaNormal: 'AA 通常テキスト (4.5:1)',
    aaLarge: 'AA 大きな文字・UI (3:1)',
    aaaNormal: 'AAA 通常テキスト (7:1)',
    aaaLarge: 'AAA 大きな文字 (4.5:1)',
    specimenHeading: 'ライト・ダークテーマで読みやすい光学コントラスト',
    specimenBody: '公開前に本文・ラベル・ボタンの可読性を WCAG 2.1 基準で検証できます。',
    specimenButton: 'メイン操作',
    cvdProfileLabel: '色覚タイプ',
    cvdMatrixTitle: '全8種類の色覚プロファイルを比較',
    cvdDownloadBtn: 'シミュレーションPNGを保存',
    relatedToolsTitle: 'その他のローカル色変換ツール',
    homeCrumb: 'ホーム',
  },
  pages: {
    home: {
      metaTitle: '画像の色反転ツール（無料・ブラウザ完結） |  Color Invert',
      metaDescription: 'PNG・JPG・WebP画像の色反転、フィルムネガのポジ変換、スクリーンショットのダークモード化をブラウザ内で安全に実行。サーバー送信ゼロ。',
      h1: '画像の色をオンラインで反転',
      subtitle: '写真・スクリーンショット・透過PNG・フィルムネガを HTML5 Canvas でローカル処理。アップロード不要・透かしなし。',
      howToTitle: '3ステップで画像の色を反転',
      steps: [
        {
          title: '画像を読み込むか貼り付け',
          desc: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG をドロップするか Ctrl+V で貼り付け、またはサンプルを選択します。',
        },
        {
          title: '反転モードを選択',
          desc: 'RGB完全反転 (255 − C)、ダークモード向け色相保持反転、グレースケール、C-41フィルムから選べます。',
        },
        {
          title: '比較して高画質保存',
          desc: '分割スライダーで確認し、PNG透過を維持したまま PNG / JPG / WebP で保存またはクリップボードへコピーします。',
        },
      ],
      featuresTitle: '正確な色計算と完全なプライバシー',
      features: [
        {
          title: 'サーバーへの送信ゼロ',
          desc: 'すべてのピクセル変換はブラウザ内で完結するため、機密資料や未公開デザインも安全です。',
        },
        {
          title: '色相を保つダークモード反転',
          desc: '通常のRGB反転と異なり、青や緑などのブランド色相を保ったまま明るさだけを反転できます。',
        },
        {
          title: 'R・G・Bチャンネル個別制御と透過維持',
          desc: '各チャンネルのON/OFF、反転強度 0〜100%、自動コントラスト、アルファ透過保護に対応。',
        },
      ],
      faqTitle: 'よくある質問',
      faqs: [
        {
          q: '画像の色反転はどのように計算されますか？',
          a: 'RGB完全反転では各チャンネルを255から減算します（R′ = 255 − R など）。色相保持モードではHSL明度のみを反転し元の色相を維持します。',
        },
        {
          q: '画像は外部サーバーにアップロードされますか？',
          a: 'いいえ。JavaScript と HTML5 Canvas により100%端末内で処理されます。',
        },
        {
          q: '透過PNGの透明背景は保たれますか？',
          a: 'はい。「透過を維持」が既定で有効になっており、PNG・WebP書き出し時も透明背景を保持します。',
        },
        {
          q: '資料やスクショをダークモードにするにはどのモードが最適ですか？',
          a: 'カラーUIには「色相保持反転」、白黒文書や楽譜・図面には「グレースケール」が最適です。',
        },
      ],
    },
    batch: {
      metaTitle: '画像の一括色反転（最大50枚・ZIP保存対応） |  Color Invert',
      metaDescription: '最大50枚のPNG・JPG・WebP画像をブラウザ内で一括反転し、1つのZIPファイルでまとめてダウンロード。完全ローカル処理。',
      h1: '画像の一括色反転',
      subtitle: '最大50枚の写真・アイコン・資料を同時に反転し、1つのZIPアーカイブにまとめて保存できます。',
      howToTitle: '一括反転の使い方',
      steps: [
        {
          title: '最大50枚の画像を追加',
          desc: '複数のPNG・JPG・WebP・AVIF・BMPファイルをまとめてドロップします。',
        },
        {
          title: '共通設定を指定',
          desc: '反転モード、強度、出力形式、画質を一括設定します。',
        },
        {
          title: '個別またはZIPで保存',
          desc: 'プレビューを確認し、ブラウザ内で生成したZIPファイルをワンクリックでダウンロードします。',
        },
      ],
      featuresTitle: '高速ローカル一括処理',
      features: [
        {
          title: 'アップロード待ち時間ゼロ',
          desc: 'ネットワーク転送が発生しないため端末のCPU速度で瞬時に完了します。',
        },
        {
          title: 'ワンクリックZIP生成',
          desc: 'メモリ上で直接ZIPを組み立て、ファイル名に -inverted を付与します。',
        },
        {
          title: '均一な仕上がり',
          desc: 'アイコンセットや講義スライド、スキャン済みフィルム一式の変換に最適です。',
        },
      ],
      faqTitle: '一括反転のFAQ',
      faqs: [
        {
          q: '一度に何枚まで処理できますか？',
          a: '1回のキューにつき最大50枚までブラウザ内で処理できます。',
        },
        {
          q: 'ZIP作成にサーバー通信は必要ですか？',
          a: '不要です。すべてブラウザのローカルメモリ内で生成されます。',
        },
      ],
    },
    film: {
      metaTitle: 'フィルムネガ・ポジ変換ツール | C-41オレンジベース自動除去',
      metaDescription: '35mmや中判カラーネガ(C-41)・白黒ネガのスキャン画像をブラウザで自然なポジ画像に変換。オレンジマスクを自動補正します。',
      h1: 'フィルムネガ変換ツール',
      subtitle: '35mmや中判フィルムのスキャン画像からC-41オレンジベースを自動除去し、自然なポジ写真へ変換します。',
      howToTitle: 'ネガフィルムをポジ変換する手順',
      steps: [
        {
          title: 'スキャンや透過撮影画像を読み込み',
          desc: 'スキャナー画像やライトパッド上のスマホ写真、または内蔵の35mmネガサンプルを開きます。',
        },
        {
          title: 'C-41オレンジマスクを自動中和',
          desc: 'RGB各チャンネルのヒストグラムを独立正規化してから反転し、青かぶりを防ぎます。',
        },
        {
          title: '色温度・コントラストを整えて保存',
          desc: '色温度・色かぶり・明るさを微調整してPNGまたはJPGで書き出します。',
        },
      ],
      featuresTitle: 'ブラウザで完結する暗室補正',
      features: [
        {
          title: 'チャンネル別ヒストグラム正規化',
          desc: 'R・G・Bの黒点と白点を個別に揃えてオレンジベースを除去します。',
        },
        {
          title: 'C-41カラー・白黒専用プリセット',
          desc: 'カラーネガとモノクロ銀塩ネガの両方に最適化したガンマ補正を搭載。',
        },
        {
          title: '色温度とティント微調整',
          desc: '光源の色かぶりを直感的に補正できます。',
        },
      ],
      faqTitle: 'フィルム変換のFAQ',
      faqs: [
        {
          q: '通常の反転ツールだとネガが青くなるのはなぜですか？',
          a: 'カラーネガ特有のオレンジベースをそのまま反転すると強いシアン（青緑）になるため、事前に各チャンネルを正規化する必要があります。',
        },
        {
          q: 'パーフォレーション（縁）は事前に切り抜くべきですか？',
          a: '切り抜くとヒストグラム精度が上がりますが、本ツールでも端のパーセンタイルを自動で除外します。',
        },
      ],
    },
    colorCode: {
      metaTitle: 'カラーコード反転ツール | HEX・RGB・HSL・OKLCH対応',
      metaDescription: 'HEX・RGB・HSL・OKLCHコードを入力してRGB反転 (255 - C)、ダークモード向けOKLCH明度反転、180°補色を即座に計算。',
      h1: 'カラーコード反転ツール',
      subtitle: 'HEX・RGB・HSL・OKLCHを入力するだけでRGB反転、OKLCH明度反転、180°補色を同時に算出します。',
      howToTitle: 'カラーコード反転の使い方',
      steps: [
        {
          title: 'カラーコードを入力または選択',
          desc: 'HEX・RGB・HSL・OKLCHのいずれかを入力するかカラーピッカーで選択します。',
        },
        {
          title: '3種類の反転結果を比較',
          desc: 'RGB数学的反転、OKLCH明度反転、180°補色を並べて確認できます。',
        },
        {
          title: 'ワンクリックコピーまたはCSS一括変換',
          desc: '各形式のコピーやCSSカスタムプロパティの一括反転に対応しています。',
        },
      ],
      featuresTitle: '用途に応じた3つの計算モデル',
      features: [
        {
          title: 'RGB数学的反転 (255 − C)',
          desc: '各チャンネルを255から引いた正確なネガ色を計算します。',
        },
        {
          title: 'OKLCH明度反転 (1 − L)',
          desc: '色相を維持したまま知覚明度だけを反転し、ダークテーマ用トークンを作成できます。',
        },
        {
          title: '180°補色',
          desc: '明度と彩度を保ったまま色相環の反対色を取得します。',
        },
      ],
      faqTitle: 'カラーコード反転のFAQ',
      faqs: [
        {
          q: 'RGB反転とOKLCH明度反転の違いは？',
          a: 'RGB反転は明度と色相の両方を反転しますが、OKLCH明度反転はブランド色相を保ったまま明るさだけを反転します。',
        },
        {
          q: '複数のHEXコードやCSS変数をまとめて反転できますか？',
          a: 'はい。下部の一括パレット反転欄に貼り付けて実行できます。',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAGコントラスト比チェッカー＆OKLCH自動補正 (AA / AAA)',
      metaDescription: '文字色と背景色のWCAG 2.1コントラスト比をリアルタイム判定し、色相を保ったままAA (4.5:1)・AAA (7:1) に自動調整します。',
      h1: 'WCAGコントラストチェッカー',
      subtitle: 'WCAG 2.1 (AA/AAA) の基準でコントラスト比を測定し、色相を崩さずワンクリックで適合色へ調整します。',
      howToTitle: 'コントラストの確認と自動補正',
      steps: [
        {
          title: '文字色と背景色を入力',
          desc: 'HEXやRGBを入力し、入れ替えやペア反転でダークテーマも検証できます。',
        },
        {
          title: 'AA・AAAの合否を確認',
          desc: '通常テキスト (4.5:1 / 7:1) と大きな文字・UI (3:1 / 4.5:1) を即座に判定します。',
        },
        {
          title: 'OKLCHで自動補正',
          desc: '不合格時はワンクリックで元の色相を保った最も近い適合明度へ調整します。',
        },
      ],
      featuresTitle: '実用的なアクセシビリティ検証',
      features: [
        {
          title: 'WCAG 2.1準拠の相対輝度計算',
          desc: 'IEC 61966-2-1に基づく正確なsRGB線形化計算を採用。',
        },
        {
          title: '色相維持の自動修正',
          desc: 'OKLCH空間の二分探索で最小限の明度変更に抑えます。',
        },
        {
          title: '実UIプレビュー',
          desc: '見出し・本文・ボタンの見え方をリアルタイム確認できます。',
        },
      ],
      faqTitle: 'WCAGコントラストのFAQ',
      faqs: [
        {
          q: 'WCAG AAに必要なコントラスト比は？',
          a: '通常テキストは4.5:1以上、大きな文字およびUI部品は3:1以上が必要です。',
        },
        {
          q: '色を反転してもコントラスト比は同じですか？',
          a: 'sRGBガンマ特性が非線形のため多少変化する場合があります。反転後の再確認をおすすめします。',
        },
      ],
    },
    cvd: {
      metaTitle: '色覚多様性・色盲シミュレーター | 8種類の色覚を検証',
      metaDescription: 'P型・D型・T型・全色盲など8種類の色覚プロファイルをブラウザ内で画像やUIスクリーンショットにリアルタイム適用します。',
      h1: '色覚シミュレーター',
      subtitle: 'Machado線形RGB行列を用いて、写真・グラフ・UIデザインを8種類の色覚プロファイルで検証できます。',
      howToTitle: 'デザインのユニバーサルカラー検証手順',
      steps: [
        {
          title: 'UI画面やグラフを読み込む',
          desc: 'PNG・JPG・WebPをドロップするか、内蔵の診断チャートを使用します。',
        },
        {
          title: '全8プロファイルを比較',
          desc: '1型(P)・2型(D)・3型(T)の2色覚/3色覚および全色盲を一覧比較します。',
        },
        {
          title: 'シミュレーションPNGを保存',
          desc: 'レビュー共有用のシミュレーション画像をダウンロードできます。',
        },
      ],
      featuresTitle: '線形RGBに基づく科学的シミュレーション',
      features: [
        {
          title: 'Machado (2009) 行列採用',
          desc: 'sRGBを線形光へ変換してから色覚シミュレーション行列を適用します。',
        },
        {
          title: '8画面一覧グリッド',
          desc: '赤緑の識別困難箇所をひと目で発見できます。',
        },
        {
          title: '完全ローカル実行',
          desc: '開発中の画面も外部送信せずに検証可能です。',
        },
      ],
      faqTitle: '色覚シミュレーターのFAQ',
      faqs: [
        {
          q: '最も多い色覚特性はどれですか？',
          a: '赤緑色覚（D型・P型）が最も多く、男性の約20人に1人（欧米では約12人に1人）、女性の約200人に1人に見られます。',
        },
        {
          q: '区別しにくいグラフを改善する方法は？',
          a: '色相だけでなく明度差・線の模様・アイコン・直接ラベルを併用するのが効果的です。',
        },
      ],
    },
    privacy: {
      metaTitle: 'プライバシーとローカル処理 | Color Invert',
      metaDescription: 'Color InvertはHTML5 Canvasによりすべての画像とカラー計算をブラウザ内で完結させます。サーバー送信や追跡クッキーはありません。',
      h1: 'プライバシーとローカル処理',
      subtitle: 'すべての処理はお使いのブラウザタブ内で完結し、ファイルが外部へ送信されることはありません。',
      paragraphs: [
        'Color Invert は静的ウェブアプリケーションとして構築されています。画像をドロップまたは貼り付けると、ブラウザの File API でローカルに読み込み HTML5 Canvas 2D でピクセルを変換します。',
        '写真・フィルムスキャン・カラーパレットが外部サーバーへ送信されることは一切ありません。開発者ツールのネットワークタブから確認できます。',
        'テーマ設定（ライト／ダーク）のみ任意で localStorage に保存されます。広告トラッカーやアカウント登録は存在しません。',
      ],
    },
  },
};
