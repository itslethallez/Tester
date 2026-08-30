import { describe, expect, it } from 'vitest';
import { MessageStore, ValidationError } from '../src/server/store.ts';

describe('MessageStore', () => {
  it('adds and lists messages', () => {
    const store = new MessageStore();
    const created = store.add({ author: 'Ada', text: 'Hello world' });

    expect(created.id).toBeTruthy();
    expect(created.author).toBe('Ada');
    expect(store.list()).toHaveLength(1);
    expect(store.list()[0]).toEqual(created);
  });

  it('trims whitespace', () => {
    const store = new MessageStore();
    const created = store.add({ author: '  Grace  ', text: '  hi  ' });
    expect(created.author).toBe('Grace');
    expect(created.text).toBe('hi');
  });

  it('rejects empty author or text', () => {
    const store = new MessageStore();
    expect(() => store.add({ author: '', text: 'x' })).toThrow(ValidationError);
    expect(() => store.add({ author: 'x', text: '   ' })).toThrow(ValidationError);
  });

  it('rejects overly long input', () => {
    const store = new MessageStore();
    expect(() => store.add({ author: 'a'.repeat(61), text: 'ok' })).toThrow(ValidationError);
    expect(() => store.add({ author: 'ok', text: 'a'.repeat(501) })).toThrow(ValidationError);
  });
});
