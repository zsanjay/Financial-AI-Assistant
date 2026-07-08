"use client";

import type { FormEvent } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { getActiveSession } from '@/lib/auth-store';
import { loadChatMessages, saveChatMessages } from '@/lib/session-store';
import { chatWithAssistant } from '@/lib/api';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function buildAssistantReply(prompt: string) {
  const lower = prompt.toLowerCase();
  if (lower.includes('kyc')) {
    return 'KYC status looks review-ready. Check identity match, sanctions screening, and address proof before approval.';
  }
  if (lower.includes('risk')) {
    return 'Risk profile is moderate. I would flag source-of-funds questions and monitor for high-value transfer patterns.';
  }
  if (lower.includes('upload')) {
    return 'You can upload identity, address, and source-of-funds documents from the upload page. I will reference them in review.';
  }
  return 'I can help with onboarding checks, document review, risk summaries, and next-step recommendations.';
}

export function ChatAssistant() {
  const [sessionId, setSessionId] = useState('');
  const [caseId, setCaseId] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const activeSession = getActiveSession();
    console.log('Active session:', activeSession);
    const resolvedCaseId =
      activeSession?.caseId ?? '00000000-0000-0000-0000-000000000001';
    
    setExistingSession(activeSession?.sessionId ?? '');
    setCaseId(resolvedCaseId);
  }, []);

  function setExistingSession(sessionId: string) {
    if (!sessionId) return;
    setSessionId(sessionId);
    setMessages(loadChatMessages(sessionId));
  }

  useEffect(() => {
    if (!sessionId) return;
    saveChatMessages(sessionId, messages);
  }, [messages, sessionId]);

  const lastUpdated = useMemo(() => {
    const last = messages[messages.length - 1];
    return last ? new Date(last.timestamp).toLocaleString() : 'No messages yet';
  }, [messages]);

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };


   chatWithAssistant(sessionId, trimmed).then((response) => {
      const assistantMessage: ChatMessage = {
        id: response.id,
        role: 'assistant',
        content: response.content,
        timestamp: response.createdAt,
      };

      setMessages((current) => [...current, userMessage, assistantMessage]);
      setInput('');
    }).catch((error) => {
      console.error('Error communicating with assistant:', error);
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: 'Sorry, there was an error processing your request. Please try again later.',
        timestamp: new Date().toISOString(),
      };
      setMessages((current) => [...current, userMessage, assistantMessage]);
      setInput('');
    });
  }

  return (
    <Card className="glass-card chat-card">
      <CardHeader className="chat-head">
        <div>ß
          <CardTitle>Session memory</CardTitle>
          <p className="chat-meta">Case {caseId || 'not created yet'}</p>
          <p className="chat-meta">Session {sessionId || 'creating...'}</p>
        </div>
        <p className="chat-meta">Updated {lastUpdated}</p>
      </CardHeader>
      <CardContent className="chat-layout">
        <div className="chat-stream" aria-label="Conversation">
          {messages.map((message) => (
            <article key={message.id} className={cn('chat-bubble', message.role)}>
              <div className="bubble-meta">
                {message.role === 'user' ? <User className="icon" /> : <Bot className="icon" />}
                <span>{message.role === 'user' ? 'You' : 'Assistant'}</span>
                <time dateTime={message.timestamp}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </time>
              </div>
              <p>{message.content}</p>
            </article>
          ))}
        </div>

        <form className="composer" onSubmit={sendMessage}>
          <label className="sr-only" htmlFor="chat-input">
            Type a message
          </label>
          <Input
            id="chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about KYC, fraud checks, source of funds..."
          />
          <Button type="submit">
            <Send className="icon" />
            Send
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
