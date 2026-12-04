import { Preloader } from '@/components/fx/preloader'
import { ScrollManager } from '@/components/fx/scroll-manager'
import { AnimationGate, BackgroundFX, CursorEffects, ScrollProgress } from '@/components/fx/cursor-effects'
import { ResumeProvider } from '@/components/portfolio/resume-viewer'
import { Header } from '@/components/portfolio/header'
import { HeroSection } from '@/components/portfolio/hero-section'
import { MarqueeBand } from '@/components/portfolio/marquee-band'
import { AboutSection } from '@/components/portfolio/about-section'
import { AppsShowcase } from '@/components/portfolio/apps-showcase'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { ExperienceSection } from '@/components/portfolio/experience-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { GithubSection } from '@/components/portfolio/github-section'
import { LINKS } from '@/components/fx/icons'
import { getContributions } from '@/lib/github'
import { CtaSection, FooterSection } from '@/components/portfolio/footer-section'

// rebuild the page in the background at most once an hour so the GitHub graph stays current
export const revalidate = 3600

export default async function Home() {
  const contributions = await getContributions()
  return (
    <ResumeProvider>
      <Preloader />
      <ScrollManager />
      <BackgroundFX />
      <CursorEffects />
      <AnimationGate />
      <ScrollProgress />
      <Header />
      <main className="relative z-[1] overflow-x-clip">
        <HeroSection />
        <MarqueeBand />
        <AboutSection />
        <AppsShowcase />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <GithubSection initial={contributions} profileUrl={LINKS.github} />
        <CtaSection />
        <FooterSection />
      </main>
    </ResumeProvider>
  )
}
