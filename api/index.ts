import express from 'express';
import {
  handleChatApi,
  handleSchedulesApi,
  handleMythCheckApi,
  handleStatsApi,
  handleTranscribeApi,
  handleTtsApi,
} from '../src/server/apiRouter.js';

const app = express();

app.use(express.json({ limit: '25mb' }));

app.post('/api/chat', handleChatApi);
app.get('/api/schedules', handleSchedulesApi);
app.post('/api/myth-check', handleMythCheckApi);
app.get('/api/stats', handleStatsApi);
app.post('/api/transcribe', handleTranscribeApi);
app.post('/api/tts', handleTtsApi);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'CensusMitra AI Digital Census 2027 Server' });
});

export default app;
