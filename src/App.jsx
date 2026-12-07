import MobileNav from './components/MobileNav.jsx'
import Sidebar from './components/Sidebar.jsx'
import { SECTIONS } from './data/sections.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { useChalkReveal } from './hooks/useChalkReveal.js'
import Complement from './sections/Complement.jsx'
import EdgeCases from './sections/EdgeCases.jsx'
import FollowCta from './sections/FollowCta.jsx'
import Hero from './sections/Hero.jsx'
import Practice from './sections/Practice.jsx'
import PrefixSum from './sections/PrefixSum.jsx'
import Questions from './sections/Questions.jsx'
import Summary from './sections/Summary.jsx'

const SECTION_IDS = SECTIONS.map((s) => s.id)

export default function App() {
  const active = useActiveSection(SECTION_IDS)
  useChalkReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="shell">
        <Sidebar active={active} />
        <div className="content">
          <main id="main" tabIndex={-1}>
            <Hero />
            <Questions />
            <Complement />
            <PrefixSum />
            <Summary />
            <Practice />
            <EdgeCases />
          </main>
          <FollowCta />
        </div>
      </div>
      <MobileNav active={active} />
    </>
  )
}
