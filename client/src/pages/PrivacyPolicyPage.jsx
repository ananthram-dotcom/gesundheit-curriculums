import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, FileText, Globe } from 'lucide-react';
import SEO from '../components/SEO';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy & Student Data Protection (COPPA/FERPA) — Gesundheit"
        description="Read Gesundheit's educational privacy policy. We adhere strictly to COPPA, FERPA, and GDPR guidelines for high school educators and student data security."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 bg-vintage-canvas">
        
        {/* Header */}
        <div className="text-center space-y-3 border-b border-vintage-border pb-8">
          <span className="vintage-stamp text-xs bg-vintage-card">EDUCATIONAL COMPLIANCE</span>
          <h1 className="font-serif text-4xl font-bold text-vintage-charcoal">
            Privacy Policy & Student Data Protection
          </h1>
          <p className="text-xs font-mono text-vintage-sepia">
            Effective Date: January 1, 2026 • Compliant with COPPA, FERPA & GDPR
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="bg-emerald-50 border-2 border-emerald-400 p-5 rounded-lg text-emerald-900 text-xs sm:text-sm font-mono space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 font-bold">
            <ShieldCheck className="w-5 h-5" />
            <span>Our Commitment to School Districts & Educators:</span>
          </div>
          <p>
            Gesundheit provides curriculum resources directly to teachers and schools. <strong>We NEVER collect, track, store, or sell student personal data.</strong> All student workbooks and rubrics are distributed locally within your school environment.
          </p>
        </div>

        {/* Policy Body */}
        <div className="space-y-8 font-sans text-xs sm:text-sm text-vintage-charcoal/80 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-vintage-charcoal flex items-center gap-2">
              <Lock className="w-5 h-5 text-vintage-red" />
              1. Children’s Online Privacy Protection Act (COPPA) Compliance
            </h2>
            <p>
              Under COPPA (15 U.S.C. 6501–6506), commercial websites must protect children’s privacy. Gesundheit does not require high school students to create personal user accounts. All curriculum materials, slide decks, and PDF workbooks are provided directly to authorized school educators or parents.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-vintage-charcoal flex items-center gap-2">
              <FileText className="w-5 h-5 text-vintage-red" />
              2. Family Educational Rights and Privacy Act (FERPA) Alignment
            </h2>
            <p>
              Under FERPA (34 CFR Part 99), educational agencies maintain strict control over student education records. Gesundheit acts as a school official with legitimate educational interests regarding curriculum distribution. We do not access, process, or retain student records or grades.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-vintage-charcoal flex items-center gap-2">
              <Globe className="w-5 h-5 text-vintage-red" />
              3. Information Collected from Educators & Purchasing Officers
            </h2>
            <p>
              When a teacher, department chair, or purchasing agent orders a curriculum license or submits an inquiry, we collect:
            </p>
            <ul className="list-disc pl-6 space-y-1 font-mono text-xs">
              <li>Full Name, School/District Email Address, and High School Name.</li>
              <li>Billing details (processed securely via PCI-compliant payment gateways or PO logs).</li>
              <li>Communication preferences for curriculum updates.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-vintage-charcoal">
              4. Data Retention & Third-Party Security
            </h2>
            <p>
              Purchaser information is stored in encrypted MongoDB databases solely for license fulfillment, W-9 auditing, and transactional recordkeeping. We never rent or sell educator contact information to third-party advertisers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-vintage-charcoal">
              5. Contact Our Data Protection Officer
            </h2>
            <p>
              If your school district requires a custom Data Privacy Agreement (DPA) or Student Data Privacy Consortium (SDPC) exhibit signature, please email us directly at <a href="mailto:privacy@gesundheit-photo.com" className="text-vintage-red underline">privacy@gesundheit-photo.com</a>.
            </p>
          </section>

        </div>

      </div>
    </>
  );
}
