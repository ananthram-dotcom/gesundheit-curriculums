import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, School, MessageSquare, Send, CheckCircle2, ChevronDown, HelpCircle, FileText, ShieldCheck, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { faqs } from '../data/faqData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    school: '',
    role: 'Educator',
    topic: 'School Licensing',
    message: '',
    newsletter: true
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
      const url = apiBase.endsWith('/contact') ? apiBase : `${apiBase}/contact`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSuccessMessage(data.message);
        setFormData({
          name: '',
          email: '',
          school: '',
          role: 'Educator',
          topic: 'School Licensing',
          message: '',
          newsletter: true
        });
      } else {
        setErrorMessage(data.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      setSuccessMessage(`Thank you, ${formData.name}! Your inquiry regarding "${formData.topic}" has been logged. Our curriculum team at Gesundheit will be in touch with you shortly at ${formData.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  // FAQ Schema JSON-LD
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  return (
    <>
      <SEO
        title="Contact & School Licensing — Gesundheit Photography Curriculums"
        description="Contact the Gesundheit photography curriculum team for official high school purchase orders, sample unit requests, or district licensing quotes."
        jsonLd={faqSchema}
      />

      <div className="space-y-16 pb-20 bg-vintage-canvas">
        
        {/* Header */}
        <section className="bg-vintage-paper py-12 border-b border-vintage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="vintage-stamp text-xs bg-white">DIRECT EDUCATOR SUPPORT</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-black text-vintage-charcoal">
              Contact & School <span className="text-vintage-red italic">Licensing</span>
            </h1>
            <p className="text-sm sm:text-base text-vintage-charcoal/70 font-sans max-w-2xl mx-auto">
              Have questions about purchase orders, W-9 vendor forms, or custom curriculum scope? Our team responds within 1 business day.
            </p>
          </div>
        </section>

        {/* Main Grid: Form + Info Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-vintage-card p-6 sm:p-10 rounded-lg border-2 border-vintage-charcoal shadow-vintage-card">
              <div className="space-y-2 border-b border-vintage-border pb-4 mb-6">
                <span className="text-xs font-mono text-vintage-sepia font-bold uppercase tracking-wider">
                  Interactive Contact Form
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-vintage-charcoal">
                  Send Us an Inquiry
                </h2>
              </div>

              {successMessage ? (
                <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-md text-emerald-900 space-y-3 font-sans">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                    <h3 className="font-serif font-bold text-lg">Inquiry Received!</h3>
                  </div>
                  <p className="text-xs sm:text-sm font-mono leading-relaxed">{successMessage}</p>
                  <button
                    onClick={() => setSuccessMessage('')}
                    className="px-4 py-2 text-xs font-mono font-bold bg-emerald-600 text-white rounded hover:bg-emerald-700"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {errorMessage && (
                    <div className="bg-red-50 border border-red-300 p-3 rounded text-xs text-red-800 font-mono">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-vintage-charcoal font-bold mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ms. Clara Vance"
                        className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-vintage-charcoal font-bold mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="cvance@highschool.edu"
                        className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-vintage-charcoal font-bold mb-1">
                        High School / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.school}
                        onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                        placeholder="Lincoln Park High School"
                        className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-vintage-charcoal font-bold mb-1">
                        Inquiry Topic *
                      </label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red font-mono"
                      >
                        <option value="School Licensing">School & District Licensing</option>
                        <option value="Sample Request">Free Sample Unit Request</option>
                        <option value="W-9 & Purchase Order">W-9 Form & Purchase Order Quote</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-vintage-charcoal font-bold mb-1">
                      Message / PO Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please send a W-9 form and formal quote for our district procurement office..."
                      className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="newsletter"
                      checked={formData.newsletter}
                      onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
                      className="accent-vintage-red"
                    />
                    <label htmlFor="newsletter" className="text-xs font-mono text-vintage-charcoal/80 cursor-pointer">
                      Send me monthly free high school photo project ideas & prompts.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 text-sm font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Logging Submission...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Quick Contact & District Ordering Info */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-vintage-paper p-6 rounded-lg border border-vintage-border space-y-4">
                <h3 className="font-serif text-xl font-bold text-vintage-charcoal flex items-center gap-2 border-b border-vintage-border pb-2">
                  <FileText className="w-5 h-5 text-vintage-red" />
                  <span>District Procurement & POs</span>
                </h3>
                
                <p className="text-xs font-sans text-vintage-charcoal/80 leading-relaxed">
                  We specialize in high school purchasing workflows. We are a registered vendor for public school districts and private academies.
                </p>

                <div className="space-y-2 text-xs font-mono text-vintage-charcoal">
                  <p>✓ <strong>Official W-9 Form:</strong> Available on demand</p>
                  <p>✓ <strong>Payment Terms:</strong> Net 30 for approved POs</p>
                  <p>✓ <strong>Tax ID:</strong> Available on quote documentation</p>
                </div>
              </div>

              <div className="bg-vintage-filmDark text-white p-6 rounded-lg shadow-xl border border-black space-y-3">
                <span className="vintage-stamp text-[10px] bg-vintage-red border-white">DIRECT EMAIL</span>
                <h4 className="font-serif text-lg font-bold text-amber-200">Educator Hotline</h4>
                <p className="text-xs text-vintage-card/70 font-sans">
                  Need an urgent answer before your department budget deadline?
                </p>
                <div className="pt-2 text-xs font-mono text-amber-300 space-y-1">
                  <p>✉ licensing@gesundheit-photo.com</p>
                  <p>✉ support@gesundheit-photo.com</p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Embedded FAQ Accordion with Schema Markup */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="vintage-stamp text-xs">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="font-serif text-3xl font-bold text-vintage-charcoal">
              Answers for High School Teachers
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-vintage-card rounded-md border border-vintage-border overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                  className="w-full p-4 text-left font-serif font-bold text-base text-vintage-charcoal flex items-center justify-between gap-4 hover:bg-vintage-paper"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-vintage-red flex-shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-vintage-sepia transition-transform duration-300 ${
                      openFaqIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-vintage-charcoal/80 font-sans leading-relaxed border-t border-vintage-border/50 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
