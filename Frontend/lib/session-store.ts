type StoredMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export const chatSessionId = '019f360b-2201-7d51-86e7-924bcb5c2028';

const seedMessage: StoredMessage = {
  id: 'seed',
  role: 'assistant',
  content:
    'Welcome back. I will remember this conversation locally for the current session id.',
  timestamp: new Date().toISOString(),
};

export function loadChatMessages(sessionId: string) {
  if (typeof window === 'undefined') return [seedMessage];

  try {
    const raw = window.localStorage.getItem(`ai-kyc-assistant:${sessionId}`);
    if (!raw) return [seedMessage];
    const parsed = JSON.parse(raw) as StoredMessage[];
    return parsed.length > 0 ? parsed : [seedMessage];
  } catch {
    return [seedMessage];
  }
}

export function saveChatMessages(sessionId: string, messages: StoredMessage[]) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(`ai-kyc-assistant:${sessionId}`, JSON.stringify(messages));
  } catch {
    // ignore storage failures
  }
}
