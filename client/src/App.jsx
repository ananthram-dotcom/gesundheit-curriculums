import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OttoChatbot from './components/OttoChatbot';
import SamplePreviewModal from './components/SamplePreviewModal';
import CheckoutModal from './components/CheckoutModal';

import LandingPage from './pages/LandingPage';
import ShopPage from './pages/ShopPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

// Scroll to top component on route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [selectedProductToBuy, setSelectedProductToBuy] = useState(null);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-vintage-canvas text-vintage-charcoal font-sans">
      <ScrollToTop />
      
      {/* Navigation Header */}
      <Navbar
        onOpenSampleModal={() => setIsSampleModalOpen(true)}
      />

      {/* Main Page Viewport */}
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                onOpenSampleModal={() => setIsSampleModalOpen(true)}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <ShopPage
                onOpenSampleModal={() => setIsSampleModalOpen(true)}
                onSelectProductToBuy={(product) => setSelectedProductToBuy(product)}
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Otto AI Chatbot Widget */}
      <OttoChatbot />

      {/* Interactive Sample Preview Modal */}
      <SamplePreviewModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
      />

      {/* Instant License Checkout Modal */}
      <CheckoutModal
        product={selectedProductToBuy}
        isOpen={!!selectedProductToBuy}
        onClose={() => setSelectedProductToBuy(null)}
      />
    </div>
  );
}
