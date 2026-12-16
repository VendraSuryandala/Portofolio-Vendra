import React, { useState } from 'react'
import { MapPin, Phone, Mail, Copy, Check, Send, ArrowUp } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { SocialIcon } from './TechIcons'

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState(null)
  const [formData, setFormData] = useState({ name: '', subject: '', message: '' })

  const copyText = (text, field) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1800)
  }

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Hello Vendra,\n\nMy name is ${formData.name || 'a visitor'}.\n\n${formData.message}`
    )
    window.location.href = `mailto:${personalInfo.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section id="contact" className="pt-20 pb-20 border-t border-white/[0.06] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-violet-400 mb-3">
            05 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Open for full-time roles, freelance web development, UI/UX design, or creative
            collaborations — both On-Site and Remote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 flex items-start gap-4">
              <span className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Address
                </p>
                <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                  {personalInfo.contact.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={personalInfo.contact.phoneHref}
                    className="text-sm font-medium text-slate-100 hover:text-violet-300 transition-colors mt-0.5 inline-block"
                  >
                    {personalInfo.contact.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(personalInfo.contact.phone, 'phone')}
                title="Copy phone number"
                className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    className="text-sm font-medium text-slate-100 hover:text-violet-300 transition-colors mt-0.5 inline-block"
                  >
                    {personalInfo.contact.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(personalInfo.contact.email, 'email')}
                title="Copy email"
                className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.06] hover:border-violet-400/35 px-4 py-3 flex items-center gap-3 transition-all"
                >
                  <SocialIcon name={social.name} className="w-4 h-4 text-violet-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">{social.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{social.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Direct Message Composer */}
          <form
            onSubmit={handleEmailSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-white">Send a Quick Message</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Compose a message directly to {personalInfo.contact.email} or reach out via
                WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-violet-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Web Project / Job Opportunity"
                  className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-violet-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project, role, or collaboration idea..."
                className="w-full rounded-xl bg-black/40 border border-white/10 focus:border-violet-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/25 cursor-pointer transition-all"
              >
                <Send className="w-4 h-4" />
                Send via Email
              </button>

              <a
                href={personalInfo.socials.find((s) => s.name === 'WhatsApp')?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-sm font-medium transition-all"
              >
                <SocialIcon name="WhatsApp" className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </form>
        </div>
        </div>
      </section>

      {/* Dedicated Footer Bar */}
      <footer className="bg-[#040509] border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="font-handwritten font-bold text-2xl leading-none bg-gradient-to-r from-white via-slate-100 to-violet-300 bg-clip-text text-transparent pr-1">
              {personalInfo.brandName}
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <p className="text-xs sm:text-sm text-slate-300">{personalInfo.contact.copyright}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-violet-400/40 transition-colors"
                >
                  <SocialIcon name={social.name} className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 text-violet-300" />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
