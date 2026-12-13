import { SLIDES } from '@/features/portfolio/slides'
import type { Slide, SlideLine, SlideRun } from '@/features/portfolio/types'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import styles from './PortfolioPage.module.css'

export const PORTFOLIO_PDF_PATH = '/pdf/LeeJunghyeok_Portfolio.pdf'

/** 원본 포트폴리오 PDF 한 쪽의 크기(pt). 슬라이드 좌표는 모두 이 단위를 쓴다. */
const SLIDE_WIDTH = 1600
const SLIDE_HEIGHT = 900

function runsOf(line: SlideLine): SlideRun[] {
  return typeof line.r === 'string' ? [{ t: line.r }] : line.r
}

function hasShadow(slide: Slide, line: SlideLine) {
  if (slide.shadow === 'all') return true
  return slide.shadow === 'title' && line.s >= 40
}

function Run({ run, color }: { run: SlideRun; color: string }) {
  const span = (
    <tspan
      fill={run.c ?? color}
      fontWeight={run.b ? 700 : 400}
      fontSize={run.s}
      className={run.href ? styles.linkText : undefined}
    >
      {run.t}
    </tspan>
  )
  if (!run.href) return span
  return (
    <a href={run.href} target='_blank' rel='noopener noreferrer'>
      {span}
    </a>
  )
}

function SlideView({ slide, index }: { slide: Slide; index: number }) {
  const label = `${index + 1} / ${SLIDES.length}`
  return (
    <section
      id={slide.id}
      className={`${styles.slide} ${slide.plainLinks ? styles.plainLinks : ''}`}
      aria-label={`슬라이드 ${label}`}
    >
      <img
        className={styles.background}
        src={slide.bg}
        alt={slide.alt ?? ''}
        width={SLIDE_WIDTH}
        height={SLIDE_HEIGHT}
        loading={index < 2 ? 'eager' : 'lazy'}
        decoding='async'
      />
      <svg
        className={styles.canvas}
        viewBox={`0 0 ${SLIDE_WIDTH} ${SLIDE_HEIGHT}`}
        xmlns='http://www.w3.org/2000/svg'
      >
        {slide.shadow && (
          <defs>
            <filter
              id={`${slide.id}-shadow`}
              x='-5%'
              y='-30%'
              width='110%'
              height='160%'
            >
              <feDropShadow
                dx='0'
                dy='4'
                stdDeviation='3'
                floodColor='#000'
                floodOpacity='0.35'
              />
            </filter>
          </defs>
        )}
        {slide.rects?.map((rect, i) => (
          <rect
            key={i}
            x={rect.x}
            y={rect.y}
            width={rect.w}
            height={rect.h}
            rx={rect.rx}
            fill={rect.fill ?? 'none'}
            stroke={rect.stroke}
            strokeWidth={rect.sw}
          />
        ))}
        {slide.lines.map((line, i) => (
          <text
            filter={
              hasShadow(slide, line) ? `url(#${slide.id}-shadow)` : undefined
            }
            key={i}
            x={line.x}
            y={line.y}
            fontSize={line.s}
            textAnchor={line.a}
            textLength={line.w}
            lengthAdjust={line.w ? 'spacingAndGlyphs' : undefined}
            className={styles.line}
          >
            {runsOf(line).map((run, j) => (
              <Run key={j} run={run} color={slide.color} />
            ))}
          </text>
        ))}
      </svg>
    </section>
  )
}

/**
 * 포트폴리오 페이지
 * - 원본 포트폴리오(16:9 슬라이드 PDF)의 쪽 구성과 레이아웃을 그대로 보여 준다.
 * - 배경 그림에는 사진·도형만 남기고, 글자는 SVG 텍스트로 올려 선택·검색·링크가 되게 한다.
 * - 내용은 features/portfolio/slides.ts에서 온다.
 */
export default function PortfolioPage() {
  useDocumentTitle('포트폴리오')

  return (
    <div className={styles.page}>
      <header className={styles.toolbar}>
        <h1 className={styles.title}>이중혁 포트폴리오</h1>
        <a className={styles.download} href={PORTFOLIO_PDF_PATH} download>
          PDF 내려받기
        </a>
      </header>
      <div className={styles.deck}>
        {SLIDES.map((slide, index) => (
          <SlideView key={slide.id} slide={slide} index={index} />
        ))}
      </div>
    </div>
  )
}
