import express from 'express';
import cors from 'cors';
import projectsRouter from './routes/projects.js';
import spotifyRouter from './routes/spotify.js';
import { errorHandler, notFound } from './middleware/errors.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});
app.use('/api/projects', projectsRouter);
app.use('/api/spotify', spotifyRouter);
app.use('/api', notFound);

app.use(errorHandler);

export default app;
