/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { LegalTab, PageRoute } from './config/site';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LaunchModal } from './components/LaunchModal';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PricingPage } from './pages/PricingPage';
import { RunnersPage } from './pages/RunnersPage';
import { FaqsPage } from './pages/FaqsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function parseHash(): { route: PageRoute; legalTab: LegalTab } {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  switch (hash) {
    case 'how-it-works':
      return { route: 'how-it-works', legalTab: 'terms' };
    case 'pricing':
      return { route: 'pricing', legalTab: 'terms' };
    case 'runners':
      return { route: 'runners', legalTab: 'terms' };
    case 'faqs':
      return { route: 'faqs', legalTab: 'terms' };
    case 'about':
      return { route: 'about', legalTab: 'terms' };
    case 'contact':
      return { route: 'contact', legalTab: 'terms' };
    case 'legal/privacy':
      return { route: 'legal', legalTab: 'privacy' };
    case 'legal/runner-terms':
      return { route: 'legal', legalTab: 'runner-terms' };
    case 'legal/cancellation':
      return { route: 'legal', legalTab: 'cancellation' };
    case 'legal':
    case 'legal/terms':
      return { route: 'legal', legalTab: 'terms' };
    default:
      return { route: 'home', legalTab: 'terms' };
  }
}

export default function App() {
  const initial = parseHash();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [legalTab, setLegalTab] = useState<LegalTab>(initial.legalTab);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<
    'general' | 'google-play' | 'app-store' | 'customer' | 'runner'
  >('general');

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setCurrentRoute(next.route);
      setLegalTab(next.legalTab);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route: PageRoute, nextLegalTab?: LegalTab) => {
    setCurrentRoute(route);
    if (nextLegalTab) setLegalTab(nextLegalTab);

    if (route === 'home') {
      window.location.hash = '';
    } else if (route === 'legal') {
      window.location.hash = `#/legal/${nextLegalTab || legalTab}`;
    } else {
      window.location.hash = `#/${route}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModal = (
    ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner' = 'general'
  ) => {
    setModalContext(ctx);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B12] text-slate-100">
      <Header
        currentRoute={currentRoute}
        onNavigate={(r) => navigate(r)}
        onOpenDownload={() => openModal('general')}
      />

      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage onNavigate={navigate} onOpenModal={openModal} />
        )}
        {currentRoute === 'how-it-works' && (
          <HowItWorksPage onNavigate={navigate} onOpenModal={openModal} />
        )}
        {currentRoute === 'pricing' && (
          <PricingPage onNavigate={navigate} onOpenModal={openModal} />
        )}
        {currentRoute === 'runners' && <RunnersPage onOpenModal={openModal} />}
        {currentRoute === 'faqs' && <FaqsPage onNavigate={navigate} />}
        {currentRoute === 'about' && (
          <AboutPage onNavigate={navigate} onOpenModal={openModal} />
        )}
        {currentRoute === 'contact' && <ContactPage />}
        {currentRoute === 'legal' && (
          <LegalPage
            activeTab={legalTab}
            onSelectTab={(tab) => navigate('legal', tab)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onStoreClick={(store) => openModal(store)}
      />

      <LaunchModal
        isOpen={modalOpen}
        initialContext={modalContext}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
