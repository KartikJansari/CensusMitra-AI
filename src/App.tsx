import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { ChatAssistant } from './components/ChatAssistant';
import { SelfEnumerationPortal } from './components/SelfEnumerationPortal';
import { ScheduleExplorer } from './components/ScheduleExplorer';
import { FactCheckShield } from './components/FactCheckShield';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ComplianceAuditModal } from './components/ComplianceAuditModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageCode } from './types/census';
import { getTranslations } from './i18n/translations';
import { ShieldCheck, Lock, PhoneCall, Bot, Terminal } from 'lucide-react';

const VALID_LANGUAGES: LanguageCode[] = ['en', 'hi', 'bn', 'mr', 'te', 'ta', 'gu', 'kn', 'ml', 'pa', 'or', 'as'];

export default function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'self-enum' | 'schedules' | 'fact-check' | 'analytics'>('chat');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = window.localStorage.getItem('censusmitra_lang') as LanguageCode | null;
      if (saved && VALID_LANGUAGES.includes(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const t = getTranslations(selectedLanguage);

  // Sync HTML lang attribute and persist user choice
  useEffect(() => {
    document.documentElement.lang = selectedLanguage;
    try {
      window.localStorage.setItem('censusmitra_lang', selectedLanguage);
    } catch {
      // Ignore storage access errors
    }
  }, [selectedLanguage]);

  // Keyboard accessibility listeners (Alt+1..5 for tabs, Alt+T for audit suite)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        if (e.key === '1') {
          e.preventDefault();
          setActiveTab('chat');
        } else if (e.key === '2') {
          e.preventDefault();
          setActiveTab('self-enum');
        } else if (e.key === '3') {
          e.preventDefault();
          setActiveTab('schedules');
        } else if (e.key === '4') {
          e.preventDefault();
          setActiveTab('fact-check');
        } else if (e.key === '5') {
          e.preventDefault();
          setActiveTab('analytics');
        } else if (e.key.toLowerCase() === 't' || e.key.toLowerCase() === 'a') {
          e.preventDefault();
          setIsAuditModalOpen((prev) => !prev);
        }
      } else if (e.key === 'Escape' && isAuditModalOpen) {
        setIsAuditModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuditModalOpen]);

  const handleAskCensusMitra = useCallback((prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    setActiveTab('chat');
    setPendingPrompt(trimmed);
  }, []);

  const handlePendingPromptConsumed = useCallback(() => {
    setPendingPrompt(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Accessibility Skip Link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-slate-900 focus:text-white focus:p-3 focus:rounded-xl focus:shadow-xl focus:outline-none"
      >
        {t.skipToMain}
      </a>

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        onOpenAuditModal={() => setIsAuditModalOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 py-4" tabIndex={-1}>
        <ErrorBoundary>
          <div
            role="tabpanel"
            id="panel-chat"
            aria-labelledby="nav-tab-chat"
            hidden={activeTab !== 'chat'}
            className={activeTab === 'chat' ? 'block' : 'hidden'}
          >
            <ChatAssistant
              selectedLanguage={selectedLanguage}
              onNavigateTab={setActiveTab}
              pendingPrompt={pendingPrompt}
              onPendingPromptConsumed={handlePendingPromptConsumed}
            />
          </div>

          <div
            role="tabpanel"
            id="panel-self-enum"
            aria-labelledby="nav-tab-self-enum"
            hidden={activeTab !== 'self-enum'}
            className={activeTab === 'self-enum' ? 'block' : 'hidden'}
          >
            <SelfEnumerationPortal
              selectedLanguage={selectedLanguage}
              onAskCensusMitra={handleAskCensusMitra}
            />
          </div>

          <div
            role="tabpanel"
            id="panel-schedules"
            aria-labelledby="nav-tab-schedules"
            hidden={activeTab !== 'schedules'}
            className={activeTab === 'schedules' ? 'block' : 'hidden'}
          >
            <ScheduleExplorer
              selectedLanguage={selectedLanguage}
              onAskCensusMitra={handleAskCensusMitra}
            />
          </div>

          <div
            role="tabpanel"
            id="panel-fact-check"
            aria-labelledby="nav-tab-fact-check"
            hidden={activeTab !== 'fact-check'}
            className={activeTab === 'fact-check' ? 'block' : 'hidden'}
          >
            <FactCheckShield
              selectedLanguage={selectedLanguage}
              onAskCensusMitra={handleAskCensusMitra}
            />
          </div>

          <div
            role="tabpanel"
            id="panel-analytics"
            aria-labelledby="nav-tab-analytics"
            hidden={activeTab !== 'analytics'}
            className={activeTab === 'analytics' ? 'block' : 'hidden'}
          >
            <AnalyticsDashboard
              selectedLanguage={selectedLanguage}
              onAskCensusMitra={handleAskCensusMitra}
            />
          </div>
        </ErrorBoundary>
      </main>

      {/* Persistent Civic Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto text-slate-600 text-xs py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-amber-400 font-serif font-bold flex items-center justify-center text-sm shrink-0">
              2027
            </div>
            <div>
              <div className="font-bold text-slate-800">{t.footerTitle}</div>
              <div className="text-[11px] text-slate-500">{t.footerSubtitle}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-500 text-[11px]">
            <button
              type="button"
              onClick={() => setIsAuditModalOpen(true)}
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer"
              title={t.auditSuiteFooter}
            >
              <Terminal className="w-3.5 h-3.5 text-amber-700" />
              <span>{t.auditSuiteFooter}</span>
            </button>

            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.confidentialAct}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.dpdpCompliant}</span>
            </div>

            <div className="flex items-center gap-1.5 font-medium text-slate-700">
              <PhoneCall className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.tollFree}: <strong>1800-11-2027</strong></span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Quick-Access Button when on other tabs */}
      {activeTab !== 'chat' && (
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-tr from-amber-600 to-orange-500 text-white p-3.5 rounded-full shadow-lg shadow-orange-500/30 hover:scale-105 transition-transform flex items-center gap-2 font-semibold text-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
          title={t.floatingAsk}
          aria-label={t.floatingAsk}
        >
          <Bot className="w-5 h-5" />
          <span className="hidden sm:inline">{t.floatingAsk}</span>
        </button>
      )}

      {/* Compliance & Quality Audit Inspector Modal */}
      <ComplianceAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        selectedLanguage={selectedLanguage}
      />
    </div>
  );
}
