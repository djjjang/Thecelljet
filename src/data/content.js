// 페이지 내용. 근거: 제조사 매뉴얼(SUMI THE CELLJET Cosmetic Delivery System User Manual 260613)
// ※ 핸드피스 LED: 매뉴얼은 레드(630nm)지만 2026-10-16 대표님 확인으로 블루 LED로 변경됨 (파장 미확인이라 숫자 표기 안 함)
// 표현 기준: 트렌드24 「더셀젯 표현 대조표」 — 질병·치료·의료 표현, 근거 없는 수치·후기 금지

export const stats = [
  { value: '20~25', unit: 'MPa', label: '분사 압력', sub: '전자기 구동 방식' },
  { value: '최대 5', unit: 'Hz', label: '연속 샷', sub: '바디 모드는 단발' },
  { value: '0.5', unit: 'mL', label: '전용 실린더', sub: '끝까지 일정한 압력' },
  { value: '4 × 9', unit: '', label: '모드 × 강도 단계', sub: '모드마다 9단계' },
];

export const techs = [
  {
    no: '01',
    title: '듀얼 펄스 정밀 시스템',
    en: 'Dual Pulse Precision System',
    desc: '한 번의 분사를 두 번의 짧은 마이크로 버스트로 나눠 전달합니다. 앰플이 튀거나 흘러 버려지는 양을 줄이고, 분사량을 더 세밀하게 조절할 수 있습니다.',
    img: '/images/celljet-nozzle.webp',
    alt: '더셀젯 핸드피스 노즐과 전용 실린더',
  },
  {
    no: '02',
    title: '풀샷 퍼포먼스',
    en: 'Full-Shot Performance',
    desc: '0.5mL 실린더가 비어 가는 동안에도 압력이 일정하게 유지됩니다. 첫 샷부터 마지막 샷까지 같은 힘으로, 앰플을 남김없이 사용할 수 있습니다.',
    img: '/images/celljet-handpiece-use.webp',
    alt: '더셀젯 본체와 핸드피스를 손에 든 모습',
  },
  {
    no: '03',
    title: '핸드피스 터치 센서 (진동 · 블루 LED)',
    en: 'Vibration & LED Touch Control',
    desc: '핸드피스의 터치 센서로 저주파 진동과 블루 LED를 각각 켜고 끌 수 있습니다. 진동은 분사 순간의 부담감을 덜어 주고, LED 빛은 핸드피스가 피부에 제대로 닿았는지 확인하는 가이드가 됩니다.',
    img: '/images/celljet-touch.webp',
    alt: '더셀젯 핸드피스의 진동·LED 터치 센서',
  },
  {
    no: '04',
    title: '스마트 안정화 시스템',
    en: 'Smart Stabilization System',
    desc: '핸드피스 내부 온도와 전류를 실시간으로 확인하고, 이상이 감지되면 즉시 작동을 멈춥니다. 압력 점검 화면과 사용 기록(로그), PIN 잠금 기능으로 장비를 체계적으로 관리할 수 있습니다.',
    img: '/images/celljet-ui.webp',
    alt: '더셀젯 10.1인치 터치스크린 조작 화면',
  },
];

export const modes = [
  {
    key: 'FACE & NECK',
    name: '얼굴 · 목 모드',
    desc: '얇고 민감한 얼굴·목 피부에 맞춰, 앰플이 부드럽고 자연스럽게 퍼지도록 설계된 모드입니다.',
  },
  {
    key: 'SCALP',
    name: '두피 모드',
    desc: '두피 환경에 맞춰 보정된 모드로, 두피·모발 케어 앰플을 정확하게 전달합니다.',
  },
  {
    key: 'BODY',
    name: '바디 모드',
    desc: '넓은 부위와 점도가 높은 제형을 위한 모드입니다. 안전을 위해 트리거를 누를 때마다 1회씩만 분사됩니다.',
  },
  {
    key: 'SPECIAL',
    name: '스페셜 모드',
    desc: '고기능 앰플과 특수 제형을 섬세하고 정밀하게 전달하도록 맞춘 모드입니다.',
  },
];

export const modeNotes = [
  '모드마다 9단계 강도 조절',
  '초당 1~5회 연속 샷 설정',
  '자주 쓰는 설정 5개 저장 (메모리 1~5)',
  '전원을 켠 뒤 누적 샷 수 표시',
];

export const components = [
  { name: '본체', desc: '10.1인치 터치스크린, 4가지 모드 · 9단계 강도 · 메모리 5개' },
  { name: '핸드피스', desc: '자동 분사 건 타입, 진동 · 블루 LED 터치 센서, 수명 약 100만 샷' },
  { name: '전용 부속품', desc: '0.5mL 전용 실린더 · 어댑터 · 실린더 캡 (시중 제품과 호환 가능)' },
];

// 아톤플러스 앰플: 제품명·용량만 사실로 표기. 관리 목적은 순한 표현으로 (효능 주장 금지)
export const ampoules = [
  // RS: 2026-12-10 카이 요청으로 대표 성분 설명 추가 (참고 자료의 재건·항염·혈관·재생·미백 표현은 빼고 화장품 문구로)
  { code: 'RS', name: 'Relief Solution', vol: '5ml × 6 vials', care: '민감 피부 진정 케어', color: '#C62A35', use: '얼굴 · 목 · 바디 · 두피', point: 'PDRN과 병풀 · 모과 · 작약 추출물을 담아, 건조하고 예민해진 피부를 편안하게 진정시켜 주는 진정 케어 앰플입니다.', tip: '예민한 고객은 낮은 단계 · 좁은 부위부터 시작하세요.', keys: [['PDRN', 'Sodium DNA', '피부 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['병풀 추출물', 'Centella Asiatica', '건조하고 예민해진 피부를 편안하게 진정'], ['모과 추출물', 'Chaenomeles Sinensis', '거칠어진 피부를 촉촉하고 부드럽게 정돈'], ['작약 추출물', 'Paeonia Lactiflora', '달아오른 피부를 차분하게 가라앉혀 정돈'], ['1,2-헥산다이올', '1,2-Hexanediol', '피부에 수분을 머금게 해 촉촉하게 유지']] },
  { code: 'LS', name: 'Lifting & Firming Solution', vol: '5ml × 6 vials', care: '탄력 · 퍼밍 케어', color: '#1F6FC5', use: '바디 · 얼굴 · 목', point: 'PDRN과 펩타이드 · 베타글루칸 · 브로멜라인 · 카르니틴을 담아, 탄력이 떨어져 보이는 피부를 탄탄하게 가꾸는 탄력 케어 앰플입니다.', tip: '바디는 단발 샷으로 한 번 쏘고 옮기며, 실린더를 넉넉히 준비하세요.', keys: [['PDRN', 'Sodium DNA', '피부 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['아세틸헥사펩타이드-8', 'Acetyl Hexapeptide-8', '피부를 탄탄하고 매끄럽게 정돈'], ['베타글루칸', 'Beta-Glucan', '피부에 수분을 채워 촉촉하게 유지'], ['브로멜라인', 'Bromelain', '묵은 각질을 정돈해 매끄러운 피부결로'], ['카르니틴', 'Carnitine', '바디 피부를 탄탄해 보이게 가꿔 줌']] },
  { code: 'CS', name: 'Clear Skin Solution', vol: '5ml × 6 vials', care: '맑은 피부톤 케어', color: '#5B6472', use: '얼굴 · 목 · 바디 · 두피', point: 'PDRN과 비타민C 유도체 · 나이아신아마이드 · 글루타치온 · 알부틴을 담아, 칙칙해 보이는 피부톤을 맑고 균일하게 가꿔 주는 톤 케어 앰플입니다.', tip: '관리 후에는 자외선 차단제를 꼭 바르도록 안내하세요.', keys: [['PDRN', 'Sodium DNA', '피부 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['비타민C 유도체', 'Vitamin C Derivative', '칙칙해 보이는 피부에 생기를 더해 줌'], ['나이아신아마이드', 'Niacinamide', '피부톤을 고르고 매끄럽게 정돈'], ['글루타치온', 'Glutathione', '맑고 화사해 보이는 피부로 가꿔 줌'], ['알부틴', 'Arbutin', '고르지 않아 보이는 피부톤을 균일하게 정돈']] },
  { code: 'HS', name: 'Hair Strengthening Solution', vol: '3ml × 6 vials', care: '두피 · 모발 케어', color: '#1E2A5E', use: '두피 (두피 모드)', point: 'PDRN과 PVM/MA 코폴리머 · 가수분해 콜라겐 · 펩타이드 · 알란토인을 담아, 건조한 두피는 촉촉하게, 모발은 윤기 있게 가꾸는 두피 · 모발 케어 앰플입니다.', tip: '두피에 쓸 때는 본체를 두피 모드로 바꾸고 시작하세요.', keys: [['PDRN', 'Sodium DNA', '두피 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['PVM/MA 코폴리머', 'PVM/MA Copolymer', '두피 · 모발에 얇은 막을 만들어 촉촉함 유지'], ['가수분해 콜라겐', 'Hydrolyzed Collagen', '모발에 수분과 윤기를 더해 매끄럽게 정돈'], ['아세틸헥사펩타이드-8', 'Acetyl Hexapeptide-8', '두피 피부결을 탄탄하고 매끄럽게 정돈'], ['알란토인', 'Allantoin', '건조한 두피를 촉촉하고 편안하게 진정']] },
  // MS: 대표 성분은 대표님 상세페이지(07_자료실/…/20260626/아톤플러스MS.png) 핵심성분 중 전성분 표시에 있는 것만 (Hyaluronic Acid는 전성분에 없어 뺌)
  { code: 'MS', name: 'Moisturizing Glow Solution', vol: '3ml × 6 vials', care: '보습 · 윤기 케어', color: '#D9622B', use: '얼굴', point: 'PDRN과 히알루론산나트륨 · 올리고펩타이드-29 · 아데노신을 담아, 건조한 피부를 촉촉하고 윤기 있게 가꾸는 보습 케어 앰플입니다.', tip: '난방으로 당김을 느끼는 겨울철 고객에게 먼저 제안하세요.', keys: [['PDRN', 'Sodium DNA', '피부 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['히알루론산나트륨', 'Sodium Hyaluronate', '촉촉한 막을 만들어 피부 수분을 지켜 줌'], ['올리고펩타이드-29', 'Oligopeptide-29', '피부에 생기를 더해 윤기 있게 가꿔 줌'], ['아데노신', 'Adenosine', '건조해진 피부결을 매끄럽게 정돈']] },
  { code: 'FS', name: 'Firming & Elasticity Solution', vol: '2ml × 6 vials', care: '탄력 케어', color: '#B08A2E', use: '얼굴 · 목', point: 'PDRN과 펩타이드 2종 · 아데노신 · 트레할로스를 담아, 탄력이 떨어져 보이는 피부를 탄탄하고 매끄럽게 가꾸는 탄력 케어 앰플입니다.', tip: '얼굴 관리 뒤 목 라인까지 이어서 관리해 보세요.', keys: [['PDRN', 'Sodium DNA', '피부 컨디션을 건강하게 가꿔 주는 핵심 원료'], ['팔미토일펜타펩타이드-4', 'Palmitoyl Pentapeptide-4', '피부를 탄탄하고 촘촘하게 가꿔 줌'], ['아세틸헥사펩타이드-8', 'Acetyl Hexapeptide-8', '표정이 많은 부위의 피부결을 매끄럽게'], ['아데노신', 'Adenosine', '피부에 생기를 더해 탄탄해 보이게'], ['트레할로스', 'Trehalose', '피부 수분을 지켜 촉촉하고 편안하게']] },
];

export const safety = [
  '교육받은 전문가만 사용하는 전문가용 미용기기입니다. 도입 시 사용 교육을 반드시 받으신 뒤 사용해 주세요.',
  '눈꺼풀 위와 안구 가까이에는 사용하지 않으며, 얼굴 관리 시 고객과 관리자 모두 보호 안경을 착용합니다.',
  '핸드피스 온도가 약 70℃에 이르면 자동으로 작동을 멈춥니다. 10~20분 쉬면 다시 사용할 수 있습니다.',
  '핸드피스 누적 100만 샷에 가까워지면 교체 안내가 표시됩니다.',
  '구입일로부터 1년간 무상 보증 (소모품 제외, 정식 유통 제품에 한함).',
];

export const certs = [
  {
    badge: 'KC',
    title: 'KC 적합등록',
    org: '전기 안전 · 전자파 적합성 (대한민국)',
    num: 'R-R-IL6-SUMI THE CELLJET',
    desc: 'K 60335-1 / K 60335-2-23 기준 전기 안전과 전자파 적합성을 갖춘 제품입니다.',
  },
  {
    badge: 'CE',
    title: 'CE (LVD · EMC)',
    org: '유럽 저전압 지침 · 전자파 적합성 지침',
    num: '2014/35/EU · 2014/30/EU',
    desc: '유럽의 전기 안전, 전자파 적합성 기준에 맞춰 만든 제품입니다.',
  },
  {
    badge: 'RoHS',
    title: 'RoHS',
    org: '유해물질 사용 제한 지침',
    num: '2011/65/EU',
    desc: '환경 유해물질 사용 제한 기준을 따릅니다.',
  },
  {
    badge: '특허',
    title: '특허 3건 등록',
    org: '대한민국 특허청 · 지식재산처',
    num: '제10-2290085호 · 제10-2290090호 · 제10-2931832호',
    desc: '니들프리(무바늘) 전달 방식에 관한 등록 특허입니다.',
  },
];

export const faqs = [
  {
    q: '더셀젯은 어떤 기기인가요?',
    a: '더셀젯(THE CELLJET)은 바늘 없이 전자기 구동 방식(Electromagnetic Drive System)으로 화장품 앰플을 피부에 전달하는 전문가용 미용기기(Cosmetic Delivery System)입니다. 국내 제조사 아이레이저랩(I LASER LAB)이 한국에서 연구 · 개발하고 제조합니다.',
  },
  {
    q: '의료기기인가요?',
    a: '아닙니다. 더셀젯은 미용 목적의 기기로, 질병의 진단이나 치료를 위한 기기가 아닙니다. KC 적합등록(전기 안전, 전자파)과 CE(LVD, EMC) 기준을 갖추고 있습니다.',
  },
  {
    q: '어디에서, 누가 사용하나요?',
    a: '피부관리실, 에스테틱 센터, 클리닉 관리실 등에서 교육을 받은 전문가가 사용합니다. 압력으로 앰플을 전달하는 기기라 올바르고 효율적으로 쓰려면 사용 교육이 꼭 필요하며, 도입하시면 사용 교육을 함께 진행합니다.',
  },
  {
    q: '어떤 부위에 사용할 수 있나요?',
    a: '얼굴·목, 두피, 바디, 스페셜(고기능 앰플용) 4가지 모드가 있습니다. 모드마다 강도를 9단계로 조절할 수 있습니다. 단, 눈꺼풀 위와 안구 가까이에는 사용하지 않습니다.',
  },
  {
    q: '어떤 앰플을 사용하나요?',
    a: '더셀젯 전용 아톤플러스(ATON PLUS) 앰플 6종(RS, LS, CS, HS, MS, FS)이 있습니다. 0.5mL 전용 실린더, 어댑터, 캡을 사용하며 시중 제품과도 호환됩니다.',
  },
  {
    q: '보증과 A/S는 어떻게 되나요?',
    a: '구입일로부터 1년간 전자부품, 전원부, 구동부 등 주요 부품을 무상 보증합니다. 실린더, 앰플, 케이블 같은 소모품은 제외되며, 정식 유통 경로로 구입한 제품에 한합니다. 핸드피스 수명은 약 100만 샷입니다.',
  },
  {
    q: '장비를 직접 보고 상담받을 수 있나요?',
    a: '네. 카카오톡 채널 「THE CELLJET」 채팅, 문자, 전화(010-7781-6533), 아래 상담 신청 양식 중 편한 방법으로 연락 주세요. 장비 시연과 도입 상담 일정을 잡아 드립니다.',
  },
];

// 전체 사양 (매뉴얼 Chapter 7 그대로)
export const specSheet = [
  ['제품명', 'Cosmetic Delivery System'],
  ['모델', 'SUMI THE CELLJET'],
  ['제조사 · 원산지', 'I LASER LAB (아이레이저랩) · 대한민국'],
  ['작동 방식', '전자기 구동 방식 (Electromagnetic Drive System)'],
  ['분사 압력', '약 20~25 MPa'],
  ['펄스 지속 시간', '7~17 ms (36단계 제어)'],
  ['최대 연속 샷', '최대 5 Hz (바디 모드 1 Hz 단발)'],
  ['노즐 지름', '약 130~150 ㎛'],
  ['강도', '모드별 9단계'],
  ['메모리', '5개 설정 저장'],
  ['조작부', '10.1인치 컬러 LCD 터치스크린'],
  ['전원 입력', 'AC 100~240V, 50/60Hz'],
  ['최대 순간 소비전력', '360W'],
  ['무게', '약 4kg'],
  ['소음', '65dB 미만'],
  ['사용 환경', '10~30℃, 습도 80% 이하'],
  ['보호 기능', '스마트 안정화 · 온도 감시 (약 70℃ 자동 정지)'],
  ['핸드피스 수명', '약 100만 샷'],
  ['안전 등급', 'Class I / Type B'],
  ['인증', 'KC 적합등록(R-R-IL6-SUMI THE CELLJET), CE(LVD·EMC), RoHS'],
  ['보증', '구입일로부터 12개월 (소모품 제외)'],
];

// 앰플 주요 원료: 소개서 p.28~32에 적힌 원료명만 (효능 문구 없음). FS·MS는 소개서에 원료표가 없음
export const ampouleIngredients = {
  RS: ['PDRN (Sodium DNA)', 'Centella Asiatica Extract', 'Chaenomeles Sinensis Extract', 'Paeonia Lactiflora Extract', '1,2-Hexanediol'],
  LS: ['PDRN (Sodium DNA)', 'Acetyl Hexapeptide-8', 'Beta-Glucan', 'Bromelain', 'Carnitine'],
  CS: ['PDRN (Sodium DNA)', 'Vitamin C Derivative', 'Niacinamide', 'Glutathione', 'Arbutin'],
  HS: ['PDRN (Sodium DNA)', 'PVM/MA Copolymer', 'Hydrolyzed Collagen', 'Acetyl Hexapeptide-8', 'Allantoin'],
  MS: ['PDRN (Sodium DNA)', 'Sodium Hyaluronate', 'Oligopeptide-29', 'Adenosine'],
  FS: ['PDRN (Sodium DNA)', 'Palmitoyl Pentapeptide-4', 'Acetyl Hexapeptide-8', 'Adenosine', 'Trehalose'],
};

export const accessories = [
  // 2026-12-10 카이 요청: 사진·이름을 카이가 준 이미지대로 (구성·개수는 사이트에 안 씀 — 카이 결정, 구성 안내는 별도 이미지)
  { img: '/images/acc-syringe.webp', name: '실린더', desc: '앰플을 담는 0.5mL 일회용 실린더' },
  { img: '/images/acc-adapter.webp', name: '어댑터', desc: '앰플 바이알과 실린더를 연결' },
  { img: '/images/acc-cap.webp', name: '실린더 캡', desc: '충전한 실린더를 막는 캡' },
];

// 전후 비교 사례. ⚠️ 아래 항목이 모두 채워지고 consent가 true인 사례만 화면에 나온다
// 사진은 public/images/ba/ 에 넣는다. 기준: 02_고객사/더셀젯/전후사진_가이드.md
// 예시:
// {
//   area: '얼굴 (볼 · 턱선)',            // 관리 부위
//   before: '/images/ba/case1-before.webp',
//   after: '/images/ba/case1-after.webp',
//   sessions: '1회',                      // 관리 횟수
//   period: '관리 직후',                  // 전·후 촬영 간격 (예: 관리 직후, 4주 후)
//   shotDate: '2026-10-20',               // 촬영일
//   place: '',                            // 촬영 장소 (선택)
//   ampoule: 'ATON PLUS MS',              // 사용 앰플 (선택)
//   mode: 'FACE & NECK · 5단계',          // 모드·강도 (선택)
//   consent: true,                        // 본인 사진 게재 동의서 받음
// },
export const beforeAfter = [
  // 2026-11-03 공개 (카이 결정: 대표님 게재 동의 받음 — 동의서 사본은 나중에 받기). 눈 가림 요청 → 눈 모자이크
  // 아직 못 받은 것: 얼굴 촬영일·횟수·간격·앰플, 두피 앰플, 보정 여부 → 받으면 아래 칸만 채우면 됨
  {
    area: '얼굴', area_en: 'Face', area_zh: '面部',
    title: '얼굴 피부결 · 톤 관리', title_en: 'Face: Skin Texture & Tone Care', title_zh: '面部肤质 · 肤色护理',
    before: '/images/ba/face2-before.webp', after: '/images/ba/face2-after.webp', ratio: '3 / 4',
    mode: 'FACE & NECK',
    consent: true, labeled: false,
  },
  {
    // 2026-11-05 공개 (카이: 관리자는 이수미 대표, 관리 받은 분 게재 동의 받음)
    // 사진 위에 덧붙여 있던 허리둘레 숫자(75.3 / 67.5) 글자만 지움 (2026-11-05 카이 결정). 몸·줄자는 손대지 않음
    // ⚠️ '다이어트' 대신 '복부 바디 관리'로 표기. 체중·체지방 감소처럼 읽히는 문구는 쓰지 않기 (미용기기)
    area: '복부', area_en: 'Abdomen', area_zh: '腹部',
    title: '복부 바디 관리', title_en: 'Abdomen: Body Care', title_zh: '腹部身体护理',
    before: '/images/ba/abdomen-before.webp', after: '/images/ba/abdomen-after.webp',
    mode: 'BODY',
    caution: '관리 전 · 후 허리둘레를 줄자로 잰 사례로, 측정 위치 · 자세 · 시점에 따라 수치가 달라질 수 있으며 체중 · 체지방 감소 효과를 뜻하지 않습니다.',
    caution_en: 'Waist measurements were taken with a tape measure before and after care. Figures can vary with measuring position, posture and timing, and do not indicate weight or body-fat reduction.',
    caution_zh: '本案例为护理前后用卷尺测量腰围，数值会因测量位置、姿势及时间而有所不同，不代表体重或体脂减少的效果。',
    consent: true, labeled: false, // 2026-11-05 사진 오른쪽의 Before/After 글자를 잘라 내고 사이트 표시(왼쪽 BEFORE · 오른쪽 AFTER)로 바꿈
  },
  {
    area: '두피', area_en: 'Scalp', area_zh: '头皮',
    title: '두피 관리', title_en: 'Scalp Care', title_zh: '头皮护理',
    before: '/images/ba/scalp-before.webp', after: '/images/ba/scalp-after.webp',
    mode: 'SCALP',
    sessions: '10회 (주 1회)', sessions_en: '10 sessions (once a week)', sessions_zh: '10次（每周1次）',
    period: '2026-08-04 ~ 2026-10-22',
    shotDate: '2026-08-04 · 2026-10-22',
    caution: '두피 · 모발 컨디션 관리 사례이며, 탈모의 치료 · 예방 효과를 뜻하지 않습니다. 전 · 후 촬영 조명과 각도에 차이가 있습니다.',
    caution_en: 'This is a scalp and hair condition care case and does not indicate treatment or prevention of hair loss. Lighting and angle differ between the before and after photos.',
    caution_zh: '本案例为头皮及头发状态护理，不代表治疗或预防脱发的效果。护理前后拍摄的光线和角度有所不同。',
    consent: true, labeled: false,
  },
];

// 사용 후기. ⚠️ consent: true + 이름 표시 방식 + 작성일이 모두 있어야 화면에 나온다 (없으면 칸 자체가 숨겨짐)
// 받는 방법: 02_고객사/더셀젯/더셀젯_후기·관리가이드_요청서 (거래처 원장님·관리사 대상, 의사 추천 후기는 받지 않음)
// 예시:
// {
//   name: '김OO 원장',                     // 동의한 표시 방식 그대로 (실명 / 이니셜 / 익명)
//   shop: 'OO 피부관리실 · 서울',          // 공개 동의한 경우만
//   period: '6개월 사용',                  // 사용 기간
//   text: '앰플이 덜 튀어서 ...',          // 받은 문장 그대로 (효과 단정·질병 표현은 대표님 확인 후 수정)
//   text_en: '', text_zh: '',              // 번역 (번역 게재 동의한 경우만)
//   date: '2026-11',                       // 작성 시기
//   paid: false,                           // 장비 무상 제공·할인 등 대가가 있었으면 true → "대가를 받은 후기" 표시
//   consent: true,                         // 게재 동의서 받음
// },
export const reviews = [];

// 관리 가이드 (부위별 사용 안내). ⚠️ 대표님·제조사 교육 자료로 확인된 내용만. confirmed: true 인 항목만 화면에 나온다
// 효과·횟수 약속 금지 (예: "주 2회면 탄력 +40%" ✕) — 사용 방법만
// 예시:
// {
//   area: '얼굴 · 목', area_en: 'Face & Neck', area_zh: '面颈',
//   mode: 'FACE & NECK',
//   intensity: '3~5단계',  intensity_en: 'Level 3–5', intensity_zh: '3~5 档',
//   hz: '3 Hz',
//   ampoule: 'ATON PLUS MS',
//   steps: ['세안 후 피부 정돈', '...'], steps_en: [...], steps_zh: [...],
//   time: '약 10분', time_en: 'About 10 min', time_zh: '约 10 分钟',
//   caution: '눈 주위·눈꺼풀 사용 금지', caution_en: '...', caution_zh: '...',
//   source: '제조사 교육 자료 (2026-11)',
//   confirmed: true,
// },
// 2026-11-20 채움: 대표님이 준 제조사 제품 소개서(「더셀젯 비침습 인젝터」 p.3)의 모드별 단계·부위 기준
// ⚠️ 소개서의 '통증·다이어트·림프절 순환' 표현은 미용기기 기준에 맞게 바꿈. 눈가·눈밑은 '눈꺼풀·안구 제외'를 붙임 (대표님 확인 필요)
const SRC = '제조사 제품 소개서 (2026-11)';
// 사용 방법 영상 (2026-12-07 업로드, 카이 채널). 언어별로 자막이 박힌 영상이 따로 있음
export const howToVideo = {
  ko: { id: 'rUCDRRxvrWw', uploadDate: '2026-12-02T10:00:06-08:00' },
  en: { id: 'zUWtmcKkTpo', uploadDate: '2026-12-07T00:10:32-08:00' },
  zh: { id: 'hbvh5cKQMgE', uploadDate: '2026-12-07T00:15:22-08:00' },
  duration: 'PT5M38S',
  // 챕터 시작 시각(초) — 세 언어 같은 편집본. 이름은 i18n의 video.ch
  chapters: [0, 24, 50, 83, 110, 155, 180, 210, 235, 265, 281, 320],
};

export const careGuide = [
  {
    area: '얼굴 · 목', area_en: 'Face & Neck', area_zh: '面部 · 颈部', mode: 'FACE & NECK',
    levels: [['1~3단계', '이마 · 미간 · 눈가 · 눈밑 (눈꺼풀 위와 안구 가까이는 제외)'], ['4~6단계', '중안면 · 코 · 콧등 · 입가 · 턱라인'], ['7~9단계', '목 · 턱 아래']],
    levels_en: [['Level 1–3', 'Forehead, glabella, eye area, under-eye (never on the eyelids or close to the eyeball)'], ['Level 4–6', 'Mid-face, nose, nasal bridge, mouth corners, jawline'], ['Level 7–9', 'Neck, under the chin']],
    levels_zh: [['1~3 档', '额头 · 眉间 · 眼周 · 眼下（眼睑及眼球附近除外）'], ['4~6 档', '面中部 · 鼻部 · 鼻梁 · 嘴角 · 下颌线'], ['7~9 档', '颈部 · 下巴下方']],
    source: SRC, source_en: 'Manufacturer product brochure (2026-11)', source_zh: '制造商产品介绍资料（2026-11）', confirmed: true,
  },
  {
    area: '두피', area_en: 'Scalp', area_zh: '头皮', mode: 'SCALP',
    levels: [['1~3단계', '헤어라인 · 옆머리(측두부) · 앞머리(전두부)'], ['4~6단계', '뒷머리(후두부) · 정수리'], ['7~9단계', '목덜미']],
    levels_en: [['Level 1–3', 'Hairline, sides (temporal), front (frontal)'], ['Level 4–6', 'Back of the head (occipital), crown'], ['Level 7–9', 'Nape of the neck']],
    levels_zh: [['1~3 档', '发际线 · 两侧（颞部）· 前额（额部）'], ['4~6 档', '后脑（枕部）· 头顶'], ['7~9 档', '后颈']],
    source: SRC, source_en: 'Manufacturer product brochure (2026-11)', source_zh: '制造商产品介绍资料（2026-11）', confirmed: true,
  },
  {
    area: '바디', area_en: 'Body', area_zh: '身体', mode: 'BODY',
    levels: [['1~3단계', '림프 라인을 따라 가볍게 하는 순환 케어'], ['4~6단계', '팔뚝 · 등 · 허벅지 등 부분 바디 관리'], ['7~9단계', '복부 바디 관리']],
    levels_en: [['Level 1–3', 'Gentle circulation care along the lymph lines'], ['Level 4–6', 'Targeted body care: upper arms, back, thighs'], ['Level 7–9', 'Abdomen body care']],
    levels_zh: [['1~3 档', '沿淋巴线轻柔的循环护理'], ['4~6 档', '上臂 · 背部 · 大腿等局部身体护理'], ['7~9 档', '腹部身体护理']],
    source: SRC, source_en: 'Manufacturer product brochure (2026-11)', source_zh: '制造商产品介绍资料（2026-11）', confirmed: true,
  },
  {
    area: 'Y존 등 민감 부위', area_en: 'Y-zone & sensitive areas', area_zh: 'Y区等敏感部位', mode: 'SPECIAL',
    levels: [['1~3단계', '외음부 주변 피부'], ['4~6단계', 'Y존(서혜부)'], ['7~9단계', '골반 · 엉덩이 아래']],
    levels_en: [['Level 1–3', 'Skin around the vulva'], ['Level 4–6', 'Y-zone (groin)'], ['Level 7–9', 'Pelvis, under the buttocks']],
    levels_zh: [['1~3 档', '外阴周围皮肤'], ['4~6 档', 'Y区（腹股沟）'], ['7~9 档', '骨盆 · 臀下']],
    source: SRC, source_en: 'Manufacturer product brochure (2026-11)', source_zh: '制造商产品介绍资料（2026-11）', confirmed: true,
  },
];
