import type { TranslationDict } from '../types';

export const ko: TranslationDict = {
  siteName: 'Color Invert',
  tagline: '브라우저에서 바로 실행되는 이미지·필름 네거티브·색상 코드 반전 스튜디오.',
  nav: {
    imageInvert: '이미지 반전',
    batchInvert: '일괄 반전',
    filmNegative: '필름 네거티브',
    colorCode: '색상 코드',
    contrast: '명도 대비',
    cvd: '색각 이상',
    guides: '가이드',
    privacy: '개인정보',
    themeToggle: '다크룸 테마 전환',
    languageLabel: '언어',
    menu: '메뉴',
  },
  footer: {
    toolsHeading: '도구',
    formatsHeading: '형식 및 활용',
    resourcesHeading: '자료',
    privacyNote: '100% 브라우저 로컬 Canvas 처리. 파일이 기기 밖으로 전송되지 않습니다.',
    copyright: 'Color Invert. 무료 온라인 색상 반전 도구.',
  },
  ui: {
    uploadTitle: '이미지를 드롭, 선택 또는 붙여넣기 (Ctrl+V)',
    uploadHint: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG — 로컬 처리',
    samplesLabel: '샘플 테스트:',
    samplePhoto: '풍경 사진',
    sampleUi: 'UI 다크 모드',
    sampleFilm: '35mm 필름',
    sampleDiagram: '도면',
    viewSplit: '분할 비교',
    viewSide: '나란히',
    viewAfter: '반전됨',
    viewBefore: '원본',
    beforeLabel: '원본',
    afterLabel: '반전됨',
    modeLabel: '반전 모드',
    modeRgb: '전체 RGB',
    modeHue: '색상 유지 반전',
    modeGrayscale: '흑백 음화',
    modeFilmC41: 'C-41 필름',
    modeFilmBw: '흑백 필름',
    strengthLabel: '반전 강도',
    brightnessLabel: '밝기',
    contrastLabel: '대비',
    saturationLabel: '채도',
    temperatureLabel: '색온도',
    tintLabel: '색조(Tint)',
    channelsLabel: '채널 및 옵션',
    preserveAlpha: '투명 배경 유지',
    autoContrast: '자동 대비',
    exportFormat: '저장 형식',
    qualityLabel: '품질',
    downloadBtn: '반전 이미지 다운로드',
    copyImageBtn: '이미지 복사',
    copiedLabel: '복사됨',
    resetBtn: '초기화',
    pixelPrompt: '이미지 위로 마우스를 옮겨 원본 및 반전 픽셀 값을 확인하세요',
    batchAddBtn: '이미지 추가 (최대 50장)',
    batchEmpty: '최대 50장의 이미지를 드롭하거나 선택하세요. 모두 로컬에서 한 번에 반전됩니다.',
    batchLimitNote: 'PNG, JPG, WebP, AVIF, GIF, BMP 지원 — 서버 업로드 없음.',
    batchDownloadZip: '전체 ZIP 다운로드',
    batchClear: '목록 비우기',
    batchTogglePreview: '원본 / 반전',
    colorInputLabel: 'HEX, RGB, HSL 또는 OKLCH 색상 입력',
    colorRandomBtn: '무작위 색상',
    colorOriginal: '원본 색상',
    colorRgbInverse: 'RGB 수학적 반전',
    colorRgbSub: '255 − R, 255 − G, 255 − B',
    colorOklchInverse: 'OKLCH 명도 반전',
    colorOklchSub: '색상을 유지하며 L → 1 − L 반전',
    colorHueComplement: '180° 보색',
    colorHueSub: '색상환 반대편 색조',
    copyBtn: '복사',
    bulkTitle: 'HEX 및 CSS 팔레트 일괄 반전',
    bulkHint: 'HEX 코드나 CSS 변수를 줄 단위로 붙여넣어 팔레트 전체를 한 번에 반전하세요.',
    bulkBtn: '팔레트 반전',
    fgLabel: '전경색 (텍스트)',
    bgLabel: '배경색',
    swapBtn: '색상 바꾸기',
    invertPairBtn: '쌍 반전',
    autoFixAA: 'AA (4.5:1) 자동 보정',
    autoFixAAA: 'AAA (7:1) 자동 보정',
    contrastRatioLabel: 'WCAG 2.1 명도 대비율',
    passLabel: '통과',
    failLabel: '실패',
    aaNormal: 'AA 일반 텍스트 (4.5:1)',
    aaLarge: 'AA 큰 텍스트 및 UI (3:1)',
    aaaNormal: 'AAA 일반 텍스트 (7:1)',
    aaaLarge: 'AAA 큰 텍스트 (4.5:1)',
    specimenHeading: '라이트 및 다크 테마에서 읽기 편한 광학 대비',
    specimenBody: '배포 전에 본문 텍스트, 보조 레이블 및 버튼의 WCAG 2.1 가독성 기준을 확인하세요.',
    specimenButton: '주요 작업',
    cvdProfileLabel: '색각 프로필',
    cvdMatrixTitle: '8가지 색각 프로필 한눈에 비교',
    cvdDownloadBtn: '시뮬레이션 PNG 저장',
    relatedToolsTitle: '더 많은 로컬 색상 도구',
    homeCrumb: '홈',
  },
  pages: {
    home: {
      metaTitle: '이미지 색상 반전 온라인 — 무료·비공개 브라우저 도구',
      metaDescription: 'PNG, JPG, WebP 이미지 색상 반전, 필름 네거티브 변환, 스크린샷 다크 모드 전환을 서버 업로드 없이 브라우저에서 즉시 실행하세요.',
      h1: '이미지 색상 온라인 반전',
      subtitle: '사진, 스크린샷, 투명 PNG, 필름 네거티브를 HTML5 Canvas로 로컬에서 즉시 반전하세요. 업로드 및 워터마크 없음.',
      howToTitle: '3단계로 이미지 색상 반전하기',
      steps: [
        {
          title: '이미지 불러오기 또는 붙여넣기',
          desc: 'PNG, JPG, WebP, AVIF, GIF, BMP, SVG를 드롭하거나 Ctrl+V로 붙여넣고, 내장 샘플로 바로 테스트하세요.',
        },
        {
          title: '반전 모드 선택',
          desc: '전체 RGB (255 − C), 다크 모드용 색상 유지 반전, 흑백 음화, C-41 필름 마스크 제거 중 선택하세요.',
        },
        {
          title: '비교 후 무손실 저장',
          desc: '분할 슬라이더로 픽셀을 비교하고 PNG 투명도를 유지한 채 PNG, JPG, WebP로 저장하거나 복사하세요.',
        },
      ],
      featuresTitle: '정확한 색상 수학과 완벽한 개인정보 보호',
      features: [
        {
          title: '서버 업로드 제로',
          desc: '모든 픽셀 연산이 브라우저 탭 내부에서 실행되어 민감한 문서와 시안이 외부로 유출되지 않습니다.',
        },
        {
          title: '브랜드 색조를 지키는 다크 모드 반전',
          desc: '일반 RGB 반전과 달리 색상 유지 모드는 명도만 반전해 파란색 링크나 초록색 배지의 본래 색상을 지킵니다.',
        },
        {
          title: 'R·G·B 채널 개별 제어 및 투명도 유지',
          desc: '원하는 채널만 선택 반전하고 강도(0~100%), 자동 대비, 투명 PNG 알파 채널을 정밀하게 제어하세요.',
        },
      ],
      faqTitle: '자주 묻는 질문',
      faqs: [
        {
          q: '온라인 이미지 색상 반전은 어떻게 작동하나요?',
          a: '전체 RGB 모드에서는 각 채널 값을 255에서 빼고(R′ = 255 − R 등), 색상 유지 모드에서는 원래 색조를 보존한 채 명도만 반전합니다.',
        },
        {
          q: '이미지가 서버에 업로드되나요?',
          a: '아니요. JavaScript와 HTML5 Canvas로 100% 기기 내에서 처리됩니다.',
        },
        {
          q: 'PNG 파일의 투명 배경이 유지되나요?',
          a: '네. 투명 배경 유지 옵션이 기본 활성화되어 PNG 및 WebP 저장 시 알파 채널이 그대로 유지됩니다.',
        },
        {
          q: '문서나 스크린샷을 다크 모드로 바꿀 때 어떤 모드가 좋나요?',
          a: '컬러 UI 스크린샷은 색상 유지 반전, 흑백 문서·악보·도면은 흑백 음화 모드가 가장 깔끔합니다.',
        },
      ],
    },
    batch: {
      metaTitle: '이미지 일괄 색상 반전 — 최대 50장 ZIP 저장',
      metaDescription: '최대 50장의 PNG, JPG, WebP 이미지를 브라우저에서 한 번에 반전하고 단일 ZIP 파일로 다운로드하세요.',
      h1: '일괄 이미지 색상 반전',
      subtitle: '최대 50장의 사진, 아이콘, 스캔 문서를 한 번에 처리하고 ZIP 아카이브로 즉시 내려받으세요.',
      howToTitle: '일괄 반전 사용 방법',
      steps: [
        {
          title: '최대 50개 파일 추가',
          desc: '여러 PNG, JPG, WebP, AVIF, BMP 이미지를 한 번에 드롭하거나 선택하세요.',
        },
        {
          title: '공통 반전 규칙 설정',
          desc: '반전 모드, 강도, 출력 형식 및 품질을 전체 대기열에 적용합니다.',
        },
        {
          title: '개별 저장 또는 ZIP 묶음 저장',
          desc: '원본/반전 미리보기를 확인하고 브라우저 메모리에서 생성된 ZIP을 바로 다운로드하세요.',
        },
      ],
      featuresTitle: '빠르고 안전한 로컬 일괄 처리',
      features: [
        {
          title: '업로드 대기 없음',
          desc: '네트워크 전송 없이 기기 CPU 속도로 수십 장을 빠르게 변환합니다.',
        },
        {
          title: '원클릭 ZIP 패키징',
          desc: '-inverted 접미사가 붙은 깔끔한 ZIP 파일을 로컬에서 생성합니다.',
        },
        {
          title: '일관된 결과물',
          desc: '아이콘 팩, 강의 슬라이드, 필름 롤 스캔 변환에 적합합니다.',
        },
      ],
      faqTitle: '일괄 반전 FAQ',
      faqs: [
        {
          q: '한 번에 몇 장까지 반전할 수 있나요?',
          a: '한 대기열당 최대 50장까지 브라우저에서 바로 처리할 수 있습니다.',
        },
        {
          q: 'ZIP 생성에 서버가 필요한가요?',
          a: '아니요. 브라우저 메모리에서 완전히 오프라인으로 생성됩니다.',
        },
      ],
    },
    film: {
      metaTitle: '필름 네거티브 변환기 — C-41 오렌지 마스크 자동 제거',
      metaDescription: '35mm 및 중형 컬러(C-41)·흑백 필름 네거티브 스캔을 브라우저에서 자연스러운 포지티브 사진으로 변환하세요.',
      h1: '필름 네거티브 변환기',
      subtitle: '35mm 및 중형 필름 스캔의 C-41 오렌지 마스크를 자동으로 중화해 균형 잡힌 포지티브로 복원합니다.',
      howToTitle: '필름 네거티브 변환 절차',
      steps: [
        {
          title: '필름 스캔 또는 역광 사진 불러오기',
          desc: '스캔 이미지나 라이트패드 촬영본을 열거나 내장 35mm C-41 샘플을 테스트하세요.',
        },
        {
          title: 'C-41 오렌지 마스크 자동 제거',
          desc: '각 RGB 채널 히스토그램을 독립 정규화한 뒤 반전해 청록색 치우침을 없앱니다.',
        },
        {
          title: '색온도와 대비 미세 조정',
          desc: '색온도, 색조, 밝기, 대비를 조절하고 PNG 또는 JPG로 저장하세요.',
        },
      ],
      featuresTitle: '브라우저에서 구현하는 암실 보정',
      features: [
        {
          title: '채널별 히스토그램 정규화',
          desc: 'R·G·B 블랙/화이트 포인트를 개별 보정해 오렌지 베이스를 정확히 제거합니다.',
        },
        {
          title: 'C-41 컬러 및 흑백 전용 프리셋',
          desc: '컬러 네거티브와 흑백 필름 각각에 맞춘 감마 곡선을 제공합니다.',
        },
        {
          title: '색온도 및 틴트 보정',
          desc: 'LED 조명이나 화면 백라이트 색편차를 손쉽게 교정합니다.',
        },
      ],
      faqTitle: '필름 변환 FAQ',
      faqs: [
        {
          q: '일반 반전을 쓰면 컬러 네거티브가 파랗게 보이는 이유는 무엇인가요?',
          a: 'C-41 필름의 오렌지 베이스를 단순 반전하면 강한 시안(청록) 색조가 생기기 때문에 채널별 정규화가 먼저 필요합니다.',
        },
        {
          q: '필름 테두리를 먼저 자르는 것이 좋나요?',
          a: '프레임에 맞게 자르면 히스토그램 계산이 더 정확해지며, 기본 백분위 클리핑도 작은 테두리를 자동 제외합니다.',
        },
      ],
    },
    colorCode: {
      metaTitle: '색상 코드 반전기 — HEX, RGB, HSL, OKLCH 반전',
      metaDescription: 'HEX, RGB, HSL, OKLCH 색상 코드를 즉시 반전하세요. RGB 수학적 반전(255 - C), 다크 모드용 OKLCH 명도 반전, 180° 보색을 제공합니다.',
      h1: '색상 코드 반전기',
      subtitle: 'HEX, RGB, HSL 또는 OKLCH 값을 입력해 RGB 반전, OKLCH 명도 반전, 180° 보색을 한 번에 계산하고 복사하세요.',
      howToTitle: '색상 코드 반전 3단계',
      steps: [
        {
          title: '색상 입력 또는 선택',
          desc: 'HEX, RGB, HSL, OKLCH 코드를 입력하거나 색상 피커로 고르세요.',
        },
        {
          title: '3가지 반전 공식 비교',
          desc: 'RGB 반전, 다크 모드용 OKLCH 명도 반전, 180° 보색을 나란히 비교합니다.',
        },
        {
          title: '복사 또는 CSS 팔레트 일괄 변환',
          desc: '원클릭으로 값을 복사하거나 하단 일괄 변환기에 CSS 변수를 붙여넣으세요.',
        },
      ],
      featuresTitle: '목적에 맞는 3가지 반전 모델',
      features: [
        {
          title: 'RGB 수학적 반전 (255 − C)',
          desc: '각 채널을 255에서 뺀 정확한 음화 색상을 계산합니다.',
        },
        {
          title: 'OKLCH 명도 반전 (1 − L)',
          desc: '색상은 그대로 두고 지각 명도만 반전해 다크 테마 토큰을 만듭니다.',
        },
        {
          title: '180° 보색',
          desc: '밝기와 채도를 유지하며 색상환 반대편 색조를 찾습니다.',
        },
      ],
      faqTitle: '색상 코드 반전 FAQ',
      faqs: [
        {
          q: 'RGB 반전과 OKLCH 명도 반전의 차이는 무엇인가요?',
          a: 'RGB 반전은 밝기와 색조를 모두 바꾸지만 OKLCH 반전은 브랜드 색조를 유지하면서 밝기만 뒤집습니다.',
        },
        {
          q: '여러 HEX 코드나 CSS 변수를 한꺼번에 반전할 수 있나요?',
          a: '네, 아래 일괄 팔레트 입력란에 붙여넣으면 전체가 즉시 변환됩니다.',
        },
      ],
    },
    contrast: {
      metaTitle: 'WCAG 명도 대비 검사기 & OKLCH 자동 보정 (AA / AAA)',
      metaDescription: '텍스트와 배경의 WCAG 2.1 AA/AAA 대비율을 실시간 측정하고 색조를 유지하며 4.5:1 또는 7:1 기준에 맞게 자동 보정하세요.',
      h1: 'WCAG 명도 대비 검사기',
      subtitle: 'WCAG 2.1 (AA/AAA) 기준으로 명도 대비를 측정하고 색상을 해치지 않으면서 OKLCH 공간에서 자동 보정합니다.',
      howToTitle: '대비 검사 및 자동 보정 방법',
      steps: [
        {
          title: '텍스트와 배경 색상 지정',
          desc: '색상을 입력하고 교체 또는 쌍 반전 버튼으로 다크 테마 대비도 확인하세요.',
        },
        {
          title: 'AA 및 AAA 통과 여부 확인',
          desc: '일반 텍스트(4.5:1 / 7:1)와 큰 텍스트·UI(3:1 / 4.5:1) 결과를 즉시 확인합니다.',
        },
        {
          title: 'OKLCH 원클릭 자동 보정',
          desc: '실패한 조합을 원래 색조에 가장 가까운 접근성 명도로 자동 조정합니다.',
        },
      ],
      featuresTitle: '실무 UI 접근성 검증',
      features: [
        {
          title: '공식 WCAG 2.1 상대 휘도 수식',
          desc: 'IEC 61966-2-1 sRGB 선형화 계산을 정확히 따릅니다.',
        },
        {
          title: '색조 보존 자동 보정',
          desc: 'OKLCH 이진 탐색으로 필요한 만큼만 명도를 조정합니다.',
        },
        {
          title: '실시간 타이포그래피 미리보기',
          desc: '제목, 본문, 버튼 가독성을 직접 확인하세요.',
        },
      ],
      faqTitle: 'WCAG 대비 FAQ',
      faqs: [
        {
          q: 'WCAG AA 통과 기준은 얼마인가요?',
          a: '일반 텍스트 최소 4.5:1, 큰 텍스트 및 UI 구성 요소 최소 3:1입니다.',
        },
        {
          q: '색상 쌍을 반전하면 대비율도 그대로 유지되나요?',
          a: 'sRGB 감마 곡선이 비선형이라 미세하게 달라질 수 있으므로 반전 후 다시 확인하는 것이 좋습니다.',
        },
      ],
    },
    cvd: {
      metaTitle: '색각 이상 시뮬레이터 — 8가지 색맹·색약 프로필 테스트',
      metaDescription: '적색맹, 녹색맹, 청색맹, 전색맹 등 8가지 색각 이상 프로필을 브라우저에서 이미지와 UI 스크린샷에 즉시 적용해 보세요.',
      h1: '색각 이상 시뮬레이터',
      subtitle: 'Machado 선형 RGB 행렬을 사용해 사진, 차트, UI 화면을 8가지 색각 프로필로 정확하게 미리 봅니다.',
      howToTitle: '색각 접근성 테스트 방법',
      steps: [
        {
          title: 'UI 화면 또는 차트 불러오기',
          desc: 'PNG, JPG, WebP 이미지를 드롭하거나 내장 진단 차트를 사용하세요.',
        },
        {
          title: '8가지 프로필 비교',
          desc: '제1·제2·제3 색각 이상(색맹/색약) 및 전색맹을 한 화면에서 비교합니다.',
        },
        {
          title: '시뮬레이션 PNG 저장',
          desc: '접근성 리뷰에 첨부할 결과 이미지를 PNG로 저장하세요.',
        },
      ],
      featuresTitle: '선형 RGB 기반 과학적 시뮬레이션',
      features: [
        {
          title: 'Machado (2009) 행렬 적용',
          desc: 'sRGB를 선형 광도로 변환한 뒤 시뮬레이션 행렬을 적용합니다.',
        },
        {
          title: '8분할 비교 시트',
          desc: '적록 충돌과 모호한 차트 색상을 한눈에 찾아냅니다.',
        },
        {
          title: '100% 로컬 비공개 테스트',
          desc: '미공개 시안도 서버 전송 없이 안전하게 검사합니다.',
        },
      ],
      faqTitle: '색각 시뮬레이터 FAQ',
      faqs: [
        {
          q: '가장 흔한 색각 이상 유형은 무엇인가요?',
          a: '적록 색각 이상(녹색약·녹색맹 및 적색약·적색맹)이 가장 흔하며 남성의 약 1/12, 여성의 약 1/200에게 나타납니다.',
        },
        {
          q: '색상이 겹쳐 보이는 차트는 어떻게 개선하나요?',
          a: '색상 외에 명도 차이, 패턴, 아이콘 및 직접 레이블을 함께 사용하세요.',
        },
      ],
    },
    privacy: {
      metaTitle: '개인정보 보호 및 로컬 처리 — Color Invert',
      metaDescription: 'Color Invert는 HTML5 Canvas를 통해 모든 이미지와 색상 계산을 브라우저 내에서 100% 로컬 처리합니다. 서버 업로드 및 추적이 없습니다.',
      h1: '개인정보 보호 및 로컬 처리',
      subtitle: '모든 픽셀과 색상 연산은 브라우저 탭 안에서만 실행됩니다. 파일이 기기 밖으로 나가지 않습니다.',
      paragraphs: [
        'Color Invert는 정적 웹 애플리케이션입니다. 이미지를 열거나 붙여넣으면 브라우저의 File API가 로컬 메모리로 읽어 HTML5 Canvas 2D에서 픽셀을 변환합니다.',
        '이미지, 필름 스캔, 색상 팔레트는 어떠한 서버나 클라우드로도 전송되지 않습니다. 브라우저 개발자 도구의 네트워크 탭에서 직접 확인할 수 있습니다.',
        '라이트/다크 테마 설정만 선택적으로 localStorage에 저장되며, 광고 추적기나 서버 저장소는 존재하지 않습니다.',
      ],
    },
  },
};
