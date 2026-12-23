import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Send, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  Bot, 
  User, 
  Copy, 
  Check, 
  Layers, 
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  Mic,
  Square,
  Loader2,
  X
} from 'lucide-react';
import { ChatMessage, LanguageCode } from '../types/census';
import { RenderChartBlock } from './RenderChartBlock';
import { sanitizeInput } from '../utils/securityAndValidation';
import { getTranslations } from '../i18n/translations';

interface ChatAssistantProps {
  selectedLanguage: LanguageCode;
  onNavigateTab: (tab: 'self-enum' | 'schedules' | 'fact-check' | 'analytics') => void;
  pendingPrompt?: string | null;
  onPendingPromptConsumed?: () => void;
}

function buildWelcomeMessage(lang: LanguageCode): ChatMessage {
  const t = getTranslations(lang);
  return {
    id: 'welcome-1',
    sender: 'assistant',
    text: t.welcomeText,
    language: lang,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedPrompts: t.welcomePrompts,
    topic: 'general',
  };
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, i) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return <strong key={i} className="font-semibold">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={i} className="px-1 py-0.5 rounded bg-slate-100 text-slate-900 font-mono text-[11px] sm:text-xs">
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{token}</React.Fragment>;
  });
}

function renderMarkdownBlocks(text: string, isUser: boolean): React.ReactNode {
  const codeBlockParts = text.split(/(```[\s\S]*?```)/g);
  return codeBlockParts.map((part, idx) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_-]+\n/, '');
      return (
        <pre
          key={idx}
          className={`my-2 p-3 rounded-xl overflow-x-auto text-[11px] font-mono ${
            isUser ? 'bg-slate-800 text-slate-100' : 'bg-slate-900 text-slate-100'
          }`}
        >
          <code>{inner}</code>
        </pre>
      );
    }

    const lines = part.split('\n');
    const blocks: React.ReactNode[] = [];
    let listItems: { type: 'ul' | 'ol'; items: string[] } | null = null;

    const flushList = (keyPrefix: string) => {
      if (!listItems) return;
      if (listItems.type === 'ul') {
        blocks.push(
          <ul key={`${keyPrefix}-ul-${blocks.length}`} className="list-disc list-inside space-y-1 my-1.5">
            {listItems.items.map((item, liIdx) => (
              <li key={liIdx}>{renderInlineMarkdown(item)}</li>
            ))}
          </ul>
        );
      } else {
        blocks.push(
          <ol key={`${keyPrefix}-ol-${blocks.length}`} className="list-decimal list-inside space-y-1 my-1.5">
            {listItems.items.map((item, liIdx) => (
              <li key={liIdx}>{renderInlineMarkdown(item)}</li>
            ))}
          </ol>
        );
      }
      listItems = null;
    };

    lines.forEach((rawLine, lineIdx) => {
      const trimmed = rawLine.trim();
      if (!trimmed) {
        flushList(`${idx}-${lineIdx}`);
        return;
      }
      const ulMatch = trimmed.match(/^[-*•]\s+(.+)/);
      const olMatch = trimmed.match(/^\d+\.\s+(.+)/);
      if (ulMatch) {
        if (!listItems || listItems.type !== 'ul') {
          flushList(`${idx}-${lineIdx}`);
          listItems = { type: 'ul', items: [] };
        }
        listItems.items.push(ulMatch[1]);
      } else if (olMatch) {
        if (!listItems || listItems.type !== 'ol') {
          flushList(`${idx}-${lineIdx}`);
          listItems = { type: 'ol', items: [] };
        }
        listItems.items.push(olMatch[1]);
      } else {
        flushList(`${idx}-${lineIdx}`);
        const headingMatch = trimmed.match(/^#{1,3}\s+(.+)/);
        if (headingMatch) {
          blocks.push(
            <h4 key={`${idx}-h-${lineIdx}`} className="font-bold text-sm mt-2 mb-1">
              {renderInlineMarkdown(headingMatch[1])}
            </h4>
          );
        } else {
          blocks.push(
            <p key={`${idx}-p-${lineIdx}`} className="mb-1.5 last:mb-0">
              {renderInlineMarkdown(trimmed)}
            </p>
          );
        }
      }
    });
    flushList(`${idx}-end`);
    return <React.Fragment key={idx}>{blocks}</React.Fragment>;
  });
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  selectedLanguage,
  onNavigateTab,
  pendingPrompt,
  onPendingPromptConsumed,
}) => {
  const t = getTranslations(selectedLanguage);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage(selectedLanguage)]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const discardRecordingRef = useRef<boolean>(false);
  const noVoiceDetectedRef = useRef<boolean>(false);

  const stopStreamTracks = useCallback(() => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (silenceTimerRef.current !== null) {
      window.clearInterval(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setMicLevel(0);
  }, []);

  const cancelVoiceRecording = useCallback(() => {
    discardRecordingRef.current = true;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      stopStreamTracks();
      setIsRecording(false);
      setRecordingSeconds(0);
    }
  }, [stopStreamTracks]);

  const stopVoiceRecording = useCallback(() => {
    discardRecordingRef.current = false;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const transcribeRecordedBlob = useCallback(async (blob: Blob, mimeType: string) => {
    if (!blob || blob.size < 400) {
      setVoiceError(t.voiceErrorEmpty);
      return;
    }

    setIsTranscribing(true);
    setVoiceError(null);

    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = typeof reader.result === 'string' ? reader.result : '';
          const markerIdx = result.indexOf(';base64,');
          const raw = result.startsWith('data:') && markerIdx !== -1
            ? result.slice(markerIdx + ';base64,'.length)
            : result;
          resolve(raw.replace(/\s+/g, ''));
        };
        reader.onerror = () => reject(new Error(t.voiceErrorGeneric));
        reader.readAsDataURL(blob);
      });

      const baseMimeType = (mimeType || blob.type || 'audio/webm').split(';')[0].trim().toLowerCase();

      const res = await fetch('/api/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioData: base64Data,
          mimeType: baseMimeType || 'audio/webm',
          language: selectedLanguage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || t.voiceErrorGeneric);
      }

      const transcript = (data?.transcript || '').trim();
      if (!transcript) {
        setVoiceError(t.voiceErrorEmpty);
        return;
      }

      setInputValue((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript));
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } catch (err: any) {
      setVoiceError(err?.message || t.voiceErrorGeneric);
    } finally {
      setIsTranscribing(false);
    }
  }, [selectedLanguage, t.voiceErrorEmpty, t.voiceErrorGeneric]);

  const startVoiceRecording = useCallback(async () => {
    if (isRecording || isTranscribing || isLoading) return;
    setVoiceError(null);

    if (
      typeof window === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setVoiceError(t.voiceErrorUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      discardRecordingRef.current = false;

      const candidateTypes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus',
      ];
      const preferredType = candidateTypes.find((type) =>
        typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(type)
      );

      const recorder = preferredType
        ? new MediaRecorder(stream, { mimeType: preferredType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const recordedMime = recorder.mimeType || preferredType || 'audio/webm';
        const chunks = audioChunksRef.current;
        audioChunksRef.current = [];
        mediaRecorderRef.current = null;
        stopStreamTracks();
        setIsRecording(false);
        setRecordingSeconds(0);

        if (discardRecordingRef.current) {
          const wasNoVoice = noVoiceDetectedRef.current;
          discardRecordingRef.current = false;
          noVoiceDetectedRef.current = false;
          if (wasNoVoice) {
            setVoiceError(t.voiceErrorEmpty);
          }
          return;
        }

        const audioBlob = new Blob(chunks, { type: recordedMime });
        transcribeRecordedBlob(audioBlob, recordedMime);
      };

      recorder.onerror = () => {
        stopStreamTracks();
        setIsRecording(false);
        setRecordingSeconds(0);
        setVoiceError(t.voiceErrorGeneric);
      };

      noVoiceDetectedRef.current = false;
      recorder.start(250);
      setIsRecording(true);
      setRecordingSeconds(0);

      // Voice activity & silence detection to auto-stop when no voice is heard
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          const audioCtx = new AudioCtx();
          audioContextRef.current = audioCtx;
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 1024;
          source.connect(analyser);

          const samples = new Uint8Array(analyser.fftSize);
          const startedAt = Date.now();
          let lastVoiceAt = startedAt;
          let hasSpoken = false;
          const SPEECH_THRESHOLD = 0.025;
          const SILENCE_AFTER_SPEECH_MS = 2200;
          const INITIAL_NO_VOICE_MS = 6000;

          silenceTimerRef.current = window.setInterval(() => {
            if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'recording') {
              return;
            }
            analyser.getByteTimeDomainData(samples);
            let sumSquares = 0;
            for (let i = 0; i < samples.length; i++) {
              const normalized = (samples[i] - 128) / 128;
              sumSquares += normalized * normalized;
            }
            const rms = Math.sqrt(sumSquares / samples.length);
            const scaledLevel = Math.min(1, rms * 10);
            setMicLevel(scaledLevel);

            const now = Date.now();
            if (rms >= SPEECH_THRESHOLD) {
              hasSpoken = true;
              lastVoiceAt = now;
            } else if (hasSpoken && now - lastVoiceAt >= SILENCE_AFTER_SPEECH_MS) {
              // User finished speaking and paused — auto-stop and transcribe
              stopVoiceRecording();
            } else if (!hasSpoken && now - startedAt >= INITIAL_NO_VOICE_MS) {
              // No voice detected at all — stop cleanly without sending silent audio
              noVoiceDetectedRef.current = true;
              discardRecordingRef.current = true;
              mediaRecorderRef.current.stop();
            }
          }, 100);
        } catch {
          // AudioContext blocked or unavailable; fall back to manual Stop / 60s cap
        }
      }

      recordTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 59) {
            stopVoiceRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err: any) {
      stopStreamTracks();
      setIsRecording(false);
      setRecordingSeconds(0);
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setVoiceError(t.voiceErrorDenied);
      } else {
        setVoiceError(err?.message || t.voiceErrorGeneric);
      }
    }
  }, [
    isLoading,
    isRecording,
    isTranscribing,
    stopStreamTracks,
    stopVoiceRecording,
    t.voiceErrorDenied,
    t.voiceErrorGeneric,
    t.voiceErrorUnsupported,
    transcribeRecordedBlob,
  ]);

  // Clean up mic stream if component unmounts while recording
  useEffect(() => {
    return () => {
      discardRecordingRef.current = true;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      stopStreamTracks();
    };
  }, [stopStreamTracks]);

  // Keep the welcome message synced to the chosen language when starting a session
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-1') {
        return [buildWelcomeMessage(selectedLanguage)];
      }
      return prev;
    });
  }, [selectedLanguage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Auto-grow textarea when voice transcript populates inputValue
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [inputValue]);

  const handleSendMessage = useCallback(async (textToSend?: string) => {
    const rawQuery = textToSend !== undefined ? textToSend : inputValue;
    const query = sanitizeInput(rawQuery);
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      language: selectedLanguage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const currentHistory = messagesRef.current
      .filter((m) => m.id !== 'welcome-1' && !m.isError)
      .slice(-8)
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: currentHistory,
          language: selectedLanguage,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || `Server returned ${res.status}`);
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.replyText || 'I could not generate a response. Please try again.',
        chartData: data.chartData,
        actionSteps: data.actionSteps,
        suggestedPrompts: data.suggestedPrompts,
        topic: data.topic || 'general',
        language: selectedLanguage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat request failed:', err);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: 'assistant',
        text: err?.message || 'Unable to reach the AI service right now. Please try again.',
        isError: true,
        retryQuery: query,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, selectedLanguage]);

  // Handle cross-tab "Ask CensusMitra" requests reliably through React props
  useEffect(() => {
    if (pendingPrompt && pendingPrompt.trim() && !isLoading) {
      const prompt = pendingPrompt;
      onPendingPromptConsumed?.();
      handleSendMessage(prompt);
    }
  }, [pendingPrompt, isLoading, handleSendMessage, onPendingPromptConsumed]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore
      }
      document.body.removeChild(temp);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const resetChat = () => {
    if (isRecording) {
      cancelVoiceRecording();
    }
    setVoiceError(null);
    setMessages([buildWelcomeMessage(selectedLanguage)]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const formattedTimer = `${String(Math.floor(recordingSeconds / 60)).padStart(2, '0')}:${String(
    recordingSeconds % 60
  ).padStart(2, '0')}`;

  return (
    <div className="flex flex-col h-[calc(100vh-145px)] max-w-6xl mx-auto px-2 sm:px-4 py-3">
      {/* Top Helper Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-700">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span>{t.chatTitle}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </h2>
            <p className="text-[11px] text-slate-500">{t.chatSubtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="reset-chat-btn"
            onClick={resetChat}
            className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-2.5 py-1.5 rounded-md transition-colors cursor-pointer"
            title={t.newSession}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.newSession}</span>
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 py-2" id="chat-messages-container">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs mt-1 text-xs font-bold font-serif ${
                  msg.isError
                    ? 'bg-red-100 text-red-700 border border-red-200'
                    : 'bg-gradient-to-tr from-amber-600 to-orange-500 text-white'
                }`}>
                  {msg.isError ? <AlertCircle className="w-4 h-4" /> : 'CM'}
                </div>
              )}

              <div
                className={`max-w-3xl rounded-2xl p-4 transition-all ${
                  isUser
                    ? 'bg-slate-900 text-white rounded-br-xs shadow-xs'
                    : msg.isError
                    ? 'bg-red-50 border border-red-200 text-red-900 rounded-bl-xs shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-900 rounded-bl-xs shadow-xs'
                }`}
              >
                {/* Message Header */}
                <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-slate-100/20 text-[11px] text-slate-400">
                  <span className={`font-semibold flex items-center gap-1 ${isUser ? 'text-slate-300' : msg.isError ? 'text-red-700' : 'text-slate-600'}`}>
                    {isUser ? (
                      <User className="w-3 h-3 text-slate-300" />
                    ) : msg.isError ? (
                      <AlertCircle className="w-3 h-3 text-red-600" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-amber-500" />
                    )}
                    {isUser ? t.youLabel : t.navChat}
                  </span>
                  <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                </div>

                {/* Message Text with clean Markdown rendering */}
                <div className={`text-xs sm:text-sm leading-relaxed ${isUser ? 'text-slate-100' : msg.isError ? 'text-red-800' : 'text-slate-800'}`}>
                  {renderMarkdownBlocks(msg.text, isUser)}
                </div>

                {/* Retry Button for Errors */}
                {msg.isError && msg.retryQuery && (
                  <div className="mt-3 pt-2 border-t border-red-200/70">
                    <button
                      type="button"
                      onClick={() => handleSendMessage(msg.retryQuery)}
                      disabled={isLoading}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{t.retryLabel}</span>
                    </button>
                  </div>
                )}

                {/* Embedded Structured Chart Visualization */}
                {msg.chartData && (
                  <div className="mt-3">
                    <RenderChartBlock data={msg.chartData} />
                  </div>
                )}

                {/* Suggested Follow-up Prompts */}
                {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && !msg.isError && (
                  <div className="mt-3 pt-2 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 block mb-1.5">
                      {t.followUpsLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedPrompts.map((prompt, prIdx) => (
                        <button
                          type="button"
                          key={prIdx}
                          disabled={isLoading}
                          onClick={() => handleSendMessage(prompt)}
                          className="text-[11px] text-slate-700 bg-slate-100 hover:bg-amber-50 hover:text-amber-900 hover:border-amber-200 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-200 px-2.5 py-1 rounded-full transition-all cursor-pointer text-left flex items-center gap-1"
                        >
                          <span>{prompt}</span>
                          <ArrowRight className="w-2.5 h-2.5 opacity-60 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Bar: Copy & Response badge */}
                {!isUser && !msg.isError && (
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-slate-400 text-xs">
                    <button
                      type="button"
                      onClick={() => copyMessage(msg.id, msg.text)}
                      className="flex items-center gap-1 hover:bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer"
                      title={t.copyLabel}
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">{t.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyLabel}</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                      {msg.topic === 'census' ? (
                        <>
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>{t.badgeCensus}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          <span>{t.badgeGeneral}</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs text-xs font-bold font-serif">
              CM
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs flex items-center gap-3">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs text-slate-500 font-medium">{t.thinkingText}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Navigation Bar */}
      <div className="py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Layers className="w-3 h-3 text-slate-400" /> {t.quickHubLabel}
        </span>
        <button
          type="button"
          onClick={() => onNavigateTab('self-enum')}
          className="text-xs bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>{t.quickSelfEnum}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab('schedules')}
          className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>{t.quickSchedules}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab('fact-check')}
          className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>{t.quickFactCheck}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab('analytics')}
          className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>{t.quickAnalytics}</span>
        </button>
      </div>

      {/* Voice Error Notice */}
      {voiceError && (
        <div
          role="alert"
          className="mb-2 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span className="leading-snug">{voiceError}</span>
          </div>
          <button
            type="button"
            onClick={() => setVoiceError(null)}
            className="p-1 rounded-md text-red-500 hover:text-red-800 hover:bg-red-100 transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss voice error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Input Composer Box */}
      <div className={`bg-white border rounded-2xl p-2 shadow-sm transition-all ${
        isRecording
          ? 'border-red-400 ring-2 ring-red-100'
          : 'border-slate-300 focus-within:border-slate-800 focus-within:ring-1 focus-within:ring-slate-800'
      }`}>
        {/* Active Recording / Transcribing Status Bar */}
        {(isRecording || isTranscribing) && (
          <div className={`flex items-center justify-between gap-2 px-2.5 py-1.5 mb-1.5 rounded-xl text-xs font-medium ${
            isRecording ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
          }`}>
            <div className="flex items-center gap-2 min-w-0">
              {isRecording ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shrink-0" />
                  <div className="flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                    {[0.45, 0.85, 1, 0.65].map((mult, idx) => (
                      <span
                        key={idx}
                        className="w-1 rounded-full bg-red-600 transition-all duration-75"
                        style={{ height: `${Math.max(25, Math.round(micLevel * 100 * mult))}%` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono font-bold tabular-nums">{formattedTimer}</span>
                  <span className="truncate">{t.voiceListening}</span>
                </>
              ) : (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700 shrink-0" />
                  <span className="truncate">{t.voiceTranscribing}</span>
                </>
              )}
            </div>

            {isRecording && (
              <button
                type="button"
                onClick={cancelVoiceRecording}
                className="text-[11px] font-semibold text-red-700 hover:text-red-900 hover:bg-red-100 px-2 py-0.5 rounded-md transition-colors cursor-pointer shrink-0"
              >
                {t.voiceCancel}
              </button>
            )}
          </div>
        )}

        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            id="chat-user-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.chatPlaceholder}
            rows={1}
            className="flex-1 max-h-32 resize-none bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-1.5 px-2"
          />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              id="voice-input-btn"
              onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
              disabled={isLoading || isTranscribing}
              aria-label={isRecording ? t.voiceStop : t.voiceStart}
              aria-pressed={isRecording}
              title={isRecording ? t.voiceStop : t.voiceStart}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs border ${
                isRecording
                  ? 'bg-red-600 hover:bg-red-700 text-white border-red-700 animate-pulse'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              {isTranscribing ? (
                <Loader2 className="w-4 h-4 animate-spin text-amber-700" />
              ) : isRecording ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              id="send-message-btn"
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading || isRecording || isTranscribing}
              className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white p-2 sm:px-4 sm:py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.askAiBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

