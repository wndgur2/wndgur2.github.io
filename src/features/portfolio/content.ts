/**
 * 이력서·포트폴리오의 단일 원본.
 * - /portfolio 페이지와 PDF가 모두 이 데이터를 그린다.
 * - 공개 페이지이므로 전화번호·주소·생년월일은 넣지 않는다.
 */

export interface PortfolioLink {
  label: string
  href: string
}

export interface FeaturedProject {
  id: string
  title: string
  subtitle: string
  period: string
  team: string
  role: string
  /** 수상·운영 등 한눈에 보여 줄 한 줄 */
  badge?: string
  /** 진행 중, 서버 이전 중 등 현재 상태 */
  status?: string
  thumbnail?: string
  stack: string[]
  summary: string
  why?: { question: string; answer: string }[]
  contributions: string[]
  results: string[]
  links: PortfolioLink[]
}

export interface SideProject {
  id: string
  title: string
  period: string
  summary: string
  stack: string[]
  thumbnail?: string
  links: PortfolioLink[]
}

export const PROFILE = {
  name: '이중혁',
  nameEn: 'Junghyeok Lee',
  title: '운영까지 책임지는 프론트엔드 개발자',
  tagline: '제품을 만들고 끝내지 않고, 운영하면서 다듬습니다.',
  email: 'dkandjsl@gmail.com',
  github: 'https://github.com/wndgur2',
  blog: 'https://wndgur2.github.io',
  updated: '2026.12',
}

export const ABOUT = [
  '군 복무 중 브라우저 물리엔진을 만들면서 웹의 가능성에 빠져 개발자가 되었습니다.',
  'SSAFY 12기에서 SNS, 크로스 플랫폼 스토어, 실시간 경매, 임베디드, 3D 게임까지 여러 도메인의 프로젝트를 기획·개발·운영했고, 수료 후에도 AI 채팅, 회고 앱, 파티게임, 웨어러블까지 직접 만들어 배포하고 있습니다.',
  '가장 크게 배운 것은 만들어 두는 것과 실제로 운영하는 것은 다르다는 점입니다. 배포 파이프라인, 서버 이전, 사용자 피드백 반영처럼 출시 이후의 시간을 책임지는 일이 가장 즐겁습니다.',
  '요즘은 AI 코딩 에이전트와 함께 일합니다. 의도와 설계 결정을 문서로 먼저 고정하고, 테스트와 린트로 경계를 지키게 해서 혼자서도 빠르고 단단하게 만드는 방법을 다듬고 있습니다.',
]

export const HIGHLIGHTS = [
  { value: '5관왕', label: 'SSAFY 12기 수상', detail: '우수 수료 22/1,000 · 전시 2위 · 기업연계 1위 · 공통 1위 · 성적 1위' },
  { value: '−90%', label: 'Cat Chess 렌더 비용', detail: 'Object Pool 도입 · 출시 첫 달 300명+ 접속' },
  { value: '42 → 89', label: '블로그 Lighthouse', detail: 'LCP −1.5s · TBT −350ms · CLS −0.547 · 호스팅 비용 0원' },
  { value: '+70%', label: 'Bee Careful 격추 정확도', detail: '1m · 10타겟 × 3회 = 30회 발사 기준' },
  { value: '7개', label: '2026년 새로 만든 1인 프로젝트', detail: '앱 · 게임 · 웨어러블 · macOS 앱 · 에셋 도구, 대부분 배포까지' },
]

export const FEATURED: FeaturedProject[] = [
  {
    id: 'memento',
    title: 'Memento',
    subtitle: '추억 아카이빙 SNS',
    period: '2025.09 –',
    team: '5인',
    role: 'Frontend Lead · Infra · npm 배포',
    badge: '2025.10 오픈 후 직접 운영',
    status: '서버 이전 중',
    thumbnail: '/images/memento.jpeg',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind', 'SSE', 'PWA', 'Docker', 'GitHub Actions', 'Nginx', 'Storybook'],
    summary:
      'SSAFY 수료 후 동기들과의 커뮤니티를 이어 가기 위해 원본 화질 보존에 집중한 아카이빙 SNS를 기획·개발·운영했습니다.',
    why: [
      { question: '왜 자가 호스팅?', answer: '원본 화질 저장이 핵심이라 트래픽이 운영 비용의 대부분이 될 것으로 보고, 종량제 클라우드 대신 고정 비용 구조를 골랐습니다.' },
      { question: '왜 dev/prod 분리?', answer: '변경이 잦은 사이드 프로젝트에서 운영자가 손대지 않아도 재현되는 배포가 필요했습니다.' },
    ],
    contributions: [
      'Figma 기반 화면 설계·구현, SSE 실시간 알림과 PWA 푸시',
      'Google Maps 마커 클러스터링·장소 검색',
      'Docker로 dev/prod 분리, GitHub Actions CI/CD, 자가 호스팅 네트워크 구축',
      '반복되던 모달 패턴을 의존성 0 라이브러리로 분리해 npm `sam-react-modal` 배포',
    ],
    results: ['SSAFY 동기 20명 실사용', 'npm 라이브러리 1건 배포', '호스팅 장비 교체로 Oracle Cloud 서버로 이전 중'],
    links: [
      { label: 'GitHub', href: 'https://github.com/mmt-12/front-end' },
      { label: 'npm', href: 'https://www.npmjs.com/package/sam-react-modal' },
    ],
  },
  {
    id: 'pwandora',
    title: 'PWAndora',
    subtitle: '삼성전자 무선사업부 연계 · 스마트 가전 PWA 스토어',
    period: '2025.02 – 2025.04',
    team: '6인',
    role: 'Frontend (구조 설계 · JS Bridge · 반응형)',
    badge: '기업연계 6팀 中 1위',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind', 'i18n', 'Vite', 'Tizen', 'Android'],
    summary: '스마트 가전에 부족한 앱을 웹의 PWA로 채우기 위해, PWA 수집 크롤러와 가전용 스토어 앱을 만들었습니다.',
    why: [
      { question: '왜 PWA + JS Bridge?', answer: '8주 안에 Android와 TizenOS를 모두 지원해야 했습니다. 한 웹앱에서 두 OS의 네이티브 기능을 부르면 빌드·QA 부담이 절반으로 줄었습니다.' },
    ],
    contributions: [
      '요구사항 명세 기반 전체 서비스 구조를 설계해 팀에 제안',
      'Android·TizenOS 네이티브를 한 웹앱에서 공통 호출하는 JS Bridge (JS Injection / Content Window)',
      '가전 디스플레이 해상도별 반응형 UI',
      'Tizen 웹 엔진의 CSS 비호환을 피하려고 Tailwind 버전을 낮추는 결정',
    ],
    results: ['삼성전자 무선사업부 평가 6팀 中 1위', 'SSAFY 기업연계프로젝트 우수상'],
    links: [],
  },
  {
    id: 'ddangddangddang',
    title: '땅땅땅',
    subtitle: 'AI 중고 경매 PWA',
    period: '2025.01 – 2025.02',
    team: '6인',
    role: 'Frontend (FSD 도입 · 실시간 UI · QA)',
    badge: '공통프로젝트 8팀 中 1위',
    stack: ['React', 'TypeScript', 'Tailwind', 'TanStack Query', 'WebSocket', 'PWA'],
    summary: '중고 거래의 가격 책정 어려움을 경매로 푸는 플랫폼입니다.',
    why: [
      { question: '왜 FSD?', answer: '6인 팀, 큰 도메인에서 책임 경계와 확장성을 먼저 확보하려고 Feature-Sliced Design을 도입했습니다.' },
    ],
    contributions: [
      '경매 시작·종료·입찰 이벤트의 실시간 UI 동기화 (WebSocket)',
      'UTC 기반 글로벌 시차 처리, PWA 웹 푸시',
      '외부 컨설턴트 QA 3회 + 내부 QA로 Spinner·Reflow·중복 클릭·예외 케이스 마감',
    ],
    results: ['8팀 中 1위 우수팀 — 사용자 경험 디테일이 평가의 차별점'],
    links: [],
  },
  {
    id: 'loop',
    title: 'Loop',
    subtitle: 'AI 코치와 함께하는 회고 앱',
    period: '2026.05 –',
    team: '1인',
    role: '기획 · 모바일 · 서버리스 백엔드',
    badge: 'Android + 웹(PWA) 배포',
    status: '진행 중',
    thumbnail: '/images/loop.jpeg',
    stack: ['Expo', 'React Native', 'TypeScript', 'TanStack Query', 'Supabase', 'Edge Functions', 'LLM'],
    summary: '스스로 남긴 피드백을 AI 코치 Loopie가 구조화해, 되돌아보기를 목표 달성으로 잇는 앱입니다.',
    why: [
      { question: '왜 상시 서버 없이?', answer: '혼자 운영하는 앱이라 Supabase(Postgres·Auth·RLS)와 Edge Functions만으로 서버 관리 비용을 0으로 두었습니다.' },
    ],
    contributions: [
      'LLM 어댑터로 Gemini·Anthropic·OpenAI 교체 가능, SSE 스트리밍과 JSON 폴백',
      'AI는 제안(proposal)만 하고 사용자가 확인해야 DB에 반영되는 구조',
      '디자인 시스템을 내부 패키지(@loop/ui)로 분리한 npm workspaces 모노레포',
      'Loopie 품질 평가 시나리오(evals)와 설계 결정 기록(ADR)',
      'Google Play 정책 대응: 인앱 약관, AI 생성 고지, 답변 신고',
    ],
    results: ['Expo 한 코드베이스로 Android와 웹(PWA) 배포', 'RLS·GRANT, Edge 런타임, SSE CRLF 등 운영 이슈를 글로 정리'],
    links: [
      { label: '웹', href: 'https://loop-green-omega.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/wndgur2/loop' },
      { label: '글', href: '/post/loop' },
    ],
  },
  {
    id: 'chatty',
    title: 'Chatty',
    subtitle: 'AI가 먼저 말을 거는 실시간 채팅',
    period: '2026.04 –',
    team: '1인',
    role: '풀스택 · 인프라',
    status: '서버 이전 중',
    thumbnail: '/images/chatty.jpeg',
    stack: ['React', 'NestJS', 'Socket.IO', 'Prisma', 'MySQL', 'Qdrant', 'Ollama', 'Docker', 'GHCR'],
    summary: '스케줄러가 대화를 주기적으로 평가해 AI가 먼저 메시지를 보낼 수 있게 만든 LLM 채팅 앱입니다.',
    contributions: [
      'Socket.IO 스트리밍 (누적 문자열 방식으로 바꿔 유실·순서 문제 제거)',
      'Proactive 메시지 평가와 지수 backoff, 연속 3회 제한으로 폭주 방지',
      'Qdrant 벡터 검색 + 구조화 메모리로 장기 기억',
      '게스트 세션 → 회원 병합을 한 트랜잭션으로',
      'ARM64 이미지 빌드 → GHCR → SSH 배포, 최신 SHA가 아니면 배포 중단',
    ],
    results: ['로컬 LLM(Ollama)만으로 비용 없이 운영'],
    links: [{ label: '글', href: '/post/chatty' }],
  },
  {
    id: 'bee-careful',
    title: 'Bee Careful',
    subtitle: 'CV 기반 꿀벌 케어 솔루션',
    period: '2025.04 – 2025.05',
    team: '6인',
    role: 'Frontend · 격추 장치 HW/펌웨어',
    badge: '전국 150팀 中 전시 2위',
    stack: ['React', 'TypeScript', 'Recharts', 'Raspberry Pi', 'PWM'],
    summary: '꿀벌 감소의 원인인 병충해와 말벌 피해를 CV 진단과 CV 기반 격추 장치로 다뤘습니다. 양봉장을 직접 찾아가 작업 흐름을 반영했습니다.',
    contributions: [
      '질병 진단 화면과 Recharts 통계 시각화',
      'Raspberry Pi 레이저·모터 격추 장치, 구면좌표계 기반 모터 제어',
      'PWM + Feed-forward로 정밀 제어, 물리 오차를 SW로 보정',
    ],
    results: ['격추 정확도 약 33% → 약 56% (+70%, 1m · 30회 발사)', '전시발표회 우수상'],
    links: [{ label: '데모 영상', href: 'https://youtu.be/HjnNlpA3mOY' }],
  },
  {
    id: 'cat-chess',
    title: 'Cat Chess',
    subtitle: '3D 온라인 대전 게임 · SSAFY 입과 전 개인 프로젝트',
    period: '2023.12 – 2024.04',
    team: '1인',
    role: '기획 · 풀스택 · 배포 · 운영',
    badge: '출시 첫 달 300명+',
    status: '서버 이전 중',
    thumbnail: '/images/cat-chess.jpeg',
    stack: ['three.js', 'JavaScript', 'Node.js', 'Express', 'WebSocket', 'MongoDB', 'OAuth', 'AWS EC2'],
    summary: '설치 없이 브라우저에서 바로 하는 3D 오토배틀러입니다. 기획부터 에셋, 서버, 운영까지 혼자 했습니다.',
    contributions: [
      '매 프레임 3D 객체를 만들고 버리던 구조를 Object Pool로 바꿔 렌더 비용 90% 절감',
      'WebSocket 유저 매칭과 자동 전투 로직, Google OAuth',
      'SSR + Hydration, AWS EC2 배포와 로그 기반 운영',
    ],
    results: ['커뮤니티 홍보만으로 첫 달 300명+ 접속', '운영 중 버그를 겪으며 제품 책임감을 배운 출발점'],
    links: [
      { label: 'GitHub', href: 'https://github.com/wndgur2/cat-chess' },
      { label: '글', href: '/post/project-cat-chess' },
    ],
  },
  {
    id: 'blog',
    title: '개인 기술 블로그',
    subtitle: 'wndgur2.github.io · 지금 보고 있는 사이트',
    period: '2024.05 –',
    team: '1인',
    role: '풀스택 · DevOps · 성능',
    badge: '호스팅 비용 0원',
    thumbnail: '/images/wndgur2.github.io.jpeg',
    stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'GitHub Actions', 'GitHub Pages'],
    summary: '사용자 입력이 필요 없는 도메인이라 정적 사이트로 판단하고, GitHub API로 글을 모아 빌드하는 구조로 만들었습니다.',
    contributions: [
      'Lighthouse 42 → 89: 이미지 압축·우선순위, 모달 lazy, 뷰포트 채집 defer, 크기 고정',
      '빌드 시 글마다 정적 HTML·sitemap 생성(SEO), 이미지 미러링',
      'Claude로 글마다 개념을 뽑아 만든 지식 그래프 페이지',
      '디자인 토큰 + Stylelint 규칙으로 색·간격·글자 크기를 강제',
    ],
    results: ['서버 0대, 호스팅 비용 0원', '이 포트폴리오 페이지도 같은 데이터로 PDF까지 생성'],
    links: [
      { label: 'GitHub', href: 'https://github.com/wndgur2/wndgur2.github.io' },
      { label: '성능 개선 글', href: '/post/b88b574af2d3822eb2a6560c3efc9bfd48dab99df6c6f60aef8a2c8eabc923b6' },
    ],
  },
]

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: 'playmore',
    title: 'Playmore',
    period: '2026.10',
    summary: '한 공간의 8~12명이 각자 폰으로 하는 파티게임. 서버 권위 + 순수 함수 게임 로직, 비밀 누출 테스트와 12인 봇 시뮬레이션.',
    stack: ['React', 'Socket.IO', 'Phaser', 'Fly.io'],
    thumbnail: '/images/playmore.jpeg',
    links: [{ label: '플레이', href: 'https://playmore.fly.dev' }, { label: '글', href: '/post/playmore' }],
  },
  {
    id: 'feelers',
    title: 'The Feelers',
    period: '2026.08 –',
    summary: '수백 마리가 동시에 움직이는 서바이버 장르 웹 게임. 물리 엔진 없이 공간 해시·풀링·배칭으로 성능 확보, 그림과 소리는 전부 절차 생성.',
    stack: ['Phaser 4', 'TypeScript', 'WebAudio', 'PWA'],
    thumbnail: '/images/feelers.jpeg',
    links: [{ label: '플레이', href: 'https://feelers-theta.vercel.app' }, { label: '글', href: '/post/feelers' }],
  },
  {
    id: 'polygraphics',
    title: 'PolyGraphics',
    period: '2026.08 –',
    summary: '게임 그림과 소리를 JSON 문서로 쓰고 디자인 토큰에 맞춰 결정적으로 렌더링하는 에셋 시스템. Feelers·Playmore가 사용.',
    stack: ['TypeScript', 'zod', 'SVG', 'Phaser', 'Godot'],
    thumbnail: '/images/polygraphics.jpeg',
    links: [{ label: '갤러리', href: 'https://poly-graphics.vercel.app' }, { label: '글', href: '/post/polygraphics' }],
  },
  {
    id: 'owl',
    title: 'Owl',
    period: '2026.10 –',
    summary: '하루를 기록하는 목걸이형 웨어러블. Zephyr 펌웨어, BLE 프로토콜, Android 앱까지. 기록은 폰 밖으로 나가지 않는다.',
    stack: ['Zephyr', 'BLE', 'Kotlin', 'Compose'],
    thumbnail: '/images/owl.jpeg',
    links: [{ label: '글', href: '/post/owl' }],
  },
  {
    id: 'task-panel',
    title: 'TaskPanel',
    period: '2026.12',
    summary: '큰 작업의 현재 단계·D-day·긴급도를 늘 띄워 두는 macOS 앱. CLI와 에이전트 스킬, 8개 언어.',
    stack: ['Swift', 'SwiftUI', 'macOS'],
    thumbnail: '/images/task-panel.jpeg',
    links: [{ label: '사이트', href: 'https://wndgur2.github.io/task-panel/' }, { label: '글', href: '/post/task-panel' }],
  },
  {
    id: 'octopus',
    title: 'Find The Octopus',
    period: '2025.11 –',
    summary: '그림과 추리로 숨은 문어를 찾는 실시간 멀티플레이 라이어 게임.',
    stack: ['React', 'WebSocket', 'Express'],
    thumbnail: '/images/octopus.jpeg',
    links: [{ label: '글', href: '/post/octopus' }],
  },
]

export const STACKS = [
  {
    group: 'Client',
    items: [
      { name: 'React · TypeScript', level: 3, note: '10개+ 프로젝트 · FSD · CDD/Storybook · TanStack Query · Zustand · npm 배포' },
      { name: 'CSS · Tailwind', level: 3, note: '디자인 토큰 · Stylelint 규칙 · 반응형' },
      { name: 'Canvas · three.js · Phaser', level: 2, note: '3D 게임, 2D 게임, 에디터 직접 구현 · 렌더 성능 최적화' },
      { name: 'React Native (Expo)', level: 2, note: 'Loop Android·웹 배포' },
      { name: 'PWA', level: 3, note: '웹 푸시 · 오프라인 · JS Bridge' },
    ],
  },
  {
    group: 'Server',
    items: [
      { name: 'Node.js · Express · NestJS', level: 2, note: 'REST + WebSocket/Socket.IO 실시간 서버' },
      { name: 'Supabase · Postgres', level: 2, note: 'RLS · Edge Functions · 서버리스 운영' },
      { name: 'MySQL · MongoDB · Prisma', level: 2, note: '스키마 설계 · 인덱스 · ORM' },
      { name: 'LLM 연동', level: 2, note: 'Ollama · Gemini · Anthropic · OpenAI 어댑터 · 스트리밍 · 벡터 검색' },
    ],
  },
  {
    group: 'Infra',
    items: [
      { name: 'Docker · GitHub Actions · Nginx', level: 2, note: 'dev/prod 분리 · CI/CD · ARM64 이미지' },
      { name: 'Vercel · Fly.io · AWS EC2 · OCI', level: 2, note: '서비스 성격에 맞춰 호스팅 선택' },
      { name: '임베디드', level: 1, note: 'Raspberry Pi PWM 제어 · Zephyr RTOS · BLE' },
    ],
  },
]

export const EDUCATION = [
  { period: '2024.07 – 2025.06', title: 'SSAFY 12기 웹 개발 트랙', detail: '1,620시간 (코딩 집중 820 + 심화 프로젝트 800)' },
  { period: '2018.03 – 2024.02', title: '한경국립대학교 컴퓨터공학 학사', detail: '평점 4.16 / 4.50' },
]

export const AWARDS = [
  { date: '2025.06', title: 'SSAFY 12기 우수 교육생', detail: '수료 1,000명 中 22명' },
  { date: '2025.06', title: 'SSAFY 12기 전시발표회 우수상', detail: '전국 150팀 中 2위' },
  { date: '2025.04', title: 'SSAFY 12기 기업연계프로젝트 우수상 (삼성전자 무선사업부)', detail: '6팀 中 1위' },
  { date: '2025.02', title: 'SSAFY 12기 공통프로젝트 우수상', detail: '8팀 中 1위' },
  { date: '2024.11', title: 'SSAFY 12기 1학기 성적 우수상', detail: '20명 中 1등' },
]

export const CERTIFICATES = [
  { date: '2026.03', title: 'TOEIC 880' },
  { date: '2025.02', title: 'OPIc Intermediate High' },
  { date: '2024.12', title: 'SQLD' },
  { date: '2024.08', title: '삼성 SW 역량 검정 Professional' },
  { date: '2023.06', title: '정보처리기사' },
]
