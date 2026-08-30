import { createApp } from './app.ts';

const PORT = Number(process.env.SERVER_PORT ?? 3001);

const app = createApp();

app.listen(PORT, () => {
  console.log(`[tester] API server listening on http://localhost:${PORT}`);
});
