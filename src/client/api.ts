import type { CreateMessageRequest, HealthResponse, Message } from '../shared/types.ts';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Request failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchHealth(): Promise<HealthResponse> {
  return handle<HealthResponse>(await fetch('/api/health'));
}

export async function fetchMessages(): Promise<Message[]> {
  return handle<Message[]>(await fetch('/api/messages'));
}

export async function createMessage(input: CreateMessageRequest): Promise<Message> {
  const res = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return handle<Message>(res);
}
