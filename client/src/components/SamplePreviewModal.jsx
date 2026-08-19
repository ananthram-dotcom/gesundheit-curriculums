import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, Eye, ShieldAlert, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function SamplePreviewModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(0);
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const samplePages = [
    {
      title: "Unit 2: Demystifying Aperture & Depth of Field",
      category: "Lesson Plan & Slide Preview",
      subtitle: "Hands-on high school starter activity (45 Minutes)",
      content: `OBJECTIVE:
Students will manipulate lens f-stops (f/1.8 to f/22) to control background blur (bokeh) and visual focal priority.

MATERIALS NEEDED:
• DSLR/Mirrorless camera or smartphone manual app (Adobe Lightroom Mobile / Halide)
• Prime lens (50mm f/1.8 recommended) or standard zoom lens
• Gesundheit Worksheets #04: Depth of Field Field Map

STARTER PROMPT (10 Mins):
"Look at the portrait on Slide 3. Why is the background softly blurred while the eyes remain pin-sharp? What physical aperture mechanism creates this isolation?"

FIELD CHALLENGE (25 Mins):
Task: Capture 3 portraits of your lab partner at identical framing using f/1.8, f/5.6, and f/16. Note the shutter speed adjustments required to maintain equal exposure.

EXTRACTED RUBRIC CRITERIA:
1. Focal Precision (30%): Eye pupil is in sharp focus.
2. Background Isolation (30%): Distracting background clutter minimized through wide aperture choice.
3. Exposure Triangle Balance (40%): Correct ISO and shutter combination prevents motion blur.`,
      badge: "Beginner Photo 101 Sample"
    },
    {
      title: "Darkroom Lab Safety & Chemical Neutralization Protocol",
      category: "OSHA & School Board Guide",
      subtitle: "Mandatory Safety Checklist for 35mm Film Processing",
      content: `CHEMICAL DILUTION & TEMPERATURE STANDARDS (B&W Processing):

1. DEVELOPER (Kodak D-76 Stock or 1:1 Dilution):
   • Ideal Temp: 68°F (20°C) exact
   • Agitation: Continuous first 30 seconds, then 5 seconds every 30 seconds.
   • Safety: Nitrile gloves mandatory. Eye wash station clear of obstructions.

2. STOP BATH (Indicator Stop Bath - Yellow to Purple):
   • Purpose: Immediately halts developer chemical action.
   • Time: 30 seconds continuous agitation.

3. FIXER (Rapid Fixer):
   • Purpose: Removes unexposed silver halide crystals making negative light-safe.
   • Time: 5 to 7 minutes.
   • Waste Management: Store exhausted fixer in designated Silver Recovery Container. NEVER pour un-neutralized fixer down municipal drains.

LAB VENTILATION REQUIREMENTS:
Minimum 10 air exchanges per hour (ACH). Exhaust fan active during all chemical pouring.`,
      badge: "Advanced Darkroom Safety Sample"
    },
    {
      title: "Standards-Based Photography Grading Rubric",
      category: "Teacher Assessment Sheet",
      subtitle: "National Visual Arts Standards (NVAS) Aligned",
      content: `STUDENT NAME: ________________________   DATE: ____________
PROJECT TITLE: Environmental Photojournalism Series

CRITERIA & LEVEL BREAKDOWN:

[4 - ADVANCED MASTERY]:
• Composition: Exceptional rule of thirds, leading lines, and purposeful framing.
• Technical Exposure: Highlights preserved; shadow detail intact; zero unintended noise.
• Artist Statement: Deep reflection articulating thematic visual choices.

[3 - PROFICIENT / TARGET]:
• Composition: Strong clear subject with balanced visual weight.
• Technical Exposure: Accurate exposure overall; minor clipping in intense highlights.
• Artist Statement: Clear narrative explanation of work.

[2 - DEVELOPING]:
• Composition: Subject centered without intentional framing choice.
• Technical Exposure: Slight overexposure or motion blur from shutter choice.

[1 - NOVICE]:
• Needs complete re-shooting; basic technical guidelines missed.`,
      badge: "Assessment Rubric Sample"
    }
  ];

  const handleDownloadSample = () => {
    setDownloaded(true);
    setTimeout(() => {
      // Trigger actual sample download prompt simulation
      const element = document.createElement("a");
      const file = new Blob([`GESUNDHEIT HIGH SCHOOL PHOTOGRAPHY CURRICULUM SAMPLE PACK\n\nTitle: ${samplePages[activeTab].title}\nCategory: ${samplePages[activeTab].category}\n\n${samplePages[activeTab].content}\n\nFull 535-page curriculum available at https://gesundheit-photo.vercel.app/shop`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = "Gesundheit_Sample_Curriculum_Pack.txt";
      document.body.appendChild(element);
      element.click();
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-vintage-card w-full max-w-4xl rounded-lg shadow-2xl border-2 border-vintage-charcoal overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-vintage-filmDark text-white p-5 flex items-center justify-between border-b border-black">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl font-bold text-amber-200">Interactive Curriculum Preview</h3>
                  <span className="vintage-stamp text-[9px] px-1.5 py-0 bg-vintage-red text-white border-white">
                    FREE TEACHER PACK
                  </span>
                </div>
                <p className="text-xs font-mono text-vintage-card/70">
                  Inspect actual lesson plans, lab safety charts & grading rubrics before purchasing.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-vintage-card/70 hover:text-white p-2 rounded-md hover:bg-white/10 transition-colors"
              aria-label="Close Sample Preview Modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Tab Selection Bar */}
          <div className="bg-white border-b border-vintage-border p-3 flex flex-wrap gap-2">
            {samplePages.map((page, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveTab(idx);
                  setDownloaded(false);
                }}
                className={`px-4 py-2 text-xs font-mono font-bold rounded-md transition-all flex items-center gap-2 ${
                  activeTab === idx
                    ? 'bg-vintage-red text-white shadow'
                    : 'bg-vintage-card text-vintage-charcoal hover:bg-vintage-paper border border-vintage-border'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Sample {idx + 1}: {page.badge}</span>
              </button>
            ))}
          </div>

          {/* Sample Viewer Body */}
          <div className="p-6 overflow-y-auto flex-1 bg-film-grain bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-vintage-border pb-3">
              <div>
                <span className="text-xs font-mono text-vintage-sepia font-bold uppercase tracking-wider">
                  {samplePages[activeTab].category}
                </span>
                <h4 className="font-serif text-2xl font-bold text-vintage-charcoal mt-0.5">
                  {samplePages[activeTab].title}
                </h4>
                <p className="text-xs font-sans text-vintage-charcoal/70">{samplePages[activeTab].subtitle}</p>
              </div>
              <span className="hidden sm:inline-block vintage-stamp text-xs">OFFICIAL GESUNDHEIT SAMPLE</span>
            </div>

            {/* Document Content Viewport */}
            <div className="bg-vintage-card p-6 rounded-md border border-vintage-border font-mono text-xs text-vintage-charcoal leading-relaxed whitespace-pre-wrap shadow-inner relative">
              <div className="absolute top-3 right-3 text-vintage-charcoal/30 select-none font-serif text-3xl font-black italic">
                SAMPLE
              </div>
              {samplePages[activeTab].content}
            </div>

            {/* Success Download Notice */}
            {downloaded && (
              <div className="bg-emerald-50 border border-emerald-300 p-3 rounded text-xs text-emerald-800 flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Sample Curriculum Unit PDF successfully generated! File download initiated.</span>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 bg-vintage-card border-t border-vintage-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-vintage-charcoal/70 font-mono">
              <span className="font-bold text-vintage-charcoal">Complete Department Pass:</span> $149 Lifetime (Includes all 535+ Pages)
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2 text-xs font-mono text-vintage-charcoal hover:bg-vintage-paper rounded border border-vintage-border"
              >
                Close Preview
              </button>

              <button
                onClick={handleDownloadSample}
                className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded shadow-md flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Free Sample PDF
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
