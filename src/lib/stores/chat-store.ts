import { create } from 'zustand';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatConfig {
  apiUrl: string;
  apiKey: string;
  model: string;
}

interface ChatState {
  messages: ChatMessage[];
  config: ChatConfig;
  isStreaming: boolean;

  addMessage: (msg: ChatMessage) => void;
  appendToLast: (delta: string) => void;
  clearMessages: () => void;
  setStreaming: (v: boolean) => void;
  updateConfig: (patch: Partial<ChatConfig>) => void;
  hydrateConfig: () => void;
}

const CONFIG_KEY = 'vesper_chat_config';

const defaultConfig: ChatConfig = {
  apiUrl: '/api/chat',
  apiKey: '',
  model: 'glm-4-flash',
};

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  config: { ...defaultConfig },
  isStreaming: false,

  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),

  appendToLast: (delta) =>
    set((s) => {
      const msgs = [...s.messages];
      const last = msgs[msgs.length - 1];
      if (last?.role === 'assistant') {
        msgs[msgs.length - 1] = { ...last, content: last.content + delta };
      }
      return { messages: msgs };
    }),

  clearMessages: () => set({ messages: [] }),

  setStreaming: (v) => set({ isStreaming: v }),

  updateConfig: (patch) => {
    const merged = { ...get().config, ...patch };
    localStorage.setItem(CONFIG_KEY, JSON.stringify(merged));
    set({ config: merged });
  },

  hydrateConfig: () => {
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ChatConfig>;
        set({ config: { ...defaultConfig, ...parsed } });
      }
    } catch {
      localStorage.removeItem(CONFIG_KEY);
    }
  },
}));
