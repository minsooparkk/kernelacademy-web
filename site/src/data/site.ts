/**
 * 사이트 전역 상수.
 *
 * ⚠️ 법인 정보의 상위 출처는 스킬 `커널스페이스-기본정보` 다.
 *    주소 이전·대표 변경이 있으면 그쪽을 먼저 고치고 여기로 내린다.
 *    ("4층 2호 → 4층 3호" 처럼 실제로 바뀐 전례가 있다.)
 *    이 파일이 site/ 안의 단일 출처이므로, 다른 곳에 값을 복제하지 않는다.
 */

export const SITE = {
  name: 'Kernel Academy',
  /** 커리큘럼 이름. 기관명과 섞지 않는다 (MIT ↔ OpenCourseWare). */
  curriculum: 'FAI',
  url: 'https://kernelacademy.io',
  tagline: '재무 AI 표준 커리큘럼. 전부 무료입니다.',
  description:
    '재무·회계 실무자가 AI를 실제 업무에 쓰도록 만든 무료 교육 프로그램입니다. 커리큘럼과 강의자료, 실습 데이터를 모두 공개합니다.',
} as const;

/** 발행 주체. 푸터·개인정보 처리방침에만 노출하고 본문·헤드라인에는 쓰지 않는다. */
export const COMPANY = {
  name: '주식회사 커널스페이스',
  nameEn: 'Kernelspace Co., Ltd.',
  ceo: '박상정',
  bizNo: '115-86-03754',
  address: '서울특별시 강남구 테헤란로2길 8, 4층 3호',
  site: 'https://www.kernelspace.io',
  email: 'hello@kernelspace.io',
} as const;

/**
 * Supabase 프로젝트 참조(Seoul). 접속 URL 과 브라우저 저장소 키가 여기서 갈라져 나온다.
 * 비밀이 아니다 — anon 키와 마찬가지로 공개를 전제로 한 값이고, 보호는 DB 의 RLS 가 한다.
 */
export const SUPABASE_REF = 'iyjixjebrjxqrrogxkcc';

/**
 * 유튜브 채널 — 캐주얼 유입 브랜드.
 * 06번의 2단 브랜드 구조: 「AI CFO Lab」(유입) → Kernel Academy(정식).
 * 사이트에서 언급할 때는 항상 소속을 함께 밝혀 두 이름이 한 사다리임을 보이게 한다.
 */
export const YOUTUBE = {
  name: 'AI CFO Lab',
  url: 'https://www.youtube.com/@AICFOLab',
  desc: '결산·회계기준 검토·리서치 자동화 시연',
} as const;

/**
 * 저자. 스키마의 author 와 화면의 바이라인이 같은 곳을 본다.
 * 누가 썼는지 화면에 보이지 않으면 검색·LLM 이 신뢰 신호로 세지 못한다.
 */
export const AUTHOR = {
  name: '박상정',
  title: '공인회계사',
  bio: 'KICPA AI 자문위원. 세종대학교 AI 재무분석 출강. 결산·세무 실무에 AI를 붙여 온 기록을 씁니다.',
  url: 'https://kernelacademy.io/about',
} as const;

/** 오프라인 부트캠프 경로. 같은 도메인 하위 경로에서 별도 프로젝트로 운영한다. */
export const BOOTCAMP_PATH = '/bootcamp/' as const;

/** GNB — 5개 상한 (14번 §2-1). 지금 3개. */
export const NAV = [
  {
    label: '소개',
    href: '/about',
    children: [
      { label: '우리는 누구인가', href: '/about' },
      { label: '교육위원회', href: '/about/committee' },
      { label: '자주 묻는 질문', href: '/about/faq' },
      { label: '자료 이용 조건', href: '/about/license' },
    ],
  },
  {
    label: '교육프로그램',
    href: '/program',
    children: [
      { label: '프로그램 소개', href: '/program' },
      { label: '기능별 훈련', href: '/program/blocks' },
      { label: '워크플로우', href: '/program/workflows' },
      { label: '오프라인 부트캠프', href: `${BOOTCAMP_PATH}?utm_source=kernelacademy&utm_medium=header` },
    ],
  },
  { label: '블로그', href: '/insights' },
  /** 유일한 행동 유도. 헤더 버튼 대신 메뉴 안에 두고 강조만 다르게 준다. */
  { label: '가입하기', href: '/join', cta: true },
] as const;

/** 같은 팀이 따로 운영하는 커뮤니티, 현장 강의, 공개 세법 도구. 커리큘럼 자체는 어떤 외부 도구도 요구하지 않는다. */
export const ECOSYSTEM_LINKS = [
  {
    key: 'chat',
    label: '실무자 오픈채팅',
    href: 'https://open.kakao.com/o/gAUK185h',
    body: '회계사, 세무사, 재무담당자가 실무에 AI를 쓰다 막힌 질문과 해결 사례를 매일 나눕니다. 누구나 들어올 수 있습니다.',
    sourceLabel: '카카오톡 오픈채팅',
    external: true,
    utm: false,
  },
  {
    key: 'bootcamp',
    label: '오프라인 부트캠프',
    href: BOOTCAMP_PATH,
    body: '강남역에서 반나절 또는 하루 동안 본인 노트북에 결과물을 만들어 가는 수업입니다. 일정과 수강료는 부트캠프 페이지에 있습니다.',
    sourceLabel: 'kernelacademy.io/bootcamp',
    external: false,
    utm: true,
  },
  {
    key: 'taxdoctor',
    label: 'TaxDoctor 세법 리서치',
    href: 'https://taxdoctorai.com/',
    body: '법, 시행령, 시행규칙을 한 화면에 펼치는 세법 3단보기와 공개 세법 MCP를 가입 없이 무료로 씁니다. 조문과 판례 번호가 붙은 검토 초안을 만드는 세무 검토 AI입니다.',
    sourceLabel: 'taxdoctorai.com',
    external: true,
    utm: true,
  },
] as const;

export type EcosystemMedium = 'header' | 'landing' | 'footer';

export function ecosystemHref(
  item: Pick<(typeof ECOSYSTEM_LINKS)[number], 'href' | 'utm'>,
  medium: EcosystemMedium,
): string {
  return item.utm ? `${item.href}?utm_source=kernelacademy&utm_medium=${medium}` : item.href;
}

/**
 * 블로그 분류. 바깥에서 안으로 좁혀 온다 —
 * 세상에서 무엇이 바뀌나 → 다른 조직은 어떻게 했나 → 나와 내 팀은 무엇을 하나.
 * 라벨·탭 id 를 여기서만 정의하고 목록·본문이 함께 읽는다.
 */
export const CATEGORIES = {
  트렌드: { key: 'trend', label: 'AI 트렌드' },
  사례: { key: 'case', label: '재무AX 성공사례' },
  커리어: { key: 'career', label: '커리어와 팀' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

/** 블록 6색 — CSS 변수와 짝을 맞춘다. 배지에는 항상 문자를 함께 넣는다(색각·흑백 인쇄 대응). */
export const BLOCK_IDS = ['R', 'C', 'P', 'J', 'V', 'D'] as const;

/** J·V 는 매트릭스에서 먼저 눈에 들어와야 한다 — 이 과정이 다른 AI 교육과 갈리는 두 칸. */
export const EMPHASIZED_BLOCKS = ['J', 'V'] as const;
