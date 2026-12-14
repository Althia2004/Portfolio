import { createHash } from 'node:crypto';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { Resend } from 'resend';
import { z } from 'zod';
import { profile } from '@/data/config';
import { contactConfigured } from '@/lib/contact';

const submission = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.string().trim().min(3).max(120).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(10).max(3000),
  website: z.literal('').optional(),
});

const respond = (message: string, status: number) =>
  Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });

let limiter: Ratelimit | undefined;

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Missing request body');
  const decoder = new TextDecoder();
  let payload = '';
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24_000) throw new RangeError('Request too large');
      payload += decoder.decode(value, { stream: true });
    }
    return JSON.parse(payload + decoder.decode()) as unknown;
  } finally {
    await reader.cancel().catch(() => undefined);
  }
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return respond('Request denied.', 403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return respond('Expected a JSON request.', 415);
  }
  let input: unknown;
  try {
    input = await readBody(request);
  } catch (error) {
    return error instanceof RangeError
      ? respond('The request is too large.', 413)
      : respond('Invalid request.', 400);
  }
  const result = submission.safeParse(input);
  if (!result.success) return respond('Check your name, email, subject, and message, then try again.', 422);
  if (!contactConfigured()) return respond('The form is unavailable. Please use the email link.', 503);

  try {
    limiter ??= new Ratelimit({ redis: Redis.fromEnv(), limiter: Ratelimit.slidingWindow(4, '15 m'), prefix: 'althia:contact' });
    const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() : undefined;
    const key = createHash('sha256').update(ip || 'unknown').digest('hex');
    const quota = await limiter.limit(key);
    if (quota.reason === 'timeout') return respond('The form is temporarily unavailable. Please use the email link.', 503);
    if (!quota.success) return respond('Too many messages. Try again in a few minutes or use the email link.', 429);

    const { name, email, subject, message } = result.data;
    const { data, error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.CONTACT_FROM!,
      to: profile.email,
      replyTo: email,
      subject: 'Portfolio inquiry: ' + subject,
      text: [name, email, '', message].join('\n'),
    });
    if (error || !data?.id) return respond('Email could not be sent. Please try again or use the email link.', 502);
    return respond('Your message was sent.', 200);
  } catch {
    return respond('Email is temporarily unavailable. Please use the email link.', 503);
  }
}

