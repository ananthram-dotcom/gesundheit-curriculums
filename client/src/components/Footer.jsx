import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Mail, ShieldCheck, FileText, CheckCircle2, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-vintage-filmDark text-vintage-card border-t-4 border-vintage-red relative overflow-hidden">
      {/* Film Grain Texture */}
      <div className="absolute inset-0 bg-film-grain opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-vintage-card flex items-center justify-center p-1 shadow bg-vintage-card">
                <img src="/logo-icon.svg" alt="Gesundheit Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-serif text-2xl font-black text-white">Gesundheit</span>
            </div>
            <p className="text-xs text-vintage-card/70 leading-relaxed font-sans">
              Dedicated to delivering the highest quality, most affordable analog and digital photography curriculums to high schools, art educators, and homeschoolers worldwide.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300/80 bg-black/40 px-3 py-1.5 rounded border border-amber-500/20 w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>COPPA & FERPA Compliant</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-200 tracking-wide border-b border-amber-500/20 pb-1">
              Curriculum Catalog
            </h4>
            <ul className="space-y-2 text-xs font-mono text-vintage-card/80">
              <li>
                <Link to="/shop" className="hover:text-amber-300 transition-colors">
                  • Beginner Photo 101 ($49)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-amber-300 transition-colors">
                  • Advanced Analog & Darkroom ($69)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-amber-300 transition-colors">
                  • Digital Storytelling ($39)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-amber-300 transition-colors font-bold text-amber-400">
                  ★ Complete Department Bundle ($149)
                </Link>
              </li>
            </ul>
          </div>

          {/* District & PO Procurement */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-200 tracking-wide border-b border-amber-500/20 pb-1">
              School District Orders
            </h4>
            <p className="text-xs text-vintage-card/70 leading-relaxed font-sans">
              We accept official High School & District Purchase Orders, credit cards, and school checks. W-9 forms available upon request.
            </p>
            <div className="space-y-1 text-xs font-mono text-vintage-card/90">
              <p>Email: <a href="mailto:licensing@gesundheit-photo.com" className="text-amber-300 underline">licensing@gesundheit-photo.com</a></p>
              <p>Vendor W-9 ID: Available Instant Download</p>
              <p>Districts: 100% Tax-Exempt Purchasing</p>
            </div>
          </div>

          {/* Educator Newsletter */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-200 tracking-wide border-b border-amber-500/20 pb-1">
              Free Educator Updates
            </h4>
            <p className="text-xs text-vintage-card/70 leading-relaxed">
              Get monthly photography assignment prompts, darkroom tips, and free unit downloads delivered to your inbox.
            </p>

            {subscribed ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded text-xs text-emerald-200 flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Success! You're subscribed to educator updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@school.edu"
                    className="w-full bg-black/60 border border-vintage-card/20 rounded px-3 py-2 text-xs text-white placeholder-vintage-card/40 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-vintage-red text-white text-xs font-mono font-bold rounded hover:bg-red-600 transition-colors"
                  >
                    Join
                  </button>
                </div>
                <span className="text-[10px] font-mono text-vintage-card/50 block">No spam ever. Unsubscribe anytime.</span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Footer Links */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-vintage-card/60 gap-4">
          <p>© {new Date().getFullYear()} Gesundheit Photography Curriculums. Crafted for visual storytelling educators.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Sitemap.xml</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
