'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { profile } from '@/data/config';

export function ContactForm({ configured }: { configured: boolean }) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; success: boolean }>();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setFeedback(undefined);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json();
      setFeedback({ message: result.message, success: response.ok });
      if (response.ok) form.reset();
    } catch {
      setFeedback({ message: 'The form could not connect. Please try again or use the email link.', success: false });
    } finally {
      setPending(false);
    }
  }
  return <form className="panel contact-form" onSubmit={submit}>
    <div className="contact-fields">
      <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>Subject<input name="subject" required minLength={3} maxLength={120} placeholder="What’s on your mind?" /></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell me about it" /></label>
    <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    {configured ? <button className="button primary" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send message'} <Send size={17} /></button>
      : <><button className="button primary" type="submit" disabled>Send message <Send size={17} /></button>
        <p className="asset-note">Email delivery is being set up. <a href={'mailto:' + profile.email}>Open your email app</a> to get in touch.</p></>}
    {feedback && <p role={feedback.success ? 'status' : 'alert'} className={feedback.success ? 'form-success' : 'form-error'}>{feedback.message}</p>}
  </form>;
}

