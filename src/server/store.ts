import { randomUUID } from 'node:crypto';
import type { CreateMessageRequest, Message } from '../shared/types.ts';

const MAX_TEXT_LENGTH = 500;
const MAX_AUTHOR_LENGTH = 60;

export class ValidationError extends Error {}

/**
 * In-memory message store. Kept intentionally simple: the goal is a
 * demonstrable end-to-end flow, not durable persistence.
 */
export class MessageStore {
  private messages: Message[] = [];

  list(): Message[] {
    return [...this.messages];
  }

  add(input: CreateMessageRequest): Message {
    const author = input.author?.trim();
    const text = input.text?.trim();

    if (!author) {
      throw new ValidationError('author is required');
    }
    if (!text) {
      throw new ValidationError('text is required');
    }
    if (author.length > MAX_AUTHOR_LENGTH) {
      throw new ValidationError(`author must be <= ${MAX_AUTHOR_LENGTH} characters`);
    }
    if (text.length > MAX_TEXT_LENGTH) {
      throw new ValidationError(`text must be <= ${MAX_TEXT_LENGTH} characters`);
    }

    const message: Message = {
      id: randomUUID(),
      author,
      text,
      createdAt: new Date().toISOString(),
    };
    this.messages.push(message);
    return message;
  }

  clear(): void {
    this.messages = [];
  }
}
