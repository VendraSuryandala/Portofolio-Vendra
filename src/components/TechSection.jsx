import React from 'react'
import { motion } from 'framer-motion'
import { coreTechnologies, ecosystemTools } from '../data/portfolioData'
import { TechLogo } from './TechIcons'

export default function TechSection() {
  return (
    <section id="technologies" className="py-20 sm:py-28 border-t border-white/[0.06] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-3">
              02 / Stack &amp; Tools
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technologies
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Core technologies and creative tools used across web engineering, mobile applications,
            UI/UX prototyping, and graphic design.
          </p>
        </div>

        {/* Core 8 Technologies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {coreTechnologies.map((tech, index) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`group rounded-2xl border bg-gradient-to-b ${tech.accent} p-4 flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <TechLogo id={tech.id} className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-semibold text-white">{tech.name}</h3>
              <p className="text-[11px] text-slate-400 mt-1">{tech.category}</p>
            </motion.div>
          ))}
        </div>

        {/* Supporting Tools Strip */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <span className="text-xs font-mono-code uppercase tracking-wider text-slate-400 shrink-0">
              Also Experienced With:
            </span>
            <div className="flex flex-wrap gap-2">
              {ecosystemTools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full text-xs text-slate-300 bg-white/[0.04] border border-white/10 hover:border-violet-400/35 hover:text-white transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
