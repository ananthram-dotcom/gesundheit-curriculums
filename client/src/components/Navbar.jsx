import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Sparkles, Menu, X, Download, ShieldCheck, ShoppingBag } from 'lucide-react';

export default function Navbar({ onOpenSampleModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-vintage-border shadow-sm">
      {/* Top Banner Notice */}
      <div className="bg-vintage-filmDark text-vintage-card px-4 py-1.5 text-xs text-center font-mono flex items-center justify-center gap-2 border-b border-black">
        <span className="inline-block w-2 h-2 rounded-full bg-vintage-red animate-pulse"></span>
        <span>SPECIAL SCHOOL DISTRICT PRICING: Complete Department Pass just <strong>$149 Lifetime</strong> (No Annual Subscriptions!)</span>
        <Link to="/shop" className="underline text-amber-300 hover:text-amber-200 ml-1 font-sans text-[11px]">
          View Shop &rarr;
        </Link>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-vintage-card border-2 border-vintage-charcoal overflow-hidden flex items-center justify-center shadow-sm group-hover:rotate-3 group-hover:scale-105 transition-all duration-300 relative p-1">
            <img
              src="/logo-icon.svg"
              alt="Gesundheit Camera Aperture Logo"
              className="w-full h-full object-contain"
            />
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-vintage-red rounded-full border border-white animate-pulse"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-black tracking-tight text-vintage-charcoal">
                Gesundheit
              </span>
              <span className="vintage-stamp text-[9px] px-1.5 py-0">EST. 2024</span>
            </div>
            <p className="text-[11px] font-mono text-vintage-sepia font-medium tracking-tight -mt-1">
              High School Photography Curriculums
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link
            to="/"
            className={`transition-colors py-1 border-b-2 ${
              isActive('/')
                ? 'text-vintage-red border-vintage-red font-semibold'
                : 'text-vintage-charcoal hover:text-vintage-sepia border-transparent'
            }`}
          >
            Home
          </Link>

          <Link
            to="/shop"
            className={`transition-colors py-1 border-b-2 flex items-center gap-1.5 ${
              isActive('/shop')
                ? 'text-vintage-red border-vintage-red font-semibold'
                : 'text-vintage-charcoal hover:text-vintage-sepia border-transparent'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Curriculum Shop
          </Link>

          <Link
            to="/contact"
            className={`transition-colors py-1 border-b-2 ${
              isActive('/contact')
                ? 'text-vintage-red border-vintage-red font-semibold'
                : 'text-vintage-charcoal hover:text-vintage-sepia border-transparent'
            }`}
          >
            Contact & POs
          </Link>

          <Link
            to="/privacy"
            className={`transition-colors py-1 border-b-2 ${
              isActive('/privacy')
                ? 'text-vintage-red border-vintage-red font-semibold'
                : 'text-vintage-charcoal hover:text-vintage-sepia border-transparent'
            }`}
          >
            Privacy Policy
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenSampleModal}
            className="px-4 py-2 text-xs font-mono font-semibold text-vintage-charcoal bg-vintage-card hover:bg-vintage-paper border border-vintage-border rounded-md transition-all shadow-sm flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-vintage-sepia" />
            Preview Sample Unit
          </button>

          <Link
            to="/shop"
            className="px-5 py-2.5 text-xs font-semibold text-white bg-vintage-red hover:bg-red-700 rounded-md transition-all shadow-md flex items-center gap-2 hover:shadow-lg transform active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Buy Curriculums
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-vintage-charcoal hover:bg-vintage-card"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-vintage-card border-b border-vintage-border px-4 pt-4 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-serif font-bold text-vintage-charcoal hover:bg-vintage-paper"
          >
            Home
          </Link>
          <Link
            to="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-serif font-bold text-vintage-charcoal hover:bg-vintage-paper"
          >
            Curriculum Shop ($39 - $149)
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-serif font-bold text-vintage-charcoal hover:bg-vintage-paper"
          >
            Contact & School Licensing
          </Link>
          <Link
            to="/privacy"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-serif font-bold text-vintage-charcoal hover:bg-vintage-paper"
          >
            Privacy & COPPA Policy
          </Link>

          <div className="pt-4 border-t border-vintage-border flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSampleModal();
              }}
              className="w-full py-2.5 text-xs font-mono font-bold text-vintage-charcoal bg-white border border-vintage-border rounded-md flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-vintage-sepia" />
              Preview Sample Unit PDF
            </button>

            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-sm font-bold text-white bg-vintage-red text-center rounded-md shadow"
            >
              Explore All Curriculums
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
