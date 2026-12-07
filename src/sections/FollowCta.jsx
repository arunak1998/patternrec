import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/sections.js'

export default function FollowCta() {
  return (
    <footer className="follow">
      <p className="follow-title chalk" data-chalk>
        More patterns every week.
      </p>
      <p className="follow-sub">Follow {INSTAGRAM_HANDLE} on Instagram.</p>
      <a className="btn big" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        Follow on Instagram
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </footer>
  )
}
