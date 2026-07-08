import { AppShell } from '@/components/app-shell';
import { ChatAssistant } from '@/components/chat-assistant';

export default function ChatPage() {
  return (
    <AppShell active="chat">
      <section className="hero-row">
        <div>
          <p className="eyebrow">Financial AI chat assistant</p>
          <h1>Assistant workspace for KYC, policy, and customer support.</h1>
        </div>
      </section>

      <ChatAssistant />
    </AppShell>
  );
}
