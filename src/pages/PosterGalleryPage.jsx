import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Maximize2, X, ChevronLeft, ChevronRight, BookOpen, Image as ImageIcon } from 'lucide-react'
import Navbar from '../components/Navbar'
import ContactFooter from '../components/ContactFooter'
import { bookCovers, posters } from '../data/portfolioData'

const tabs = [
  { id: 'all', label: 'All Designs (16)' },
  { id: 'covers', label: 'Book Covers (8)' },
  { id: 'posters', label: 'Posters (8)' },
]

export default function PosterGalleryPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const allItems = [...bookCovers, ...posters]
  const visibleItems =
    activeTab === 'covers' ? bookCovers : activeTab === 'posters' ? posters : allItems

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    )
  }, [visibleItems.length])

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length))
  }, [visibleItems.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, closeLightbox, showPrev, showNext])

  const renderSectionGrid = (items, offsetStart) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {items.map((item, idx) => {
        const globalIdx = offsetStart + idx
        return (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            onClick={() => setLightboxIndex(globalIdx)}
            className="group text-left rounded-2xl border border-white/10 bg-white/[0.025] hover:border-violet-400/40 overflow-hidden transition-all cursor-pointer"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <div>
                  <span className="text-[11px] font-medium text-violet-300 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )

  return (
    <div className="min-h-screen bg-[#06070b] bg-grid-pattern text-slate-100">
      <Navbar />

      <main className="pt-28 pb-20 sm:pt-36">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back & Header */}
          <div className="mb-12 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-violet-300" />
              Back to Home
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-2">
                  Design Portfolio Showcase
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  Book Cover &amp; Poster Designs
                </h1>
                <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-2xl">
                  A visual archive of editorial book covers and promotional posters crafted with
                  Adobe Illustrator, CorelDraw, and Canva. Click any artwork to inspect in full
                  screen.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id)
                      setLightboxIndex(null)
                    }}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/25'
                        : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Sections */}
          <div className="space-y-16">
            {(activeTab === 'all' || activeTab === 'covers') && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Book Cover Designs
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Selected book cover designs created for publishing projects
                    </p>
                  </div>
                </div>
                {renderSectionGrid(bookCovers, 0)}
              </section>
            )}

            {(activeTab === 'all' || activeTab === 'posters') && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                    <ImageIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">Poster Designs</h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Selected promotional, event, and campaign posters
                    </p>
                  </div>
                </div>
                {renderSectionGrid(posters, activeTab === 'all' ? bookCovers.length : 0)}
              </section>
            )}
          </div>
        </div>
      </main>

      <ContactFooter />

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && visibleItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between mb-4 text-white">
              <div>
                <p className="text-xs text-violet-300 font-medium uppercase tracking-wider">
                  {visibleItems[lightboxIndex].category}
                </p>
                <h3 className="font-display text-lg font-bold">
                  {visibleItems[lightboxIndex].title}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-code text-slate-400">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative w-full flex items-center justify-center">
              <button
                onClick={showPrev}
                aria-label="Previous artwork"
                className="absolute left-2 sm:-left-14 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-violet-600 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={visibleItems[lightboxIndex].src}
                alt={visibleItems[lightboxIndex].title}
                className="max-h-[78vh] w-auto rounded-2xl border border-white/15 shadow-2xl object-contain"
              />

              <button
                onClick={showNext}
                aria-label="Next artwork"
                className="absolute right-2 sm:-right-14 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-violet-600 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
