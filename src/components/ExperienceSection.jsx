import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experiences } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-white/[0.06] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-3">
              03 / Career Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Experience
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Cross-functional track record spanning IT operations, web development, digital
            marketing, graphic design, and human resources.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-white/15 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative md:pl-14"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className={`hidden md:flex absolute left-0 top-7 w-10 h-10 rounded-xl items-center justify-center border ${
                  exp.isCurrent
                    ? 'bg-violet-600/20 border-violet-400/50 text-violet-300 shadow-lg shadow-violet-600/20'
                    : 'bg-[#0b0e17] border-white/15 text-slate-400'
                }`}
              >
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Card */}
              <div className="rounded-3xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.045] hover:border-white/20 p-6 sm:p-8 transition-all">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                  {/* Date & Status */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-mono-code text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {exp.period}
                    </div>

                    <div>
                      {exp.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Current Role
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-400">
                          Previous Role
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Role & Details */}
                  <div className="lg:col-span-8 space-y-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="font-display text-xl font-bold text-white">
                          {exp.company}
                        </h3>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-violet-300 mt-0.5">{exp.role}</p>
                    </div>

                    {exp.bullets ? (
                      <ul className="space-y-1.5 text-slate-300/90 text-sm sm:text-[15px] leading-relaxed">
                        {exp.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-300/90 text-sm sm:text-[15px] leading-relaxed">
                        {exp.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
