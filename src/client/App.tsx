import { useCallback, useEffect, useState } from 'react';
import type { Message } from '../shared/types.ts';
import { createMessage, fetchHealth, fetchMessages } from './api.ts';

export function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState<'online' | 'offline' | 'checking'>('checking');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [health, list] = await Promise.all([fetchHealth(), fetchMessages()]);
      setStatus(health.status === 'ok' ? 'online' : 'offline');
      setMessages(list);
      setError(null);
    } catch (err) {
      setStatus('offline');
      setError(err instanceof Error ? err.message : 'Failed to reach API');
    }
  }, []);

  useEffect(() => {
    // Load initial data from the API on mount. Fetches are asynchronous, so
    // state updates happen in a later tick rather than synchronously here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitting(true);
      try {
        const created = await createMessage({ author, text });
        setMessages((prev) => [...prev, created]);
        setText('');
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to post message');
      } finally {
        setSubmitting(false);
      }
    },
    [author, text],
  );

  return (
    <main className="app">
      <header className="app__header">
        <h1>
          Tester <span className="app__spark">✦</span>
        </h1>
        <p className="app__subtitle">A tiny full-stack playground — React + Express.</p>
        <span className={`badge badge--${status}`}>
          <span className="badge__dot" /> API {status}
        </span>
      </header>

      <section className="panel">
        <h2>Leave a message</h2>
        <form className="form" onSubmit={onSubmit}>
          <input
            className="form__input"
            placeholder="Your name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={60}
            required
          />
          <textarea
            className="form__textarea"
            placeholder="Say something…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            required
          />
          <button className="form__button" type="submit" disabled={submitting}>
            {submitting ? 'Posting…' : 'Post message'}
          </button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="panel">
        <h2>
          Messages <span className="count">{messages.length}</span>
        </h2>
        {messages.length === 0 ? (
          <p className="empty">No messages yet. Be the first!</p>
        ) : (
          <ul className="messages">
            {messages.map((message) => (
              <li key={message.id} className="message">
                <div className="message__meta">
                  <strong>{message.author}</strong>
                  <time dateTime={message.createdAt}>
                    {new Date(message.createdAt).toLocaleString()}
                  </time>
                </div>
                <p className="message__text">{message.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
