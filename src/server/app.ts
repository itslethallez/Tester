import express, { type Express, type Request, type Response } from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { HealthResponse } from '../shared/types.ts';
import { MessageStore, ValidationError } from './store.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.resolve(__dirname, '../../dist/client');

export function createApp(store: MessageStore = new MessageStore()): Express {
  const app = express();
  const startedAt = Date.now();

  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response<HealthResponse>) => {
    res.json({
      status: 'ok',
      uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    });
  });

  app.get('/api/messages', (_req: Request, res: Response) => {
    res.json(store.list());
  });

  app.post('/api/messages', (req: Request, res: Response) => {
    try {
      const message = store.add({
        author: req.body?.author,
        text: req.body?.text,
      });
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof ValidationError) {
        res.status(400).json({ error: err.message });
        return;
      }
      throw err;
    }
  });

  // Serve the built client in production so the whole app runs on one port.
  if (existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST));
    app.get(/^(?!\/api).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    });
  }

  return app;
}
