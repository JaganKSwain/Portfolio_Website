'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Quote, Building2, BookOpen } from 'lucide-react'
import Image from 'next/image'

export default function MentorSection() {
  return (
    <section id="mentor" className="py-24 relative overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-hero-glow opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
            <span>ACADEMIC GUIDANCE & REFERENCES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white">
            Academic <span className="text-gradient">Mentors</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Distinguished faculty mentors and research supervisors guiding my work in VLSI, embedded systems, and deep learning.
          </p>
        </motion.div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Dr. Sandipan Mallik */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="modern-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Photo */}
              <div className="flex-shrink-0 relative group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-xl overflow-hidden border-2 border-primary/40 shadow-xl">
                  <Image
                    src="/images/Sandipan_Sir.jpg"
                    alt="Dr. Sandipan Mallik"
                    fill
                    className="object-cover"
                    sizes="144px"
                  />
                  <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-background/90 to-transparent" />
                </div>
              </div>

              {/* Information */}
              <div className="space-y-3 text-center sm:text-left flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary">
                  <GraduationCap size={13} />
                  <span>Head of Department & Mentor</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-white">
                    Dr. Sandipan Mallik
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-300">
                    Head of Department, Electronics and Communication Engineering
                  </p>
                  <p className="text-xs font-mono text-secondary flex items-center justify-center sm:justify-start gap-1.5">
                    <Building2 size={12} />
                    <span>NIST University, Berhampur</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 relative p-4 rounded-xl bg-surface-light/60 border border-glass-border text-slate-300 text-xs sm:text-sm leading-relaxed italic">
              <Quote className="w-4 h-4 text-primary/40 mb-1" />
              &ldquo;Under Dr. Mallik&apos;s mentorship, I developed the methodology to bridge
              fundamental circuit analysis and VLSI principles with hardware-aware machine learning models,
              translating abstract concepts into grant-winning defense hardware and research manuscripts.&rdquo;
            </div>
          </motion.div>

          {/* Dr. Anabik Pal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="modern-card p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Academic Monogram Avatar */}
              <div className="flex-shrink-0 relative group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-400/25 to-emerald-400/25 blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-xl bg-gradient-to-br from-surface-light via-surface-container to-background border-2 border-secondary/40 shadow-xl flex flex-col items-center justify-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center">
                    <BookOpen size={22} className="text-secondary" />
                  </div>
                  <span className="font-heading font-extrabold text-lg text-white tracking-wider">AP</span>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">IISER</span>
                </div>
              </div>

              {/* Information */}
              <div className="space-y-3 text-center sm:text-left flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/10 border border-secondary/20 text-[11px] font-mono text-secondary">
                  <GraduationCap size={13} />
                  <span>Research Supervisor & Mentor</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-white">
                    Dr. Anabik Pal
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-300">
                    Assistant Professor, Department of Computer Science
                  </p>
                  <p className="text-xs font-mono text-primary flex items-center justify-center sm:justify-start gap-1.5">
                    <Building2 size={12} />
                    <span>IISER Berhampur</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 relative p-4 rounded-xl bg-surface-light/60 border border-glass-border text-slate-300 text-xs sm:text-sm leading-relaxed italic">
              <Quote className="w-4 h-4 text-secondary/40 mb-1" />
              &ldquo;Supervising my deep learning research internship on medical imaging—guiding the
              15-architecture RFMiD retinal disease benchmark, statistical validation, and the follow-on
              multi-retinal localization, segmentation, and classification framework.&rdquo;
            </div>
          </motion.div>
        </div>

        <p className="text-center text-xs font-mono text-slate-500 mt-8">
          Academic references contact details available on request.
        </p>
      </div>
    </section>
  )
}
