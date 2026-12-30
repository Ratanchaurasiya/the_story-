'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollToTop from '../routing/scroll-to-top';
import SmoothScroll from '../routing/smooth-scroll';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import FloatingWhatsApp from '../layout/floating-whatsapp';
import MobileBottomBar from '../layout/mobile-bottom-bar';
import ToastNotification from '../ui/toast-notification';
import BrochureModal from '../modals/brochure-modal';

const AppActionsContext = createContext({
  openBrochure: () => {},
  showToast: () => {},
});

export function useAppActions() {
  return useContext(AppActionsContext);
}

export default function ClientShell({ children }) {
  const [toast, setToast] = useState(null);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [brochureAccess, setBrochureAccess] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast(message ? { message, type, id: Date.now() } : null);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);
  const openBrochure = useCallback(() => setIsBrochureOpen(true), []);
  const closeBrochure = useCallback(() => setIsBrochureOpen(false), []);
  const resetBrochureAccess = useCallback(() => setBrochureAccess(null), []);

  return (
    <AppActionsContext.Provider value={{ openBrochure, showToast }}>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:px-5 focus:py-3 focus:rounded-full focus:bg-ink focus:text-cream focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <div className="min-h-screen relative font-sans bg-canvas text-fg">
          <Navbar />
          <main id="main-content" tabIndex={-1} className="relative z-10 min-h-[60vh] outline-none">
            {children}
          </main>
          <Footer onOpenBrochure={openBrochure} />
          <FloatingWhatsApp />
          <MobileBottomBar />

          <BrochureModal
            isOpen={isBrochureOpen}
            onClose={closeBrochure}
            brochureAccess={brochureAccess}
            onUnlock={setBrochureAccess}
            onResetAccess={resetBrochureAccess}
            onShowToast={showToast}
          />
          {toast && (
            <ToastNotification message={toast.message} type={toast.type} onClose={dismissToast} />
          )}
        </div>
        <div id="modal-root" />
      </MotionConfig>
    </AppActionsContext.Provider>
  );
}
