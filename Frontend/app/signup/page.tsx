"use client";

import Link from 'next/link';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { NATIONALITIES, registerUser } from '@/lib/api';

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nationality, setNationality] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [mobileCountryCode, setMobileCountryCode] = useState('+971');
  const [mobileNumber, setMobileNumber] = useState('');
  const [result, setResult] = useState('');

  const fullNameValid = /^[A-Za-z ]{1,50}$/.test(fullName.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const mobileValid = /^\d{5,15}$/.test(mobileNumber.replace(/\D/g, ''));
  const canSubmit =
    fullNameValid && emailValid && password.length > 0 && nationality && dateOfBirth && mobileValid;

  function handleSignup(event: FormEvent) {
    event.preventDefault();

    if (!canSubmit) {
      setResult('Please complete the form with a valid name, email, nationality, date of birth, and mobile number.');
      return;
    }

    const user = registerUser({
      fullName,
      email,
      password,
      nationality,
      dateOfBirth,
      mobileCountryCode,
      mobileNumber,
    });

    if (!user) {
      setResult('Registration failed. Try again.');
      return;
    }
    router.push('/login');
  }

  return (
    <main className="page-shell auth-bg">
      <section className="auth-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI KYC / Financial Assistant</p>
          <h1>Register to create your customer profile and initiate your KYC journey.</h1>
          <p className="lede">
            We'll securely create your customer profile and generate a unique case ID.
            After signing in, you can chat with the AI assistant, upload documents, and track your verification progress.
          </p>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Sign up</CardTitle>
            <CardDescription>
              Register the customer and create a case before signing in.
            </CardDescription>
          </CardHeader>
          <CardContent className="stack">
            <form className="stack" onSubmit={handleSignup}>
              <Input
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Full name"
                maxLength={50}
              />
              {!fullNameValid && fullName ? (
                <p className="field-error">Name must use letters and spaces only, up to 50 characters.</p>
              ) : null}
              <Input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                placeholder="Email address"
              />
              {!emailValid && email ? <p className="field-error">Enter a valid email address.</p> : null}
              <Input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                placeholder="Password"
              />
              <Input
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                type="date"
                placeholder="Date of birth"
              />
              <label className="field-group">
                <span>Nationality</span>
                <select
                  className="input"
                  value={nationality}
                  onChange={(event) => setNationality(event.target.value)}
                >
                  <option value="">Select nationality</option>
                  {NATIONALITIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <div className="phone-grid">
                <label className="field-group">
                  <span>Country code</span>
                  <select
                    className="input phone-code"
                    value={mobileCountryCode}
                    onChange={(event) => setMobileCountryCode(event.target.value)}
                  >
                    <option value="+971">+971 UAE</option>
                    <option value="+1">+1 USA/Canada</option>
                    <option value="+44">+44 UK</option>
                    <option value="+91">+91 India</option>
                    <option value="+966">+966 Saudi Arabia</option>
                    <option value="+65">+65 Singapore</option>
                  </select>
                </label>
                <label className="field-group">
                  <span>Mobile number</span>
                  <Input
                    value={mobileNumber}
                    onChange={(event) => setMobileNumber(event.target.value)}
                    placeholder="501234567"
                    inputMode="tel"
                    maxLength={15}
                  />
                </label>
              </div>
              {!mobileValid && mobileNumber ? (
                <p className="field-error">Mobile number must contain 5 to 15 digits.</p>
              ) : null}
              <div className="row">
                <Button type="submit" disabled={!canSubmit}>
                  Create account
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/login">Already registered</Link>
                </Button>
              </div>
            </form>
            {result ? <p className="fineprint">{result}</p> : null}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
