import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, ArrowDown, Sparkles, MapPin, Bot, Code2 } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { SocialIcon } from './TechIcons'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex]
    const speed = isDeleting ? 45 : 85

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1400)
        return
      }
      if (isDeleting && displayedText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length)
        return
      }
      const nextLength = displayedText.length + (isDeleting ? -1 : 1)
      setDisplayedText(currentRole.slice(0, nextLength))
    }, speed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  return (
    <section id="hero" className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[440px] rounded-full bg-gradient-to-tr from-violet-600/20 via-indigo-500/15 to-cyan-500/15 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {personalInfo.availability}
            </div>

            {/* Name & Animated Role */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                {personalInfo.fullName}
              </h1>

              <div className="flex items-center gap-2.5 text-xl sm:text-2xl font-medium">
                <span className="text-slate-400 font-mono-code text-base sm:text-lg">&gt;</span>
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent font-semibold">
                  {displayedText}
                </span>
                <span className="inline-block w-0.5 h-6 bg-violet-400 animate-pulse" />
              </div>
            </div>

            {/* Bio */}
            <p className="text-slate-300/90 text-base sm:text-[17px] leading-relaxed max-w-2xl">
              {personalInfo.heroBio}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={personalInfo.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-violet-600/25 hover:-translate-y-0.5 transition-all"
              >
                <FileText className="w-4 h-4" />
                View My Resume
              </a>

              <button
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-100 font-medium text-sm transition-all cursor-pointer"
              >
                Explore Projects
                <ArrowDown className="w-4 h-4 text-violet-300" />
              </button>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                Connect:
              </span>
              {personalInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-violet-400/40 hover:bg-violet-500/10 text-xs text-slate-300 hover:text-white transition-all"
                >
                  <SocialIcon name={social.name} className="w-3.5 h-3.5 text-violet-300" />
                  {social.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Decorative Back Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-cyan-400/30 blur-2xl"
              />

              {/* Glass Portrait Card */}
              <div className="relative rounded-[2.25rem] border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-3 pb-0 backdrop-blur-md shadow-2xl overflow-hidden">
                <div className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-200">
                  <MapPin className="w-3 h-3 text-violet-400" />
                  Bali, Indonesia
                </div>

                <div className="relative pt-6 flex justify-center items-end">
                  <img
                    src={personalInfo.heroImage}
                    alt="Portrait of Vendra Suryandala Izdiharsyah"
                    className="w-full max-w-[320px] h-auto object-contain drop-shadow-[0_18px_35px_rgba(124,58,237,0.28)] select-none"
                  />
                </div>
              </div>

              {/* Floating Skill Badges */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0e111a]/90 backdrop-blur-xl border border-white/15 shadow-xl absolute -left-6 bottom-16">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                  <Code2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">React &amp; Tailwind</p>
                  <p className="text-[11px] text-slate-400">Web Development</p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0e111a]/90 backdrop-blur-xl border border-white/15 shadow-xl absolute -right-4 top-24">
                <span className="w-8 h-8 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
                  <Bot className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">AI Assistant</p>
                  <p className="text-[11px] text-slate-400">Automation &amp; Workflow</p>
                </div>
              </div>

              <div className="sm:hidden mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                <span>Web Developer • Copywriter • AI Assistant</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
