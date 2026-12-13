import styles from './PortfolioPage.module.css'

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import {
  ABOUT,
  AWARDS,
  CERTIFICATES,
  EDUCATION,
  FEATURED,
  type FeaturedProject,
  HIGHLIGHTS,
  type PortfolioLink,
  PROFILE,
  SIDE_PROJECTS,
  STACKS,
} from '@/features/portfolio/content'
import useDocumentTitle from '@/hooks/useDocumentTitle'

export const PORTFOLIO_PDF_PATH = '/pdf/LeeJunghyeok_Portfolio.pdf'

/** 사이트 안 경로는 라우터 링크로, 바깥 주소는 새 탭으로 연다. */
function SmartLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith('/')) {
    return (
      <Link className={styles.link} to={href}>
        {children}
      </Link>
    )
  }
  return (
    <a
      className={styles.link}
      href={href}
      target='_blank'
      rel='noopener noreferrer'
    >
      {children}
    </a>
  )
}

function Links({ links }: { links: PortfolioLink[] }) {
  if (links.length === 0) return null
  return (
    <ul className={styles.links}>
      {links.map(link => (
        <li key={link.href}>
          <SmartLink href={link.href}>{link.label}</SmartLink>
        </li>
      ))}
    </ul>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className={styles.stack} aria-label='기술 스택'>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function ProjectArticle({ project }: { project: FeaturedProject }) {
  return (
    <article className={styles.project} id={project.id}>
      <header className={styles.projectHeader}>
        <div>
          <h3 className={styles.projectTitle}>
            {project.title}
            {project.status ? (
              <span className={styles.status}>{project.status}</span>
            ) : null}
          </h3>
          <p className={styles.projectSubtitle}>{project.subtitle}</p>
        </div>
        {project.badge ? (
          <p className={styles.badge}>{project.badge}</p>
        ) : null}
      </header>

      <dl className={styles.meta}>
        <div>
          <dt>기간</dt>
          <dd>{project.period}</dd>
        </div>
        <div>
          <dt>인원</dt>
          <dd>{project.team}</dd>
        </div>
        <div>
          <dt>역할</dt>
          <dd>{project.role}</dd>
        </div>
      </dl>

      <div className={styles.projectBody}>
        <div className={styles.projectText}>
          <p>{project.summary}</p>
          {project.why?.map(item => (
            <p key={item.question} className={styles.why}>
              <strong>{item.question}</strong> {item.answer}
            </p>
          ))}
          <h4 className={styles.subheading}>한 일</h4>
          <ul className={styles.bullets}>
            {project.contributions.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h4 className={styles.subheading}>결과</h4>
          <ul className={styles.bullets}>
            {project.results.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {project.thumbnail ? (
          <img
            className={styles.projectImage}
            src={project.thumbnail}
            alt={`${project.title} 화면`}
            loading='lazy'
          />
        ) : null}
      </div>

      <footer className={styles.projectFooter}>
        <Stack items={project.stack} />
        <Links links={project.links} />
      </footer>
    </article>
  )
}

/**
 * 포트폴리오 페이지
 * - 이력서와 포트폴리오를 한 페이지에 담는다. 내용은 features/portfolio/content.ts 하나에서 온다.
 * - 인쇄(PDF 저장)할 때는 같은 화면이 A4 문서로 바뀐다.
 */
export default function PortfolioPage() {
  useDocumentTitle('포트폴리오')

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.heroKicker}>
          {PROFILE.nameEn} · Portfolio {PROFILE.updated}
        </p>
        <h1 className={styles.heroName}>{PROFILE.name}</h1>
        <p className={styles.heroTitle}>{PROFILE.title}</p>
        <p className={styles.heroTagline}>{PROFILE.tagline}</p>
        <ul className={styles.contact}>
          <li>
            <a className={styles.link} href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </li>
          <li>
            <SmartLink href={PROFILE.github}>github.com/wndgur2</SmartLink>
          </li>
          <li>
            <SmartLink href={PROFILE.blog}>wndgur2.github.io</SmartLink>
          </li>
          <li className={styles.noPrint}>
            <a
              className={`${styles.link} ${styles.download}`}
              href={PORTFOLIO_PDF_PATH}
              download
            >
              PDF 내려받기
            </a>
          </li>
        </ul>
      </header>

      <Section id='about' title='About'>
        <div className={styles.about}>
          {ABOUT.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id='highlights' title='한눈에 보기'>
        <ul className={styles.highlights}>
          {HIGHLIGHTS.map(item => (
            <li key={item.label} className={styles.highlight}>
              <strong className={styles.highlightValue}>{item.value}</strong>
              <span className={styles.highlightLabel}>{item.label}</span>
              <span className={styles.highlightDetail}>{item.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id='projects' title='주요 프로젝트'>
        <nav aria-label='프로젝트 목차' className={styles.toc}>
          <ol>
            {FEATURED.map(project => (
              <li key={project.id}>
                <a className={styles.link} href={`#${project.id}`}>
                  {project.title}
                </a>
                <span className={styles.tocBadge}>
                  {project.badge ?? project.subtitle}
                </span>
              </li>
            ))}
          </ol>
        </nav>
        {FEATURED.map(project => (
          <ProjectArticle key={project.id} project={project} />
        ))}
      </Section>

      <Section id='side-projects' title='그 밖의 프로젝트'>
        <ul className={styles.sideGrid}>
          {SIDE_PROJECTS.map(project => (
            <li key={project.id} className={styles.sideCard}>
              {project.thumbnail ? (
                <img
                  className={styles.sideImage}
                  src={project.thumbnail}
                  alt=''
                  loading='lazy'
                />
              ) : null}
              <div className={styles.sideText}>
                <h3 className={styles.sideTitle}>
                  {project.title}
                  <span className={styles.sidePeriod}>{project.period}</span>
                </h3>
                <p>{project.summary}</p>
                <Stack items={project.stack} />
                <Links links={project.links} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id='skills' title='기술'>
        <p className={styles.legend}>
          ●●● 주력 (여러 프로젝트와 운영) · ●● 실무 (직접 적용) · ● 경험
        </p>
        <div className={styles.skillGroups}>
          {STACKS.map(group => (
            <div key={group.group}>
              <h3 className={styles.skillGroup}>{group.group}</h3>
              <ul className={styles.skills}>
                {group.items.map(item => (
                  <li key={item.name}>
                    <span className={styles.skillName}>
                      {item.name}
                      <span
                        className={styles.level}
                        aria-label={`숙련도 3단계 중 ${item.level}`}
                      >
                        {'●'.repeat(item.level)}
                        <span className={styles.levelEmpty}>
                          {'●'.repeat(3 - item.level)}
                        </span>
                      </span>
                    </span>
                    <span className={styles.skillNote}>{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <div className={styles.columns}>
        <Section id='education' title='학력'>
          <ul className={styles.timeline}>
            {EDUCATION.map(item => (
              <li key={item.title}>
                <span className={styles.date}>{item.period}</span>
                <span>
                  <strong>{item.title}</strong>
                  <span className={styles.detail}>{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id='awards' title='수상'>
          <ul className={styles.timeline}>
            {AWARDS.map(item => (
              <li key={item.title}>
                <span className={styles.date}>{item.date}</span>
                <span>
                  <strong>{item.title}</strong>
                  <span className={styles.detail}>{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id='certificates' title='자격·어학'>
          <ul className={styles.timeline}>
            {CERTIFICATES.map(item => (
              <li key={item.title}>
                <span className={styles.date}>{item.date}</span>
                <strong>{item.title}</strong>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  )
}
