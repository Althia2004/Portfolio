export function contactConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM &&
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

