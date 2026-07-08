"use client";

import Link from 'next/link';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  createSessionFromAccessToken,
  getRegisteredUser,
  loginWithPasskey,
  persistActiveSession,
} from '@/lib/auth-store';
import { login } from '@/lib/api';

function randomChallenge() {
  const challenge = new Uint8Array(32);
  globalThis.crypto.getRandomValues(challenge);
  return challenge;
}

export default function LoginPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [passkeyMessage, setPasskeyMessage] = useState('');
  const [isPasskeyLoading, setIsPasskeyLoading] = useState(false);
  const nextPath = searchParams.get('next') ?? '/dashboard';

  useEffect(() => {
    const registered = getRegisteredUser();
    if (registered?.email) {
      setEmail(registered.email);
    }
  }, []);

  async function handleLogin(event: FormEvent) {
    event.preventDefault();

    try {
      const auth = await login({ email, password });
      if (!auth) {
        setMessage('Invalid email format. Please check your credentials.');
        return;
      }

      const session = await createSessionFromAccessToken(auth.accessToken);

      if (!session) {
        setMessage('Login succeeded, but the access token did not contain case/session claims.');
        return;
      }

      persistActiveSession(session);
      //setMessage(`Session created: ${session.sessionId}`);
      router.push(nextPath);
    } catch {
      setMessage('No matching registered user was found. Please sign up first.');
      return;
    }
  }

  async function handlePasskeyLogin() {
    setMessage('');
    setPasskeyMessage('');

    if (!email.trim()) {
      setPasskeyMessage('Enter the email first so we can match the registered user.');
      return;
    }

    if (!window.isSecureContext || !('credentials' in navigator) || !window.PublicKeyCredential) {
      setPasskeyMessage('Passkeys require a secure browser context with WebAuthn support.');
      return;
    }

    setIsPasskeyLoading(true);

    try {
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge: randomChallenge(),
          rpId: window.location.hostname,
          timeout: 60000,
          userVerification: 'preferred',
        },
      });

      if (!assertion) {
        setPasskeyMessage('No passkey response was returned.');
        return;
      }

      const session = loginWithPasskey(email);
      if (!session) {
        setPasskeyMessage('No registered user matched this email. Please sign up first.');
        return;
      }

      setPasskeyMessage('Passkey verified and session created.');
      router.push(nextPath);
    } catch {
      setPasskeyMessage('Passkey sign-in was cancelled or failed in the browser.');
    } finally {
      setIsPasskeyLoading(false);
    }
  }

  return (
    <main className="page-shell auth-bg">
      <section className="auth-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI KYC / Financial Assistant</p>
          <h1>Sign in to start a secure AI assistant session for your registered case.</h1>
          <p className="lede">
            After signing in, you'll securely access your existing case to chat with the AI assistant,
            upload documents, and continue the verification process.
          </p>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Sign in to access your dashboard, upload documents, and start a new AI assistant session.
            </CardDescription>
          </CardHeader>
          <CardContent className="stack">
            <form className="stack" onSubmit={handleLogin}>
              <Input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                type="email"
              />
              <Input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                placeholder="Password"
              />
              <div className="row">
                <Button type="submit">Login</Button>
                {/* <Button
                  type="button"
                  variant="secondary"
                  onClick={handlePasskeyLogin}
                  disabled={isPasskeyLoading}
                >
                  {isPasskeyLoading ? 'Checking passkey...' : 'Sign in with passkey'}
                </Button> */}
                <Button variant="secondary" asChild>
                  <Link href="/signup">Create account</Link>
                </Button>
              </div>
            </form>
            {message ? <p className="fineprint">{message}</p> : null}
            {passkeyMessage ? <p className="fineprint">{passkeyMessage}</p> : null}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
