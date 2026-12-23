import React, { useState, useMemo, useCallback } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Scale,
  Lock,
  Send,
  Sparkles,
  Loader2,
  Copy,
  Check,
  X,
  HelpCircle,
} from 'lucide-react';
import { MYTH_BUSTER_DATABASE } from '../data/censusData';
import { LanguageCode } from '../types/census';
import { sanitizeInput } from '../utils/securityAndValidation';
import { getTranslations } from '../i18n/translations';

interface FactCheckShieldProps {
  selectedLanguage: LanguageCode;
  onAskCensusMitra: (prompt: string) => void;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, i) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={i} className="px-1 py-0.5 rounded bg-slate-200/70 text-slate-900 font-mono text-[11px]">
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{token}</React.Fragment>;
  });
}

function renderVerdictMarkdown(text: string): React.ReactNode {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: { type: 'ul' | 'ol'; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listItems) return;
    if (listItems.type === 'ul') {
      blocks.push(
        <ul key={`${keyPrefix}-ul-${blocks.length}`} className="list-disc list-inside space-y-1 my-1.5">
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    } else {
      blocks.push(
        <ol key={`${keyPrefix}-ol-${blocks.length}`} className="list-decimal list-inside space-y-1 my-1.5">
          {listItems.items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    }
    listItems = null;
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(`l-${idx}`);
      return;
    }
    const ulMatch = trimmed.match(/^[-*•]\s+(.+)/);
    const olMatch = trimmed.match(/^\d+\.\s+(.+)/);
    if (ulMatch) {
      if (!listItems || listItems.type !== 'ul') {
        flushList(`l-${idx}`);
        listItems = { type: 'ul', items: [] };
      }
      listItems.items.push(ulMatch[1]);
    } else if (olMatch) {
      if (!listItems || listItems.type !== 'ol') {
        flushList(`l-${idx}`);
        listItems = { type: 'ol', items: [] };
      }
      listItems.items.push(olMatch[1]);
    } else {
      flushList(`l-${idx}`);
      const headingMatch = trimmed.match(/^#{1,3}\s+(.+)/);
      if (headingMatch) {
        blocks.push(
          <h4 key={`h-${idx}`} className="font-bold text-slate-900 mt-2 mb-1">
            {renderInlineMarkdown(headingMatch[1])}
          </h4>
        );
      } else {
        blocks.push(
          <p key={`p-${idx}`} className="mb-1.5 last:mb-0">
            {renderInlineMarkdown(trimmed)}
          </p>
        );
      }
    }
  });
  flushList('end');
  return blocks;
}

function detectVerdictBadge(text: string): 'FALSE' | 'TRUE' | 'MISLEADING' | 'UNVERIFIED' | null {
  const top = text.slice(0, 180).toUpperCase();
  if (/\bFALSE\b|गलत|झूठा|ખોટું|ખોટો/.test(top)) return 'FALSE';
  if (/\bMISLEADING\b|भ्रामक|ભ્રામક/.test(top)) return 'MISLEADING';
  if (/\bTRUE\b|\bFACT\b|सही|सत्य|સાચું/.test(top)) return 'TRUE';
  if (/\bUNVERIFIED\b|अपुष्ट/.test(top)) return 'UNVERIFIED';
  return null;
}

const SAMPLE_CLAIMS: Record<'en' | 'hi' | 'gu', string[]> = {
  en: [
    'Will census enumerators ask for my bank OTP?',
    'Is Aadhaar mandatory for Census 2027?',
    'Can police use my census answers in court?',
  ],
  hi: [
    'क्या जनगणना में बैंक OTP माँगा जाएगा?',
    'क्या जनगणना 2027 में आधार कार्ड अनिवार्य है?',
    'क्या पुलिस जनगणना के जवाब अदालत में इस्तेमाल कर सकती है?',
  ],
  gu: [
    'શું વસ્તી ગણતરીમાં બેંક OTP માંગવામાં આવશે?',
    'શું વસ્તી ગણતરી 2027માં આધાર કાર્ડ ફરજિયાત છે?',
    'શું પોલીસ વસ્તી ગણતરીના જવાબો કોર્ટમાં વાપરી શકે છે?',
  ],
};

export const FactCheckShield: React.FC<FactCheckShieldProps> = ({
  selectedLanguage,
  onAskCensusMitra,
}) => {
  const t = getTranslations(selectedLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customRumorInput, setCustomRumorInput] = useState('');
  const [lastVerifiedQuery, setLastVerifiedQuery] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedResponse, setVerifiedResponse] = useState<string | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [copiedVerdict, setCopiedVerdict] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(MYTH_BUSTER_DATABASE.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const filteredMyths = useMemo(() => {
    const cleanSearch = sanitizeInput(searchQuery).toLowerCase();
    return MYTH_BUSTER_DATABASE.filter((item) => {
      const matchesSearch =
        !cleanSearch ||
        item.rumor.toLowerCase().includes(cleanSearch) ||
        item.rumorHi.toLowerCase().includes(cleanSearch) ||
        item.fact.toLowerCase().includes(cleanSearch) ||
        item.factHi.toLowerCase().includes(cleanSearch) ||
        item.legalBasis.toLowerCase().includes(cleanSearch) ||
        item.source.toLowerCase().includes(cleanSearch) ||
        item.category.toLowerCase().includes(cleanSearch) ||
        item.verdict.toLowerCase().includes(cleanSearch);

      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const runVerification = useCallback(
    async (rawClaim: string) => {
      const query = sanitizeInput(rawClaim).trim();
      if (!query || isVerifying) return;

      setCustomRumorInput(query);
      setLastVerifiedQuery(query);
      setIsVerifying(true);
      setVerifiedResponse(null);
      setVerifyError(null);
      setCopiedVerdict(false);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: `Fact-check this claim or WhatsApp forward carefully: "${query}". Start your first line with a clear verdict using one of: VERDICT: FALSE, VERDICT: TRUE, VERDICT: MISLEADING, or VERDICT: UNVERIFIED. Then give a concise, accurate explanation with short bullet points. If (and only if) this claim is about India's Census 2027, privacy, or legal obligation, cite Section 15 of the Census Act, 1948 and relevant protections.`,
            language: selectedLanguage,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || `Verification service returned HTTP ${res.status}.`);
        }
        if (!data.replyText) {
          throw new Error('Verification service returned an empty response. Please try again.');
        }
        setVerifiedResponse(data.replyText);
      } catch (err: any) {
        setVerifyError(err?.message || 'Unable to reach the fact-check service right now. Please try again.');
      } finally {
        setIsVerifying(false);
      }
    },
    [isVerifying, selectedLanguage]
  );

  const handleVerifyCustomRumor = (e: React.FormEvent) => {
    e.preventDefault();
    runVerification(customRumorInput);
  };

  const handleCopyVerdict = async () => {
    if (!verifiedResponse) return;
    const textToCopy = `${t.fcVerdictTitle}\nClaim: "${lastVerifiedQuery}"\n\n${verifiedResponse}`;
    try {
      await navigator.clipboard?.writeText(textToCopy);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = textToCopy;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore clipboard errors
      }
      document.body.removeChild(temp);
    }
    setCopiedVerdict(true);
    setTimeout(() => setCopiedVerdict(false), 2000);
  };

  const detectedVerdict = verifiedResponse ? detectVerdictBadge(verifiedResponse) : null;
  const hasActiveFilters = Boolean(searchQuery.trim()) || selectedCategory !== 'All';
  const sampleClaims =
    selectedLanguage === 'hi'
      ? SAMPLE_CLAIMS.hi
      : selectedLanguage === 'gu'
      ? SAMPLE_CLAIMS.gu
      : SAMPLE_CLAIMS.en;

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-4 space-y-6">
      {/* Privacy Shield Top Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 text-white rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold tracking-wide border border-emerald-500/30 flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>{t.fcBadge}</span>
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {t.fcTitle}
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl mt-1">
            {t.fcDesc}
          </p>
        </div>

        <div className="bg-emerald-900/40 border border-emerald-500/30 rounded-xl p-3.5 text-xs text-slate-200 shrink-0 max-w-xs">
          <div className="flex items-center gap-1.5 font-bold text-emerald-300">
            <Scale className="w-4 h-4" />
            <span>{t.fcSidebarTitle}</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
            {t.fcSidebarDesc}
          </p>
        </div>
      </div>

      {/* Interactive AI Rumor Verifier */}
      <div className="bg-white border-2 border-amber-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-amber-100 rounded-lg text-amber-800">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {t.fcVerifierTitle}
            </h3>
            <p className="text-xs text-slate-500">
              {t.fcVerifierDesc}
            </p>
          </div>
        </div>

        <form onSubmit={handleVerifyCustomRumor} className="space-y-2.5 mt-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              id="rumor-verifier-input"
              value={customRumorInput}
              onChange={(e) => setCustomRumorInput(e.target.value)}
              disabled={isVerifying}
              placeholder={t.fcVerifierPlaceholder}
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-800 disabled:opacity-60"
            />
            <button
              type="submit"
              id="verify-rumor-btn"
              disabled={!customRumorInput.trim() || isVerifying}
              className="bg-amber-600 hover:bg-amber-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              {isVerifying ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              <span>{isVerifying ? t.fcVerifyingBtn : t.fcVerifyBtn}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {sampleClaims.map((claim, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isVerifying}
                onClick={() => runVerification(claim)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-left"
              >
                {claim}
              </button>
            ))}
          </div>
        </form>

        {verifyError && (
          <div
            role="alert"
            className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{verifyError}</span>
            </div>
            <button
              type="button"
              onClick={() => runVerification(lastVerifiedQuery || customRumorInput)}
              className="shrink-0 px-2.5 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-900 font-semibold cursor-pointer"
            >
              {t.retryLabel}
            </button>
          </div>
        )}

        {verifiedResponse && (
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1.5 font-bold text-emerald-800 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t.fcVerdictTitle}</span>
                </span>
                {detectedVerdict && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1 ${
                      detectedVerdict === 'FALSE'
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : detectedVerdict === 'TRUE'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : detectedVerdict === 'MISLEADING'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-slate-200 text-slate-700 border border-slate-300'
                    }`}
                  >
                    {detectedVerdict === 'FALSE' ? (
                      <XCircle className="w-3 h-3" />
                    ) : detectedVerdict === 'TRUE' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : detectedVerdict === 'MISLEADING' ? (
                      <AlertTriangle className="w-3 h-3" />
                    ) : (
                      <HelpCircle className="w-3 h-3" />
                    )}
                    <span>{t.fcVerdictPrefix} {detectedVerdict}</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyVerdict}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-2 py-1 rounded-md cursor-pointer"
                >
                  {copiedVerdict ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700">{t.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{t.copyLabel}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onAskCensusMitra(`Tell me more about: ${lastVerifiedQuery || customRumorInput.trim()}`)}
                  className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
                >
                  {t.fcAskMore}
                </button>
                <button
                  type="button"
                  onClick={() => setVerifiedResponse(null)}
                  aria-label="Close verdict"
                  className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {lastVerifiedQuery && (
              <div className="text-[11px] text-slate-500 italic">
                "{lastVerifiedQuery}"
              </div>
            )}

            <div className="leading-relaxed text-slate-700">
              {renderVerdictMarkdown(verifiedResponse)}
            </div>
          </div>
        )}
      </div>

      {/* Category Filter & Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="myth-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.fcSearchPlaceholder}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-800 focus:bg-white transition-all"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-slate-500 px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-200 tabular-nums">
              {filteredMyths.length} / {MYTH_BUSTER_DATABASE.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
              >
                {t.fcClearFilters}
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-slate-100">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            {t.fcCategoryLabel}
          </span>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat === 'All' ? t.schedAll : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Myth vs Fact Cards Grid */}
      {filteredMyths.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-600">{t.fcNoResults}</p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{t.fcClearFilters}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMyths.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3"
            >
              {/* Header / Category & Verdict */}
              <div className="flex items-start justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {item.category}
                </span>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1 ${
                    item.verdict === 'FALSE'
                      ? 'bg-red-100 text-red-800 border border-red-200'
                      : item.verdict === 'FACT'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  {item.verdict === 'FALSE' ? (
                    <XCircle className="w-3 h-3" />
                  ) : item.verdict === 'FACT' ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  <span>{t.fcVerdictPrefix} {item.verdict}</span>
                </span>
              </div>

              {/* Rumor Quote */}
              <div className="bg-red-50/70 border-l-4 border-red-500 p-3 rounded-r-xl">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-800 block mb-0.5">
                  {t.fcRumorLabel}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-red-950">
                  "{selectedLanguage === 'hi' ? item.rumorHi : item.rumor}"
                </p>
                <p className="text-[11px] text-red-800 mt-1 font-sans">
                  "{selectedLanguage === 'hi' ? item.rumor : item.rumorHi}"
                </p>
              </div>

              {/* Verified Fact & Legal Citation */}
              <div className="bg-emerald-50/70 border-l-4 border-emerald-600 p-3 rounded-r-xl space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                  {t.fcFactLabel}
                </span>
                <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                  {selectedLanguage === 'hi' ? item.factHi : item.fact}
                </p>
                <p className="text-[11px] text-emerald-800 leading-relaxed font-sans">
                  {selectedLanguage === 'hi' ? item.fact : item.factHi}
                </p>
              </div>

              {/* Legal Basis & Source Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    <strong>{t.fcLegalRefLabel}</strong> {item.legalBasis}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onAskCensusMitra(`Explain in detail the legal protection for: "${item.rumor}"`)}
                  className="text-slate-700 hover:text-slate-900 font-semibold flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  <span>{t.fcAskBtn}</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
