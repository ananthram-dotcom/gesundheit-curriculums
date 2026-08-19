import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck, ShoppingBag, CreditCard, Building2, Lock, Sparkles, FileText } from 'lucide-react';

export default function CheckoutModal({ product, isOpen, onClose }) {
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'po'
  const [licenseType, setLicenseType] = useState('school'); // 'teacher', 'school', 'district'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    schoolName: '',
    poNumber: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !product) return null;

  const getMultiplier = () => {
    if (licenseType === 'teacher') return 1;
    if (licenseType === 'school') return 1; // Our core pitch: school pass is included at same price!
    if (licenseType === 'district') return 2;
  };

  const finalPrice = Math.round(product.price * getMultiplier());

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white w-full max-w-2xl rounded-lg shadow-2xl border-2 border-vintage-charcoal overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-vintage-filmDark text-white p-5 flex items-center justify-between border-b border-black">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-vintage-card text-vintage-charcoal flex items-center justify-center font-bold">
                <ShoppingBag className="w-6 h-6 text-vintage-red" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-amber-200">School License Checkout</h3>
                <p className="text-xs font-mono text-vintage-card/70">Instant digital access + Lifetime department rights</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-vintage-card/70 hover:text-white p-2 rounded-md hover:bg-white/10"
              aria-label="Close Checkout Modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {submitted ? (
            /* Order Success View */
            <div className="p-8 text-center space-y-5 my-auto bg-vintage-canvas">
              <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="vintage-stamp text-xs bg-emerald-100 border-emerald-600 text-emerald-800">
                  ORDER CONFIRMED & LOGGED
                </span>
                <h4 className="font-serif text-3xl font-bold text-vintage-charcoal">
                  Thank You, {formData.name || 'Educator'}!
                </h4>
                <p className="text-sm font-sans text-vintage-charcoal/80 max-w-md mx-auto leading-relaxed">
                  Your order for <strong className="text-vintage-red">{product.title}</strong> has been processed! A download link, editable Google Slides access, and official receipt/tax W-9 invoice have been sent to <strong>{formData.email || 'your email'}</strong>.
                </p>
              </div>

              <div className="bg-vintage-card p-4 rounded-md border border-vintage-border max-w-md mx-auto text-left font-mono text-xs space-y-1 text-vintage-charcoal">
                <p><strong>Order ID:</strong> GES-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p><strong>School:</strong> {formData.schoolName || 'High School'}</p>
                <p><strong>Payment Method:</strong> {paymentMethod === 'po' ? `School PO (#${formData.poNumber || 'Pending'})` : 'Credit Card / Digital Direct'}</p>
                <p><strong>Total Amount:</strong> ${finalPrice} USD (Lifetime Unlimited Pass)</p>
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 text-xs font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded shadow-md"
              >
                Return to Gesundheit Shop
              </button>
            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 bg-vintage-canvas">
              {/* Product Summary Banner */}
              <div className="bg-vintage-card p-4 rounded-md border border-vintage-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-vintage-sepia font-bold uppercase tracking-wider">Selected Package</span>
                  <h4 className="font-serif text-lg font-bold text-vintage-charcoal">{product.title}</h4>
                  <p className="text-xs font-mono text-vintage-charcoal/70">{product.format}</p>
                </div>
                <div className="text-right">
                  <span className="font-serif text-2xl font-bold text-vintage-red">${finalPrice}</span>
                  <span className="block text-[10px] font-mono text-emerald-700 font-bold">One-Time / Lifetime</span>
                </div>
              </div>

              {/* License Option Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-bold text-vintage-charcoal uppercase tracking-wider">
                  Select Department Licensing Scope:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setLicenseType('teacher')}
                    className={`p-3 rounded-md border text-left text-xs transition-all ${
                      licenseType === 'teacher'
                        ? 'border-vintage-red bg-vintage-red/5 ring-1 ring-vintage-red'
                        : 'border-vintage-border bg-white hover:bg-vintage-card'
                    }`}
                  >
                    <p className="font-bold text-vintage-charcoal">Single Teacher</p>
                    <p className="text-[11px] text-vintage-charcoal/70 font-mono mt-0.5">${product.price} USD</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLicenseType('school')}
                    className={`p-3 rounded-md border text-left text-xs transition-all relative ${
                      licenseType === 'school'
                        ? 'border-vintage-red bg-vintage-red/5 ring-1 ring-vintage-red'
                        : 'border-vintage-border bg-white hover:bg-vintage-card'
                    }`}
                  >
                    <span className="absolute -top-2 right-2 bg-vintage-red text-white text-[9px] font-mono font-bold px-1.5 rounded">
                      POPULAR
                    </span>
                    <p className="font-bold text-vintage-charcoal">School-Wide Pass</p>
                    <p className="text-[11px] text-vintage-charcoal/70 font-mono mt-0.5">${product.price} USD (Included!)</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLicenseType('district')}
                    className={`p-3 rounded-md border text-left text-xs transition-all ${
                      licenseType === 'district'
                        ? 'border-vintage-red bg-vintage-red/5 ring-1 ring-vintage-red'
                        : 'border-vintage-border bg-white hover:bg-vintage-card'
                    }`}
                  >
                    <p className="font-bold text-vintage-charcoal">District-Wide Pass</p>
                    <p className="text-[11px] text-vintage-charcoal/70 font-mono mt-0.5">${finalPrice} USD (All High Schools)</p>
                  </button>
                </div>
              </div>

              {/* Payment Method Switcher */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-bold text-vintage-charcoal uppercase tracking-wider">
                  Payment Preference:
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs font-bold text-vintage-charcoal cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-vintage-red"
                    />
                    <CreditCard className="w-4 h-4 text-vintage-sepia" />
                    <span>Credit Card / Instant Digital Pay</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-vintage-charcoal cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="po"
                      checked={paymentMethod === 'po'}
                      onChange={() => setPaymentMethod('po')}
                      className="accent-vintage-red"
                    />
                    <FileText className="w-4 h-4 text-vintage-sepia" />
                    <span>School District Purchase Order (PO)</span>
                  </label>
                </div>
              </div>

              {/* Form Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-vintage-charcoal font-semibold mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ms. Sarah Jenkins"
                    className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-vintage-charcoal font-semibold mb-1">
                    School / District Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sjenkins@oakridgehs.edu"
                    className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-vintage-charcoal font-semibold mb-1">
                    High School / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.schoolName}
                    onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                    placeholder="Oakridge High School Art Dept"
                    className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                  />
                </div>

                {paymentMethod === 'po' ? (
                  <div>
                    <label className="block text-xs font-mono text-vintage-charcoal font-semibold mb-1">
                      Purchase Order # (Optional if pending)
                    </label>
                    <input
                      type="text"
                      value={formData.poNumber}
                      onChange={(e) => setFormData({ ...formData, poNumber: e.target.value })}
                      placeholder="PO-2026-8941"
                      className="w-full bg-white border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-mono text-vintage-charcoal font-semibold mb-1">
                      Card Details (Simulated Test Mode)
                    </label>
                    <input
                      type="text"
                      disabled
                      value="•••• •••• •••• 4242 (Instant Educator Access)"
                      className="w-full bg-vintage-card border border-vintage-border rounded px-3 py-2 text-xs text-vintage-charcoal/70 cursor-not-allowed"
                    />
                  </div>
                )}
              </div>

              {/* Security & Guarantee Callout */}
              <div className="bg-amber-50/70 border border-amber-200 p-3 rounded text-xs text-amber-900 flex items-center gap-2 font-sans">
                <ShieldCheck className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>
                  <strong>30-Day Educator Satisfaction Guarantee:</strong> If this curriculum doesn't elevate your photography classroom, email us for a 100% refund.
                </span>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded-md shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-98"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    Complete License Order (${finalPrice} USD)
                  </span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
