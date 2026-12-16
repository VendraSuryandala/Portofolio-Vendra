import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import TechSection from '../components/TechSection'
import ExperienceSection from '../components/ExperienceSection'
import ProjectsSection from '../components/ProjectsSection'
import ContactFooter from '../components/ContactFooter'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#06070b] bg-grid-pattern text-slate-100 relative">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <TechSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <ContactFooter />
    </div>
  )
}
