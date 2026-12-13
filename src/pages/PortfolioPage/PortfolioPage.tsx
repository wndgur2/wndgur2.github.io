import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import {
  AWARDS,
  CERTIFICATES,
  EDUCATION,
  ETC_STACKS,
  INTRO,
  PROFILE,
  PROJECT_LINK_NOTES,
  PROJECTS,
  STACKS,
  type PortfolioLink,
  type PortfolioProject,
} from '@/features/portfolio/content'
import useDocumentTitle from '@/hooks/useDocumentTitle'
import styles from './PortfolioPage.module.css'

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

function ProjectArticle({
  project,
  index,
}: {
  project: PortfolioProject
  index: number
}) {
  const linkNote = PROJECT_LINK_NOTES[project.id]
  return (
    <article className={styles.project} id={project.id}>
      <img
        className={styles.cover}
        src={project.cover}
        alt={`Project ${index + 1} ${project.title}, ${project.subtitle}`}
        loading='lazy'
      />
      <header className={styles.projectHeader}>
        <div>
          <h3 className={styles.projectTitle}>{project.heading}</h3>
          <p className={styles.projectSubtitle}>{project.subtitle}</p>
        </div>
      </header>

      <h4 className={styles.subheading}>배경</h4>
      <p>{project.background}</p>

      <dl className={styles.meta}>
        <div>
          <dt>기간</dt>
          <dd>{project.period}</dd>
        </div>
        <div>
          <dt>인원</dt>
          <dd>{project.team}</dd>
        </div>
        {project.role ? (
          <div>
            <dt>역할</dt>
            <dd>{project.role}</dd>
          </div>
        ) : null}
      </dl>

      <h4 className={styles.subheading}>기술 스택</h4>
      <Stack items={project.stack} />

      <h4 className={styles.subheading}>{project.tasksTitle ?? '주요 업무'}</h4>
      <ul className={styles.bullets}>
        {project.tasks.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h4 className={styles.subheading}>세부 경험</h4>
      <ul className={styles.bullets}>
        {project.details.map(item => (
          <li key={item.text}>
            {item.text}
            {item.sub ? (
              <ul className={styles.subBullets}>
                {item.sub.map(sub => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>

      {project.results.length > 0 ? (
        <>
          <h4 className={styles.subheading}>성과</h4>
          <ul className={styles.bullets}>
            {project.results.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}

      {project.links.length > 0 ? (
        <footer className={styles.projectFooter}>
          <Links links={project.links} />
          {linkNote ? (
            <span className={styles.linkNote}>{linkNote}</span>
          ) : null}
        </footer>
      ) : null}

      <ul className={styles.gallery}>
        {project.images.map(image => (
          <li key={image.src}>
            <img src={image.src} alt={image.alt} loading='lazy' />
          </li>
        ))}
      </ul>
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
        <p className={styles.heroKicker}>{PROFILE.nameEn} · Portfolio</p>
        <p className={styles.heroTitle}>{PROFILE.title}</p>
        <h1 className={styles.heroName}>{PROFILE.name}</h1>
        <ul className={styles.contact}>
          <li>
            <a className={styles.link} href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </li>
          <li>
            <SmartLink href={PROFILE.blog}>wndgur2.github.io</SmartLink>
          </li>
          <li>
            <SmartLink href={PROFILE.github}>github.com/wndgur2</SmartLink>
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
          {INTRO.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <div className={styles.columns}>
        <Section id='education' title='Education'>
          <ul className={styles.timeline}>
            {EDUCATION.map(item => (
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

        <Section id='awards' title='Awards'>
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

        <Section id='certificates' title='Certificates'>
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

      <Section id='stacks' title='Stacks'>
        <div className={styles.skillGroups}>
          {STACKS.map(group => (
            <div key={group.group}>
              <h3 className={styles.skillGroup}>{group.group}</h3>
              <ul className={styles.skills}>
                {group.items.map(item => (
                  <li key={item.name}>
                    <span className={styles.skillName}>{item.name}</span>
                    <ul className={styles.skillNotes}>
                      {item.notes.map(note => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.etc}>
          <h3 className={styles.skillGroup}>ETC</h3>
          <Stack items={ETC_STACKS} />
        </div>
      </Section>

      <Section id='projects' title='Projects'>
        <nav aria-label='프로젝트 목차' className={styles.toc}>
          <ol>
            {PROJECTS.map(project => (
              <li key={project.id}>
                <a className={styles.link} href={`#${project.id}`}>
                  {project.heading}
                </a>
                <span className={styles.tocBadge}>{project.tocNote}</span>
              </li>
            ))}
          </ol>
        </nav>
        {PROJECTS.map((project, index) => (
          <ProjectArticle key={project.id} project={project} index={index} />
        ))}
      </Section>

      <p className={styles.thanks}>감사합니다.</p>
    </div>
  )
}
