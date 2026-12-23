import { Request, Response } from 'express';
import { processCensusChat, transcribeAudio, generateSpeechAudio } from './geminiService.js';
import { ALL_STATES_SCHEDULES, MYTH_BUSTER_DATABASE, DEMOGRAPHIC_STATS_2027 } from '../data/censusData.js';
import { sanitizeInput } from '../utils/securityAndValidation.js';

export async function handleChatApi(req: Request, res: Response) {
  try {
    const { message, history, language } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message string is required' });
      return;
    }

    const cleanMessage = sanitizeInput(message).slice(0, 2000);
    const cleanLanguage = typeof language === 'string' ? sanitizeInput(language).slice(0, 10) : 'en';
    const cleanHistory = Array.isArray(history) 
      ? history.slice(-10).map((h: any) => ({
          role: h.role === 'assistant' || h.role === 'model' ? 'assistant' : 'user',
          text: sanitizeInput(String(h.text || '')).slice(0, 2000)
        }))
      : [];

    const response = await processCensusChat(cleanMessage, cleanHistory, cleanLanguage);
    res.json(response);
  } catch (error: any) {
    console.error('Chat API Error:', error);
    const statusCode = typeof error?.statusCode === 'number' ? error.statusCode : 500;
    res.status(statusCode).json({
      error: error?.message || 'Failed to process your request. Please try again.',
    });
  }
}

export function handleSchedulesApi(req: Request, res: Response) {
  try {
    const { state, region, type } = req.query;
    let results = ALL_STATES_SCHEDULES;

    if (state && typeof state === 'string') {
      const q = sanitizeInput(state).toLowerCase();
      results = results.filter(s => 
        s.stateName.toLowerCase().includes(q) || 
        s.stateNameHi.toLowerCase().includes(q) ||
        s.id.toLowerCase() === q
      );
    }
    if (region && typeof region === 'string') {
      const r = sanitizeInput(region).toLowerCase();
      results = results.filter(s => s.region.toLowerCase() === r);
    }
    if (type && typeof type === 'string') {
      const t = sanitizeInput(type).toLowerCase();
      results = results.filter(s => s.type.toLowerCase() === t);
    }

    res.json({ count: results.length, schedules: results });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to retrieve schedules' });
  }
}

export function handleMythCheckApi(req: Request, res: Response) {
  try {
    const { query, category } = req.body || {};
    let matches = MYTH_BUSTER_DATABASE;

    if (category && typeof category === 'string' && category.trim().toLowerCase() !== 'all') {
      const cat = sanitizeInput(category).toLowerCase();
      matches = matches.filter((m) => m.category.toLowerCase() === cat);
    }

    const q = query && typeof query === 'string' ? sanitizeInput(query).toLowerCase() : '';
    if (q) {
      matches = matches.filter(
        (m) =>
          m.rumor.toLowerCase().includes(q) ||
          m.rumorHi.toLowerCase().includes(q) ||
          m.fact.toLowerCase().includes(q) ||
          m.factHi.toLowerCase().includes(q) ||
          m.legalBasis.toLowerCase().includes(q) ||
          m.source.toLowerCase().includes(q) ||
          m.verdict.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
      );
    }

    res.json({
      query: q,
      count: matches.length,
      myths: matches,
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to process myth check' });
  }
}

export function handleStatsApi(req: Request, res: Response) {
  try {
    res.json(DEMOGRAPHIC_STATS_2027);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to retrieve demographic stats' });
  }
}

export async function handleTranscribeApi(req: Request, res: Response) {
  try {
    const { audioData, mimeType, language } = req.body;
    if (!audioData || typeof audioData !== 'string') {
      res.status(400).json({ error: 'Base64 audioData is required for transcription' });
      return;
    }

    // Cap raw base64 payload (~15MB audio max)
    if (audioData.length > 20 * 1024 * 1024) {
      res.status(413).json({ error: 'Audio recording is too large. Please keep voice messages under 60 seconds.' });
      return;
    }

    const cleanLanguage = typeof language === 'string' ? sanitizeInput(language).slice(0, 10) : undefined;
    const cleanMime = typeof mimeType === 'string' ? mimeType.slice(0, 80) : 'audio/webm';
    const result = await transcribeAudio(audioData, cleanMime, cleanLanguage);
    res.json(result);
  } catch (error: any) {
    console.error('Transcription API Error:', error);
    const statusCode = typeof error?.statusCode === 'number' ? error.statusCode : 500;
    res.status(statusCode).json({ error: error?.message || 'Failed to transcribe audio' });
  }
}

export async function handleTtsApi(req: Request, res: Response) {
  try {
    const { text, voiceName } = req.body;
    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: 'Text is required for TTS' });
      return;
    }

    const result = await generateSpeechAudio(text, voiceName || 'Kore');
    if (result && result.audioBase64) {
      res.json(result);
    } else {
      res.status(503).json({ error: 'TTS service not available' });
    }
  } catch (error: any) {
    console.error('TTS API Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate speech' });
  }
}

