/** 한 줄 안에서 굵기·색·크기·링크가 같은 글자 묶음 */
export interface SlideRun {
  t: string
  /** 굵게 */
  b?: boolean
  /** 슬라이드 기본 색과 다를 때만 쓴다 */
  c?: string
  /** 줄 기본 크기와 다를 때만 쓴다 */
  s?: number
  href?: string
}

/** 슬라이드 위 한 줄. 좌표 단위는 원본 PDF와 같은 1600x900이다. */
export interface SlideLine {
  x: number
  /** 기준선(baseline) 위치 */
  y: number
  /** 글자 크기 */
  s: number
  /** 원본에서 이 줄이 차지한 폭. 글꼴 차이로 줄 길이가 달라지지 않게 맞춘다. 글을 고치면 지운다. */
  w?: number
  r: string | SlideRun[]
  /** end면 x가 줄의 오른쪽 끝이다 */
  a?: 'end'
}

/** 칩 테두리·막대그래프 같은 단순 도형 */
export interface SlideRect {
  x: number
  y: number
  w: number
  h: number
  rx?: number
  fill?: string
  stroke?: string
  /** 테두리 두께 */
  sw?: number
}

export interface Slide {
  id: string
  /** 글자를 지운 배경 그림 */
  bg: string
  /** 글자가 그림에 포함된 표지 슬라이드의 대체 텍스트 */
  alt?: string
  /** 기본 글자색 */
  color: string
  /** 원본처럼 글자 아래에 그림자를 깐다. title은 40pt 이상 큰 글자에만. */
  shadow?: 'all' | 'title'
  /** 원본처럼 링크에 밑줄을 긋지 않는다 */
  plainLinks?: boolean

  lines: SlideLine[]
  /** 글자 아래에 그리는 도형 */
  rects?: SlideRect[]
}
