import styles from './Profile.module.css'

import { Suspense } from 'react'

import { Link } from 'react-router-dom'

import SkipLink from '@/components/common/SkipLink'
import TagList from '@/components/common/TagList'
import ProfileImage from '@/components/profile/ProfileImage'
import ProfileTagCountList from '@/components/profile/ProfileTagCountList'
import { ROUTES } from '@/router'

// 태그가 많아 Tab으로 지나기 어려우므로 건너뛰기 링크가 이 지점으로 포커스를 옮긴다.
const TAGS_END_ID = 'profile-tags-end'

/**
 * 프로필 영역 컴포넌트
 * - 프로필 이미지 및 기본 정보 표시
 * - 전체 게시글 기준 태그 카운트 노출
 */
export default function Profile() {
  return (
    <div className={styles.profile}>
      <ProfileImage />
      <div className={styles.profileContent}>
        <h2 className={styles.profileName}>
          이중혁 <br />
          <Link
            className={`${styles.profilePortfolio} clickable small`}
            to={ROUTES.PORTFOLIO}
          >
            포트폴리오
          </Link>
        </h2>
        <div className={styles.tagsArea}>
          <SkipLink targetId={TAGS_END_ID} className={styles.tagsSkipLink}>
            태그 목록 건너뛰기
          </SkipLink>
          <div className={styles.profileTags}>
            <Suspense
              fallback={<TagList tags={[]} className={styles.profileTagList} />}
            >
              <ProfileTagCountList className={styles.profileTagList} />
            </Suspense>
          </div>
          <div id={TAGS_END_ID} tabIndex={-1} className={styles.tagsEnd} />
        </div>
      </div>
    </div>
  )
}
