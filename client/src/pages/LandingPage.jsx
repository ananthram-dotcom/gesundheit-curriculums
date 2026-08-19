import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Download, CheckCircle2, DollarSign, Award, Heart, ArrowRight, ShieldCheck, Star, Layers, Users, Zap, BookOpen } from 'lucide-react';
import FilmStrip from '../components/FilmStrip';
import PolaroidCard from '../components/PolaroidCard';
import SEO from '../components/SEO';
import { teamMembers } from '../data/teamData';
import { testimonials } from '../data/testimonialsData';

export default function LandingPage({ onOpenSampleModal }) {
  const comparisonItems = [
    {
      feature: "Cost per Student",
      traditional: "$85 – $140 per textbook reorder",
      gesundheit: "$0 (Included in Department Pass)",
      highlight: true
    },
    {
      feature: "Licensing Duration",
      traditional: "Annual / 3-Year Subscription Fees",
      gesundheit: "UNLIMITED Lifetime Department Access",
      highlight: true
    },
    {
      feature: "Editable Teacher Slides",
      traditional: "Locked PDFs or static slide decks",
      gesundheit: "100% Editable Google Slides & Docs",
      highlight: false
    },
    {
      feature: "Analog & Darkroom Safety",
      traditional: "Outdated 1990s lab manuals",
      gesundheit: "OSHA-Compliant Chemical Safety Guides",
      highlight: false
    },
    {
      feature: "Assessment Rubrics",
      traditional: "Generic grading forms",
      gesundheit: "Standards-Based (NVAS & AP Art Aligned)",
      highlight: false
    }
  ];

  return (
    <>
      <SEO
        title="Gesundheit — High School Photography Curriculums & Darkroom Guides"
        description="Empower high school photo students with nostalgic, structured 35mm darkroom guides, digital storytelling projects, and lesson plans at unbeatable prices."
      />

      <div className="space-y-24 pb-20">
        
        {/* ========================================================================= */}
        {/* 1. HERO SECTION */}
        {/* ========================================================================= */}
        <section className="relative pt-12 pb-20 overflow-hidden bg-vintage-canvas">
          {/* Subtle Viewfinder Grid Overlay */}
          <div className="absolute inset-0 bg-viewfinder-grid opacity-60 pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Value Proposition & Call to Action */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-vintage-card border border-vintage-border shadow-xs text-xs font-mono text-vintage-charcoal">
                  <span className="w-2 h-2 rounded-full bg-vintage-red animate-ping"></span>
                  <span className="font-bold text-vintage-red">UNBEATABLE AFFORDABLE PRICING</span>
                  <span className="text-vintage-charcoal/40">•</span>
                  <span className="text-vintage-charcoal/80">Save $1,600+ vs Textbooks</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-vintage-charcoal leading-[1.15] tracking-tight">
                  Empower the Next Generation of <span className="text-vintage-red italic">Visual Storytellers.</span>
                </h1>

                <p className="text-base sm:text-lg text-vintage-charcoal/80 font-sans leading-relaxed max-w-2xl">
                  Structured, high-engagement high school photography curriculums designed by master photo educators. From 35mm B&W darkroom chemistry to digital photojournalism — get complete slide decks, field workbooks, and grading rubrics for a fraction of traditional publishing costs.
                </p>

                {/* Key Benefit Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs text-vintage-charcoal">
                  <div className="flex items-center gap-2 bg-vintage-card p-2.5 rounded border border-vintage-border">
                    <CheckCircle2 className="w-4 h-4 text-vintage-red flex-shrink-0" />
                    <span>Editable Google Slides</span>
                  </div>
                  <div className="flex items-center gap-2 bg-vintage-card p-2.5 rounded border border-vintage-border">
                    <CheckCircle2 className="w-4 h-4 text-vintage-red flex-shrink-0" />
                    <span>OSHA Darkroom Safety</span>
                  </div>
                  <div className="flex items-center gap-2 bg-vintage-card p-2.5 rounded border border-vintage-border">
                    <CheckCircle2 className="w-4 h-4 text-vintage-red flex-shrink-0" />
                    <span>Unlimited Print Rights</span>
                  </div>
                </div>

                {/* Dual CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                  <Link
                    to="/shop"
                    className="px-8 py-4 text-sm font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded-md shadow-lg transition-all flex items-center justify-center gap-3 transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <span>Explore Curriculums ($39–$149)</span>
                  </Link>

                  <button
                    onClick={onOpenSampleModal}
                    className="px-6 py-4 text-sm font-mono font-semibold text-vintage-charcoal bg-vintage-card hover:bg-vintage-paper border-2 border-vintage-charcoal rounded-md transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Download className="w-4 h-4 text-vintage-sepia" />
                    <span>Free Sample Preview PDF</span>
                  </button>
                </div>

                {/* Social Proof Note */}
                <div className="pt-4 flex items-center gap-3 text-xs font-mono text-vintage-charcoal/70">
                  <div className="flex -space-x-2">
                    <img className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" alt="Educator" />
                    <img className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Educator" />
                    <img className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80" alt="Educator" />
                  </div>
                  <span>Trusted by 450+ High School Art Departments & Homeschool Co-ops</span>
                </div>
              </div>

              {/* Right Column: Exciting Vintage Photography Graphic Collage */}
              <div className="lg:col-span-5 relative">
                
                {/* Vintage Camera Viewfinder Framing Container */}
                <div className="bg-vintage-card p-4 rounded-lg border-2 border-vintage-charcoal shadow-2xl relative group">
                  
                  {/* Viewfinder Corners */}
                  <div className="absolute top-2 left-2 w-6 h-6 viewfinder-bracket-tl"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 viewfinder-bracket-tr"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 viewfinder-bracket-bl"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 viewfinder-bracket-br"></div>

                  <div className="relative rounded overflow-hidden aspect-[4/3] bg-vintage-filmDark border border-black">
                    <img
                      src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
                      alt="Vintage Analog Camera 35mm Film Photography"
                      className="w-full h-full object-cover filter contrast-[1.05] sepia-[0.1] group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Overlay Camera HUD */}
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[10px] font-mono border border-white/20 flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-vintage-red" />
                      <span>APERTURE f/2.8 • ISO 400 • 35MM FILM</span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-vintage-red text-white text-xs font-mono font-bold px-3 py-1 rounded shadow-md">
                      DEPARTMENT PASS $149
                    </div>
                  </div>

                  {/* Stamp Graphic */}
                  <div className="mt-4 flex items-center justify-between px-2">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-vintage-charcoal">
                        Complete High School Suite
                      </h3>
                      <p className="text-xs font-mono text-vintage-sepia font-semibold">535+ Pages • All Slide Decks & Rubrics</p>
                    </div>
                    <span className="vintage-stamp text-[10px]">UNLIMITED COPIES</span>
                  </div>
                </div>

                {/* Floating Retro Callout Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-6 -left-6 bg-white p-3.5 rounded-md shadow-polaroid border border-vintage-border max-w-xs hidden sm:flex items-center gap-3 z-20"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold flex-shrink-0">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-vintage-charcoal">Unbeatable School Value</p>
                    <p className="text-[11px] font-mono text-vintage-charcoal/70">Single lifetime pass. Never re-buy textbooks.</p>
                  </div>
                </motion.div>

              </div>

            </div>
          </div>
        </section>

        {/* Nostalgic Film Strip Divider */}
        <FilmStrip />

        {/* ========================================================================= */}
        {/* 2. WHY GESUNDHEIT SECTION (Price vs Traditional Textbooks) */}
        {/* ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="vintage-stamp text-xs bg-vintage-card">COMPARISON BREAKDOWN</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-vintage-charcoal">
              Why High School Art Teachers Choose <span className="text-vintage-red italic">Gesundheit</span>
            </h2>
            <p className="text-sm sm:text-base text-vintage-charcoal/70 font-sans">
              Traditional textbook publishers charge hundreds of dollars per student every few years. Gesundheit provides complete, updated digital photography curriculums for a fraction of the cost with zero recurring fees.
            </p>
          </div>

          {/* Side-by-side Feature Comparison Table */}
          <div className="bg-vintage-card rounded-lg border-2 border-vintage-charcoal shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-vintage-filmDark text-white font-mono text-xs uppercase tracking-wider">
                    <th className="p-4 sm:p-5 border-b border-black">Curriculum Feature</th>
                    <th className="p-4 sm:p-5 border-b border-black text-vintage-card/70">Traditional Textbooks ($1,800+)</th>
                    <th className="p-4 sm:p-5 border-b border-black bg-vintage-red text-white font-bold">Gesundheit Curriculums ($149)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vintage-border font-sans text-xs sm:text-sm">
                  {comparisonItems.map((item, idx) => (
                    <tr key={idx} className={item.highlight ? 'bg-amber-50/50' : 'bg-white'}>
                      <td className="p-4 sm:p-5 font-bold text-vintage-charcoal flex items-center gap-2">
                        <Camera className="w-4 h-4 text-vintage-sepia flex-shrink-0" />
                        {item.feature}
                      </td>
                      <td className="p-4 sm:p-5 text-vintage-charcoal/60 line-through decoration-vintage-red font-mono">
                        {item.traditional}
                      </td>
                      <td className="p-4 sm:p-5 font-bold text-vintage-charcoal bg-vintage-red/5 border-l-2 border-vintage-red font-mono">
                        <div className="flex items-center gap-2 text-vintage-red">
                          <CheckCircle2 className="w-4 h-4 text-vintage-red flex-shrink-0" />
                          <span>{item.gesundheit}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-vintage-paper p-4 text-center border-t border-vintage-border font-mono text-xs text-vintage-charcoal">
              ⚡ <strong>100% Tax-Exempt Purchasing:</strong> We process official School District Purchase Orders instantly!
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. ABOUT THE TEAM (Nostalgic Polaroid Cards) */}
        {/* ========================================================================= */}
        <section className="bg-vintage-paper py-16 border-y border-vintage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
              <span className="vintage-stamp text-xs bg-white">THE PHOTO EDUCATORS</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-vintage-charcoal">
                Crafted by Classroom <span className="text-vintage-red italic">Veterans</span>
              </h2>
              <p className="text-sm text-vintage-charcoal/70 font-sans">
                Our curriculum team consists of active high school photo teachers, darkroom technicians, and College Board AP Art readers passionate about visual storytelling.
              </p>
            </div>

            {/* Grid of Polaroid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => {
                const rotations = ['-rotate-2', 'rotate-1', '-rotate-1'];
                return (
                  <PolaroidCard
                    key={member.id}
                    member={member}
                    rotation={rotations[index % rotations.length]}
                  />
                );
              })}
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. INTERACTIVE CURRICULUM PREVIEW TRIGGER SECTION */}
        {/* ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-vintage-darkroom text-white rounded-xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border-2 border-vintage-charcoal">
            {/* Darkroom Red Glow Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-vintage-red/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-vintage-red animate-pulse"></span>
                  <span className="text-xs font-mono text-amber-300 font-bold uppercase tracking-widest">
                    Interactive Sample Viewer
                  </span>
                </div>
                
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100">
                  Inspect Our Lesson Plans, Slides & Rubrics Before You Buy
                </h2>

                <p className="text-sm text-vintage-card/80 font-sans leading-relaxed">
                  We believe in total transparency. Preview actual unit workbooks on aperture mastery, OSHA darkroom chemical safety procedures, and standards-aligned assessment rubrics.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={onOpenSampleModal}
                    className="px-6 py-3 text-xs font-mono font-bold text-vintage-charcoal bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4 text-vintage-charcoal" />
                    <span>Launch Interactive Sample Preview</span>
                  </button>

                  <Link
                    to="/shop"
                    className="px-6 py-3 text-xs font-mono text-amber-200 hover:text-white border border-amber-400/40 rounded-md transition-all flex items-center gap-2"
                  >
                    <span>View Shop Catalog &rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-black/50 p-6 rounded-lg border border-amber-500/30 text-xs font-mono text-vintage-card/90 space-y-3">
                <p className="text-amber-300 font-bold border-b border-amber-500/30 pb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>Sample Pack Includes:</span>
                </p>
                <p>✓ 1 Full Lesson Plan Deck (.PPTX)</p>
                <p>✓ Student Exposure Field Worksheet</p>
                <p>✓ Darkroom Chemical Dilution Poster</p>
                <p>✓ Printable Aperture & Shutter Wheel</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. CUSTOMER TESTIMONIALS & HIGH-CONVERTING CTA BANNER */}
        {/* ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="vintage-stamp text-xs">EDUCATOR FEEDBACK</span>
            <h2 className="font-serif text-3xl font-bold text-vintage-charcoal">
              Loved by Teachers & Department Chairs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-vintage-card p-6 rounded-lg border border-vintage-border shadow-vintage-card flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex text-amber-500 gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-vintage-charcoal/90 font-sans italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-vintage-border flex items-center justify-between text-xs font-mono">
                  <div>
                    <p className="font-bold text-vintage-charcoal">{t.author}</p>
                    <p className="text-[11px] text-vintage-sepia">{t.title} • {t.school}</p>
                  </div>
                  <span className="text-[10px] bg-vintage-red/10 text-vintage-red px-2 py-0.5 rounded font-bold">
                    {t.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* High-Converting CTA Banner */}
          <div className="bg-vintage-red text-white rounded-xl p-8 sm:p-12 shadow-xl text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <span className="vintage-stamp bg-white text-vintage-red border-white text-xs">
                LIFETIME DEPARTMENT LICENSE
              </span>
              
              <h2 className="font-serif text-3xl sm:text-5xl font-black">
                Ready to Transform Your High School Photography Program?
              </h2>

              <p className="text-sm sm:text-base text-white/90 font-sans leading-relaxed">
                Join over 450 high school art departments using Gesundheit. Instant download, editable slide decks, and zero recurring fees forever.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/shop"
                  className="px-8 py-4 text-sm font-mono font-bold text-vintage-charcoal bg-white hover:bg-vintage-card rounded-md shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-vintage-red" />
                  <span>Get Complete Department Pass ($149)</span>
                </Link>

                <Link
                  to="/contact"
                  className="px-6 py-4 text-sm font-mono font-semibold text-white border border-white/40 hover:bg-white/10 rounded-md transition-all"
                >
                  <span>Request School District PO Quote &rarr;</span>
                </Link>
              </div>
            </div>
          </div>

        </section>

      </div>
    </>
  );
}
