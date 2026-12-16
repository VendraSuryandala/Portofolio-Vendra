import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Images, Sparkles } from 'lucide-react'
import { projects, projectCategories } from '../data/portfolioData'

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-white/[0.06] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-3">
              04 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/25'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group rounded-3xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.045] hover:border-violet-400/30 overflow-hidden flex flex-col transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9.5] overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070b] via-[#06070b]/20 to-transparent opacity-80" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium text-violet-200">
                  {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300/90 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.isInternal ? (
                    <Link
                      to={project.link}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600/90 to-indigo-600/90 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all shadow-md shadow-violet-600/20"
                    >
                      <Images className="w-4 h-4" />
                      {project.ctaLabel}
                    </Link>
                  ) : (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-violet-600 border border-white/15 hover:border-violet-500 text-slate-100 hover:text-white text-xs font-semibold transition-all"
                    >
                      {project.ctaLabel}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Highlight Banner for Design Gallery */}
        <div className="mt-10 rounded-3xl border border-violet-400/25 bg-gradient-to-r from-violet-600/15 via-indigo-600/10 to-cyan-500/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-violet-300">
              <Sparkles className="w-3.5 h-3.5" />
              Visual Portfolio Archive
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              Explore Full Book Cover &amp; Poster Gallery
            </h3>
            <p className="text-sm text-slate-300">
              Browse 16 high-resolution editorial book covers and promotional posters with full-screen
              lightbox inspection.
            </p>
          </div>
          <Link
            to="/poster"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-slate-950 hover:bg-violet-100 font-semibold text-xs sm:text-sm transition-colors"
          >
            <Images className="w-4 h-4" />
            Open Design Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
