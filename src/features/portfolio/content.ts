/**
 * 이력서·포트폴리오의 단일 원본.
 * - 2026.05 Portfolio.pdf(24쪽) 내용을 그대로 옮긴 것이다. 문구는 원본을 따른다.
 * - /portfolio 페이지와 PDF가 모두 이 데이터를 그린다.
 * - 공개 페이지이므로 전화번호·주소·생년월일은 넣지 않는다.
 */

export interface PortfolioLink {
  label: string
  href: string
}

export interface PortfolioImage {
  src: string
  alt: string
}

export interface PortfolioProject {
  id: string
  /** 표지 제목 */
  title: string
  /** 표지 부제 */
  subtitle: string
  /** 목차에 붙는 한 줄 */
  tocNote: string
  /** 본문 제목 */
  heading: string
  cover: string
  background: string
  period: string
  team: string
  role?: string
  stack: string[]
  /** 주요 업무 제목 (원본마다 조금씩 다르다) */
  tasksTitle?: string
  tasks: string[]
  details: { text: string; sub?: string[] }[]
  results: string[]
  links: PortfolioLink[]
  images: PortfolioImage[]
}

export const PROFILE = {
  name: '이중혁',
  nameEn: 'Junghyeok Lee',
  title: '스스로 움직이는 개발자',
  email: 'dkandjsl@gmail.com',
  github: 'https://github.com/wndgur2',
  blog: 'https://wndgur2.github.io',
}

export const INTRO = [
  '안녕하세요. 기본기와 성장에 집중하고 있는 신입 개발자 이중혁입니다. 군 복무 중 사이버 지식정보방에서 브라우저를 활용한 물리엔진을 개발하며 브라우저의 가능성에 매력을 느껴 웹 개발자를 희망하게 되었고, 이후 다양한 프로젝트를 통해 관련 기술을 익혀왔습니다.',
  '컴퓨터공학 학사를 졸업하고 삼성청년SW·AI 아카데미에 입과하여 다양한 사람들과 협업하며 실무 경험을 쌓았습니다. 웹 게임부터 SNS, 크롤링 시스템, 하드웨어 장치까지 다양한 도메인의 프로젝트를 기획하고 개발, 운영하며 사용자에게 좋은 제품을 제공하는 것이 개발자의 역할이라는 점을 체감하고 있습니다.',
  '이러한 가치관을 가진 저의 가장 강력한 무기는 제품에 대한 책임감이라고 생각합니다. 이는 누가 시키지 않아도 스스로 움직일 수 있는 동력이 되어왔습니다. 경험이 없는 신입인 만큼 하나부터 열까지 배우겠다는 마음가짐으로 임하겠습니다. 잘 부탁드립니다.',
]

export const EDUCATION = [
  {
    date: '2024.07 – 2025.06',
    title: '삼성청년SW·AI아카데미 12기',
    detail: '웹 개발 전공 트랙',
  },
  {
    date: '2018.03 – 2024.02',
    title: '한경국립대학교 컴퓨터 공학 학사',
    detail: '학점 4.16 / 4.5',
  },
]

export const CERTIFICATES = [
  { date: '2023.06', title: '정보처리기사' },
  { date: '2024.12', title: 'SQLD' },
  { date: '2024.08', title: '삼성SW역량검정 Professional B형' },
  { date: '2026.03', title: 'TOEIC 880' },
  { date: '2025.02', title: 'OPIC Intermediate High' },
  { date: '2025.07', title: '2종 자동 운전면허' },
]

export const AWARDS = [
  {
    date: '2025.06',
    title: 'SSAFY 12기 우수 수료생',
    detail: '1000명 中 22명',
  },
  {
    date: '2025.06',
    title: 'SSAFY 전국 프로젝트 전시회 우수상',
    detail: '150팀 中 전시 2위',
  },
  {
    date: '2025.04',
    title: 'SSAFY 연계 프로젝트 우수상',
    detail: '6팀 中 1위',
  },
  {
    date: '2025.02',
    title: 'SSAFY 공통 프로젝트 우수상',
    detail: '8팀 中 1위',
  },
  { date: '2024.11', title: 'SSAFY 1학기 성적 우수상', detail: '20명 中 1등' },
]

export const STACKS: {
  group: string
  items: { name: string; notes: string[] }[]
}[] = [
  {
    group: 'Client',
    items: [
      {
        name: 'React 19',
        notes: [
          'CDD, 렌더링 최적화, React hooks',
          'Storybook, Jest 기반 TDD',
          'Feature-Sliced Design 기반 구조 설계',
          'TanStack-Query, Zustand, Rechart, emotion 활용',
          'sam-react-modal npm 라이브러리 개발',
        ],
      },
      {
        name: 'Typescript',
        notes: [
          '타입 정의를 통한 안정적인 시스템 설계',
          'Utility Type, Generic 활용',
          'tsconfig, eslint 기반 코드 컨벤션 정의',
        ],
      },
      {
        name: 'Javascript',
        notes: [
          '병렬 비동기 로직 설계 및 구현',
          'Canvas API 기반 물리엔진 애니메이션 및 이미지 편집 기능 구현',
        ],
      },
      {
        name: 'CSS',
        notes: ['media query 기반 반응형 UI', 'Tailwind CSS 활용'],
      },
      {
        name: 'HTML',
        notes: ['Semantic Tags 활용', 'Attributes, Accessibility 이해'],
      },
    ],
  },
  {
    group: 'Server',
    items: [
      {
        name: 'Spring Boot / Express.js',
        notes: [
          'Layered Architecture 구조 서버 구현',
          'REST API & Web Socket 통신 설계',
        ],
      },
      {
        name: 'MySQL',
        notes: [
          '정합성과 성능 병목을 고려한 동시성 설계',
          '인덱스 활용 조회 성능 개선',
          'MyBatis 기반 데이터 접근 계층 구성',
        ],
      },
      {
        name: 'DevOps',
        notes: ['Git 기반 CI/CD 파이프라인 구축', 'script 활용 자동화'],
      },
      {
        name: 'Infrastructure',
        notes: [
          'Docker 기반 개발/운영 환경 분리',
          'Nginx 기반 Reverse Proxy 활용',
          '클라우드(AWS, OCI) 환경 서비스 운영',
        ],
      },
    ],
  },
]

export const ETC_STACKS = [
  'Nextjs',
  'Emotion',
  'Storybook',
  'Jest',
  'ESLint',
  'three.js',
  'MySQL',
  'Raspberry Pi',
  'Figma',
  'Jira',
  'Git',
]

const IMG = '/images/portfolio'

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'cat-chess',
    title: 'CAT CHESS',
    subtitle: '3D 온라인 대전 게임',
    tocNote: '기획부터 배포까지',
    heading: '3D 온라인 대전 게임 Cat Chess',
    cover: `${IMG}/catchess-cover.webp`,
    background:
      '웹의 높은 접근성과 브라우저의 그래픽·실시간 통신 기술을 활용하여, 설치 없이 플레이할 수 있는 3D 온라인 웹 대전 게임을 기획부터 개발, 배포, 운영했습니다.',
    period: '2023.12 – 2024.04',
    team: '1인 개발',
    stack: [
      'Node.js',
      'Express.js',
      'Javascript',
      'CSS',
      'Three.js',
      'Web Socket',
      'MongoDB',
      'Google OAuth',
      'Pug',
      'AWS EC2',
    ],
    tasksTitle: '주요 업무 및 역할',
    tasks: [
      '[기획] 게임 기획 및 게임 로직 설계',
      '[기획] 생성형 AI 활용 에셋(일러스트, 3D 모델) 제작',
      '[개발/Client] SSR + Hydration 구조에서 3D UI 개발',
      '[개발/Server] WebSocket 기반 유저 매칭, 자동 전투 로직 구현',
      '[개발/Server] OAuth 인증 및 NoSQL 기반 유저 로깅 구현',
      '[개발/Infra] AWS EC2 기반 서비스 배포',
      '[운영] 로그 분석 및 디버깅',
    ],
    details: [
      {
        text: '테스트 단계에서 3D 모델 렌더링 시간이 플레이 경험에 치명적이라고 느꼈고, Object Pool 패턴을 적용해 렌더링 딜레이를 90% 감축했습니다.',
      },
      {
        text: 'OOP를 기반으로 모듈을 명확히 분리하고 모듈 간 결합도를 낮춰, 유지보수와 기능 확장이 용이한 구조로 개발했습니다.',
      },
      {
        text: 'Three.js 공식 문서를 중심으로 학습하며 프로젝트에 적용했습니다.',
      },
      {
        text: '서비스 배포 이후 커뮤니티 홍보를 통해 실제 유저를 확보하고, 사용자 피드백을 반영한 유지보수를 진행했습니다. 이 과정에서 불특정 다수가 이용하는 서비스를 개발·운영하는 경험을 했으며, 운영 중에 서버의 버그를 마주하면서 제품에 대한 책임감을 키운 계기가 되었습니다.',
      },
    ],
    results: ['출시 첫 달 300회 이상 접속 수 달성'],
    links: [
      { label: '서비스 URL', href: 'https://catchess.sam-lee.cloud' },
      { label: 'GitHub', href: 'https://github.com/wndgur2/CatChess' },
    ],
    images: [
      { src: `${IMG}/catchess-1.webp`, alt: 'Cat Chess 게임 화면' },
      {
        src: `${IMG}/catchess-2.webp`,
        alt: 'Cat Chess 플레이 화면과 플로우 차트',
      },
    ],
  },
  {
    id: 'bee-careful',
    title: 'Bee Careful',
    subtitle: 'AI 기반 꿀벌 케어 솔루션',
    tocNote: '말벌 격추 장치 개발',
    heading: 'AI 기반 꿀벌 케어 솔루션 Bee Careful',
    cover: `${IMG}/beecareful-cover.webp`,
    background:
      'SSAFY 전국 발표전시회 참여한 프로젝트로, 꿀벌 개체수 감소의 주요 원인인 병충해와 말벌 피해에 주목했습니다. 저희는 각 문제에 대해 Computer Vision을 적극 활용한 AI 병충해 감지 기능과 CV 기반 말벌 격추 장치를 개발했습니다.',
    period: '2025.04 – 2025.05',
    team: '6명',
    role: '프론트엔드, 하드웨어 장치 개발',
    stack: [
      'React',
      'Typescript',
      'TanStack Query',
      'Tailwind CSS',
      'Rechart',
      'framer-motion',
      'Raspberry PI',
      'Adafruits',
      'PWM',
    ],
    tasks: [
      '[Client] 꿀벌 질병 검사 기능 개발',
      '[Client] 질병 데이터 통계 시각화 구현',
      '[Embedded] 레이저·모터 제어 기반 말벌 격추 장치 개발',
      '[Embedded] 구면좌표계를 기반 모터 제어 로직 설계',
      '[Embedded] PWM 기반 모터 정밀 제어 구현',
    ],
    details: [
      {
        text: '양봉장을 직접 방문해 현장의 고충을 듣고, 실제 사용 환경을 고려한 문제 해결 과정을 경험하며 도메인 이해에 대한 중요성과 개발의 의의를 체감했습니다.',
      },
      {
        text: '현장 체험을 통해 양봉업 워크플로우를 이해하고, 이를 반영한 병충해 진단 기능을 개발했습니다. 벌통 배치도, 다수의 벌통에 대한 연속적인 병충해 진단 기능을 제공해 실제 작업 환경에서의 사용성을 보장했습니다.',
      },
      {
        text: '1m 사정거리에서 말벌을 격추하기 위해 정확도 개선이 핵심이었습니다. 이에 PWM과 Feed-forwarding을 통한 모터 정밀 제어를 구현하고, 격추장치의 물리적 오차를 SW에 반영하며 초기 모델 대비 정확도를 70% 향상시켰습니다.',
      },
    ],
    results: ['삼성청년SW•AI아카데미 전국 150팀 중 전시 부문 2위 우수팀 선정'],
    links: [
      { label: '격추 장치 데모 영상', href: 'https://youtu.be/HjnNlpA3mOY' },
      {
        label: 'Figma',
        href: 'https://www.figma.com/design/3yyX2BpOUHmKDTPjLzY0We/Bee-Careful?node-id=66-1431&t=pCuDE48l3j1lkD65-1',
      },
    ],
    images: [
      { src: `${IMG}/beecareful-1.webp`, alt: '말벌 격추 장치와 앱 화면' },
      {
        src: `${IMG}/beecareful-2.webp`,
        alt: '양봉장 리얼비보이 방문 인터뷰와 삼성청년SW•AI아카데미 전국 전시회',
      },
    ],
  },
  {
    id: 'pwandora',
    title: 'PWAndora',
    subtitle: '스마트 가전 앱 생태계 확장 프로젝트',
    tocNote: '크로스 플랫폼에서 네이티브 기능 구현하기',
    heading: '스마트 가전 앱 생태계 확장 프로젝트 PWAndora',
    cover: `${IMG}/pwandora-cover.webp`,
    background:
      '스마트 가전에서 활용 가능한 애플리케이션이 부족하다는 점과 웹에 수많은 PWA가 존재한다는 점에 주목했습니다. 이에 PWA를 수집하는 크롤링 시스템과, 스마트 가전에서 설치·실행할 수 있는 스토어 앱을 개발했습니다.',
    period: '2025.02 – 2025.04',
    team: '6명',
    role: '프론트엔드 개발',
    stack: [
      'React',
      'Typescript',
      'TanStack Query',
      'Tailwind CSS',
      'i18n',
      'Vite',
      'Tizen',
      'Android (Kotlin)',
    ],
    tasks: [
      '[Client] React, Typescript 기반 웹앱 설계 및 개발',
      '[Client] WebView 기반 크로스 플랫폼 앱 개발',
      '[Client] JS Bridge 기반 Android / TizenOS 네이티브 기능 구현',
      '[Client] 다양한 가전 디스플레이 크기에 맞는 반응형 UI 구현',
      '[Server] LLM 기반 앱 검수 보조 기능 구현',
    ],
    details: [
      {
        text: '프로젝트 초반에 요구사항 명세를 기반으로 전체 서비스 구조를 설계해 팀에 제안했고, 이를 통해 개발 방향을 조기에 정리하며 일정 단축과 팀 생산성 향상에 기여했습니다.',
      },
      {
        text: 'Android와 TizenOS 각 운영체제에서 JS Injection과 Content Window를 사용하여 네이티브 기능을 하나의 웹앱에서 공통적으로 호출할 수 있는 JS Bridge 구조를 구현했습니다.',
      },
      {
        text: '생소한 플랫폼 Tizen에서 앱을 마주하여 공식 문서를 차근히 학습하며 개발했습니다. 일례로, Tizen 웹 엔진에서 호환하지 않는 CSS 속성을 찾아 Tailwindcss 라이브러리를 다운그레이드하여 개발했습니다.',
      },
    ],
    results: ['삼성전자 연계프로젝트 6개 팀 중 1위 우수팀 선정'],
    links: [],
    images: [
      { src: `${IMG}/pwandora-1.webp`, alt: 'PWAndora 스토어 앱 화면' },
      {
        src: `${IMG}/pwandora-2.webp`,
        alt: '패밀리허브 시료를 활용한 서비스 시연 준비, 팀에 제안한 서비스 구조, 1위 수상 기념 사진',
      },
    ],
  },
  {
    id: 'blog',
    title: '개인 기술 블로그',
    subtitle: 'Github API 기반 무비용 웹 호스팅',
    tocNote: 'Github API 기반 무비용 웹 호스팅',
    heading: '개인 기술 블로그',
    cover: `${IMG}/blog-cover.webp`,
    background:
      '기술 학습 내용을 공유할 수 있는 개인 기술 블로그를 개발, 운영했습니다. 무비용으로 웹 페이지를 호스팅하고, 게시글을 업로드하기 위해 GitHub API를 적극 활용했습니다.',
    period: '2024.05 – 2024.08',
    team: '1인 개발',
    stack: [
      'React',
      'Typescript',
      'CSS',
      'TanStack-Query',
      'Zustand',
      'Markdown',
      'Github Pages',
      'Github Action',
    ],
    tasks: [
      '[Client] 태그·본문·카테고리 기반 검색 기능 구현',
      '[Client] 다크 모드 테마 및 반응형 레이아웃 구현',
      '[Client] Lighthouse 분석 기반 페이지 성능 개선',
      '[DevOps] GitHub API 기반 게시글 데이터 수집 스크립트 개발',
      '[DevOps] GitHub Action 기반 [ 게시글 수집 - 빌드 - 배포 ] 파이프라인 개발',
    ],
    details: [
      {
        text: 'CSS variables과 data-theme attribute를 통해 테마를 구현했습니다. 스타일 중앙화를 통해 유지보수성을 보장했습니다.',
      },
      {
        text: '블로그 특성상 사용자의 입력이 필요하지 않다고 판단하여 이를 활용한 무비용 블로그 운영 체계를 구축했습니다. Github Pages를 통해 정적 페이지를 배포했으며 게시글을 수집하는 script를 배포 파이프라인에 포함하여 게시글 업로드 과정을 자동화했습니다.',
      },
      {
        text: '사이트 성능 개선을 위해 Lighthouse 분석을 활용해 페이지 성능을 211%(42→89) 개선했습니다.',
        sub: [
          '이미지 압축 및 우선순위, 로딩 설정으로 FCP 0.2s, LCP 1.5s 감축',
          '외부 폰트 패칭을 defer하여 Total Blocking Time 350ms 감축',
          '레이아웃, 이미지 크기 설정을 통해 Layout Shift Score 0.547 감축',
        ],
      },
    ],
    results: [],
    links: [
      { label: '블로그', href: '/' },
      {
        label: '성능 개선 포스트',
        href: '/post/b88b574af2d3822eb2a6560c3efc9bfd48da699df6c6f60aef8a2c8eabc923b6',
      },
    ],
    images: [
      { src: `${IMG}/blog-1.webp`, alt: '블로그 화면' },
      {
        src: `${IMG}/blog-2.webp`,
        alt: '블로그 다크 모드와 Lighthouse 개선 전후',
      },
    ],
  },
  {
    id: 'ddangddangddang',
    title: '땅땅땅',
    subtitle: 'AI 기반 중고 경매 플랫폼',
    tocNote: '집중 QA로 제품 완성도 끌어올리기',
    heading: '중고 경매 플랫폼 땅땅땅',
    cover: `${IMG}/ddang-cover.webp`,
    background:
      '기존 중고 거래 플랫폼에서의 가격 책정의 어려움을 해결하기 위해 경매 시스템을 도입한 중고 거래 플랫폼을 기획·개발했습니다.',
    period: '2025.01 – 2025.02',
    team: '6명',
    role: '프론트엔드 개발',
    stack: [
      'React',
      'Tailwind CSS',
      'TanStack Query',
      'Web Socket',
      'AWS',
      'Nginx',
      'Docker',
      'Spring Boot',
      'MySQL',
    ],
    tasksTitle: '주요 역할 및 구현 내용 (Client 개발)',
    tasks: [
      '화면 설계 및 모바일 UI 구현',
      'REST API 연동 및 데이터 처리',
      '경매 시작·종료 이벤트에 따른 실시간 UI 업데이트',
      '경매 중인 물품의 현재 입찰가 동기화',
      '글로벌 서비스를 고려한 시차 처리 (UTC 기반 시간 관리)',
      '웹 푸시 알림 기능 구현 (PWA)',
    ],
    details: [
      {
        text: '초기 프론트엔드 스택 회의 시 PWA와 React Native를 고려했으나, 6주라는 짧은 경합 기간 내에 웹 개발만을 통해 완성도를 끌어올릴 수 있는 PWA를 채택했습니다.',
      },
      {
        text: '프로젝트 규모가 크다고 판단하여, Feature-Sliced Design(FSD) 기반 디렉토리 구조를 적용해 유지보수성과 확장성을 고려한 구조로 설계했습니다.',
      },
      {
        text: '프로젝트 마지막 주에 QA를 집중적으로 진행하며, 컨설턴트와의 정식 QA 3회 및 내부 QA를 통해 Spinner 처리, Reflow 최소화 등 세부 사용자 경험 개선과 중복 클릭, 예외 상황 등 다양한 케이스를 고려한 안정적인 서비스를 구현했습니다.',
      },
    ],
    results: ['공통프로젝트 8개 팀 중 1위 우수팀 선정'],
    links: [],
    images: [
      { src: `${IMG}/ddang-1.webp`, alt: '땅땅땅 앱 화면' },
      { src: `${IMG}/ddang-2.webp`, alt: '땅땅땅 사용 시나리오 일부' },
    ],
  },
  {
    id: 'memento',
    title: 'Memento',
    subtitle: '아카이빙 집중 SNS',
    tocNote: '서비스 안정적으로 운영하기',
    heading: '추억 아카이빙 SNS, 메멘토',
    cover: `${IMG}/memento-cover.webp`,
    background:
      '삼성청년SW•AI아카데미(SSAFY) 수료 후 동기들과의 커뮤니티를 지속하기 위해 아카이빙에 집중한 SNS를 기획•개발했습니다. 원본 화질의 이미지를 저장하여 우리의 추억을 고스란히 보관하고 되새길 수 있도록 기획했습니다.',
    period: '2025.09 – 2025.11',
    team: '5명',
    role: '프론트엔드 개발',
    stack: [
      'React',
      'Typescript',
      'TanStack Query',
      'Tailwind CSS',
      'Zustand',
      'Storybook',
      'PWA',
      'SSE',
      'Docker',
      'Github Action',
      'Nginx',
    ],
    tasks: [
      '[Client] Figma 기반 화면 설계 및 구현',
      '[Client] 기간, 멤버 등 다양한 Input 및 이미지 스켈레톤 UI 구현',
      '[Client] SSE(Server-Sent Events)를 활용한 실시간 알림 기능 구현',
      '[Client] PWA 푸시 알림 기능 구현',
      '[Client] Google Maps 활용한 마커 클러스터링, 장소 검색 구현',
      '[Infra] Docker 기반 dev / prod 서버 이중 운영 환경 구성',
      '[Infra] 서비스 운영 비용을 고려한 개인 PC 호스팅 네트워크 구축',
      '[Infra] GitHub Actions 기반 CI/CD 파이프라인 구축',
    ],
    details: [
      {
        text: '원본 화질 이미지 저장을 핵심 기능으로 기획하면서, 저장 용량·트래픽 비용·운영 환경을 함께 고려해야 했습니다. 특히 개인 PC 호스팅 환경을 구축하며 서비스 운영 비용과 인프라 구조에 대한 현실적인 고민을 경험했습니다.',
      },
      {
        text: 'Docker를 활용해 dev/prod 환경을 분리하고, GitHub Actions 기반 CI/CD 파이프라인을 구축하면서 단순 배포가 아니라 지속적으로 운영 가능한 구조를 설계하는 경험을 쌓을 수 있었습니다.',
      },
      {
        text: '커뮤니티 구성원들이 실제로 서비스를 사용하는 모습을 보며, 기능의 완성도뿐 아니라 안정성과 사용자 경험의 중요성을 체감할 수 있었습니다.',
      },
      {
        text: '여러 프로젝트에서 모달 기능이 반복적으로 사용되어 범용 React 라이브러리로 개발했습니다. 번들 사이즈 및 의존성 최소화를 위해 외부 라이브러리 없이 구현하여 ‘sam-react-modal’ npm 라이브러리로 배포했습니다.',
      },
    ],
    results: [
      '2025년 10월 서비스 오픈 이후 SSAFY 12반 20명 대상 서비스 운영 지속',
    ],
    links: [
      { label: '운영 서비스', href: 'https://memento.ai.kr' },
      { label: '개발 서비스', href: 'https://dev.memento.ai.kr' },
      {
        label: 'npm 라이브러리',
        href: 'https://www.npmjs.com/package/sam-react-modal',
      },
      { label: 'GitHub', href: 'https://github.com/mmt-12/front-end' },
    ],
    images: [
      { src: `${IMG}/memento-1.webp`, alt: '메멘토 앱 화면' },
      {
        src: `${IMG}/memento-2.webp`,
        alt: '서버 컨테이너 목록과 Github Action 동작 로그',
      },
    ],
  },
]

/** 원본 문구: 메멘토 링크 안내 */
export const PROJECT_LINK_NOTES: Record<string, string> = {
  memento: '외부인 서비스 가입은 불가합니다',
}
