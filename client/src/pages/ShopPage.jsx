import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, CheckCircle2, Sparkles, Download, ShoppingBag, Eye, Tag, Layers, Filter } from 'lucide-react';
import FilmStrip from '../components/FilmStrip';
import SEO from '../components/SEO';
import { initialProducts } from '../data/productsData.js';

export default function ShopPage({ onOpenSampleModal, onSelectProductToBuy }) {
  const [products, setProducts] = useState(initialProducts);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch products from Express REST API
    const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
    const url = apiBase.endsWith('/products') ? apiBase : `${apiBase}/products`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(() => {
        // Fallback to local imported seed data seamlessly
        setProducts(initialProducts);
      });
  }, []);

  const categories = ['All', 'Beginner', 'Advanced & Darkroom', 'Digital & Mobile', 'Bundles'];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  // Schema.org Product Structured Data JSON-LD
  const shopSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': products.map((p, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': p.title,
        'description': p.description,
        'offers': {
          '@type': 'Offer',
          'price': p.price.toString(),
          'priceCurrency': 'USD',
          'availability': 'https://schema.org/InStock'
        }
      }
    }))
  };

  return (
    <>
      <SEO
        title="Curriculum Shop — Gesundheit Photography Curriculums"
        description="Browse affordable high school photography curriculums, 35mm darkroom manuals, digital storytelling guides, and complete department bundles."
        jsonLd={shopSchema}
      />

      <div className="space-y-12 pb-20 bg-vintage-canvas">
        
        {/* Shop Page Header */}
        <section className="bg-vintage-paper py-12 border-b border-vintage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="vintage-stamp text-xs bg-white">FULL CATALOG & SCHOOL LICENSES</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-black text-vintage-charcoal">
              High School Photography <span className="text-vintage-red italic">Curriculums</span>
            </h1>
            <p className="text-sm sm:text-base text-vintage-charcoal/70 font-sans max-w-2xl mx-auto">
              Select an individual module or unlock our <strong>$149 Complete Department Bundle</strong> for lifetime school-wide licensing with unlimited student printing rights.
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-vintage-border pb-4">
            <span className="text-xs font-mono font-bold text-vintage-sepia mr-2 hidden sm:inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-mono font-bold rounded-md transition-all ${
                  activeCategory === cat
                    ? 'bg-vintage-red text-white shadow-md'
                    : 'bg-vintage-card text-vintage-charcoal hover:bg-vintage-paper border border-vintage-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Cards Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-vintage-card rounded-lg border-2 border-vintage-charcoal shadow-vintage-card overflow-hidden flex flex-col justify-between relative group ${
                  product.isFeatured ? 'ring-2 ring-vintage-red' : ''
                }`}
              >
                {/* Badge Banner */}
                {product.badge && (
                  <div className="bg-vintage-red text-white text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 text-right flex items-center justify-between border-b border-black">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      {product.badge}
                    </span>
                    <span>LIFETIME DEPARTMENT LICENSE</span>
                  </div>
                )}

                <div className="p-6 sm:p-8 space-y-6 flex-1">
                  
                  {/* Title & Price Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-vintage-border pb-5">
                    <div>
                      <span className="text-xs font-mono text-vintage-sepia font-bold">
                        {product.level} • {product.targetGrade}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-vintage-charcoal mt-1">
                        {product.title}
                      </h2>
                      <p className="text-xs font-sans text-vintage-charcoal/70 mt-1">{product.subtitle}</p>
                    </div>

                    <div className="text-left sm:text-right flex-shrink-0 bg-white p-3 rounded-md border border-vintage-border shadow-xs">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-3xl font-black text-vintage-red">${product.price}</span>
                        <span className="text-xs font-mono text-vintage-charcoal/40 line-through">${product.origPrice}</span>
                      </div>
                      <span className="block text-[10px] font-mono text-emerald-700 font-semibold">One-Time / No Renewal Fees</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-vintage-charcoal/80 font-sans leading-relaxed">
                    {product.description}
                  </p>

                  {/* Page & Format Spec Badges */}
                  <div className="bg-white p-3 rounded border border-vintage-border font-mono text-xs text-vintage-charcoal flex flex-wrap justify-between gap-2">
                    <span><strong>Format:</strong> {product.format}</span>
                    <span><strong>Length:</strong> {product.pageCount}</span>
                  </div>

                  {/* Feature Bullet Points */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold text-vintage-sepia uppercase tracking-wider">
                      Key Curriculum Deliverables:
                    </h4>
                    <ul className="space-y-1.5 font-sans text-xs text-vintage-charcoal/90">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-vintage-red flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Card Action Footer */}
                <div className="p-6 bg-vintage-paper border-t border-vintage-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={onOpenSampleModal}
                    className="w-full sm:w-auto px-4 py-2.5 text-xs font-mono text-vintage-charcoal hover:bg-white rounded border border-vintage-border flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-4 h-4 text-vintage-sepia" />
                    <span>Preview Sample Unit</span>
                  </button>

                  <button
                    onClick={() => onSelectProductToBuy(product)}
                    className="w-full sm:w-auto px-6 py-3 text-xs font-mono font-bold text-white bg-vintage-red hover:bg-red-700 rounded shadow-md flex items-center justify-center gap-2 transform active:scale-98"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Buy License / Request PO (${product.price})</span>
                  </button>
                </div>

              </motion.div>
            ))}
          </div>
        </section>

        {/* Film Strip Accent */}
        <FilmStrip />

      </div>
    </>
  );
}
