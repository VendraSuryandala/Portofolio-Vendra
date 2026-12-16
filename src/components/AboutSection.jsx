import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { personalInfo, highlights } from '../data/portfolioData'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-white/[0.06] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-3">
            01 / Introduction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between overflow-hidden group">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-violet-500/10 to-slate-900/60 aspect-[4/4.3]">
                <img
                  src={personalInfo.aboutImage}
                  alt="Vendra Suryandala Izdiharsyah"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070b]/80 via-transparent to-transparent" />
              </div>

              <div className="pt-4 px-1 flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 text-sm text-slate-200">
                  <GraduationCap className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>{personalInfo.almaMater}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{personalInfo.locationShort}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Highlights Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 leading-relaxed text-slate-300 text-base sm:text-[17px] space-y-4">
              <p className="text-justify">{personalInfo.aboutText}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.05] hover:border-violet-400/30 p-4 transition-all"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-200 mt-1">{item.label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
