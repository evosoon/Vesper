import { apiStream } from './client';
import type { ChatMessage } from './types';

export interface SendChatOptions {
  message: string;
  history?: ChatMessage[];
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (error: Error) => void;
  signal?: AbortSignal;
}

export async function sendChatMessage(opts: SendChatOptions) {
  const { message, history, onDelta, onDone, onError, signal } = opts;

  try {
    const res = await apiStream('api/chat', { message, history });
    const reader = res.body?.getReader();
    if (!reader) {
      onError(new Error('No response body'));
      return;
    }

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      if (signal?.aborted) {
        reader.cancel();
        break;
      }

      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (data === '[DONE]') {
          onDone();
          return;
        }
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content || json.delta || '';
          if (delta) onDelta(delta);
        } catch {
          // skip malformed chunks
        }
      }
    }

    onDone();
  } catch (error) {
    if ((error as Error).name !== 'AbortError') {
      onError(error as Error);
    }
  }
}
