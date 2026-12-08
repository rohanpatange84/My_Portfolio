import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { CustomCursor } from '../components/common/CustomCursor';
import { LoadingScreen } from '../components/common/LoadingScreen';
import { ParticleBackground } from '../components/common/ParticleBackground';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { GithubActivitySection } from '../components/sections/GithubActivitySection';
import { HeroSection } from '../components/sections/HeroSection';
import { JavaExpertiseSection } from '../components/sections/JavaExpertiseSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-glow-orb').forEach((orb) => {
        gsap.to(orb, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-navy-950 text-slate-100">
      <LoadingScreen />
      <CustomCursor />
      <ParticleBackground />

      {/* Subtle Ambient Orbs with GSAP Scroll Parallax */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="gsap-glow-orb absolute -left-36 top-40 h-96 w-96 rounded-full bg-blue-600/12 blur-[120px]" />
        <div className="gsap-glow-orb absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-purple-600/12 blur-[120px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <JavaExpertiseSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <ExperienceSection />
        <GithubActivitySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
