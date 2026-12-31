import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const RATE_LIMIT_MAX = 2;
export const RATE_LIMIT_WINDOW_MS = 30 * 60 * 1000;
export const DUPLICATE_WINDOW_MS = 30 * 60 * 1000;

export const MIN_FILL_MS = 2_500;
export const MAX_TOKEN_AGE_MS = 2 * 60 * 60 * 1000;

export type ContactPayload = {
	name?: unknown;
	email?: unknown;
	message?: unknown;
	company?: unknown; // honeypot: real visitors never see or fill this
	formToken?: unknown;
};

export type ContactMessage = { name: string; email: string; message: string };

export type SpamVerdict =
	| { ok: true; value: ContactMessage }
	| { ok: false; reason: 'honeypot' | 'too-fast' | 'stale' | 'invalid' | 'spam'; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const urlRe = () => /(?:https?:\/\/|www\.)[^\s]+/gi;
const SPAM_PHRASES = [
	'crypto investment',
	'guaranteed income',
	'make money fast',
	'seo backlinks',
	'buy followers',
	'casino bonus',
	'lottery winner',
	'work from home and earn',
];

function sign(timestamp: number, secret: string): string {
	return createHmac('sha256', secret).update(String(timestamp)).digest('base64url');
}

/**
 * Issue a form token carrying the render timestamp. Signed when
 * CONTACT_ANTISPAM_SECRET is set; unsigned (timestamp only) otherwise, so the
 * form keeps working before the secret is configured.
 */
export function issueFormToken(now: number, secret?: string): string {
	return secret ? `${now}.${sign(now, secret)}` : `${now}.`;
}

function parseFormToken(token: unknown, secret?: string): number | null {
	if (typeof token !== 'string') return null;
	const [rawTs, signature] = token.split('.');
	const timestamp = Number(rawTs);
	if (!Number.isFinite(timestamp) || timestamp <= 0) return null;
	if (secret) {
		if (!signature) return null;
		const expected = Buffer.from(sign(timestamp, secret));
		const actual = Buffer.from(signature);
		if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
	}
	return timestamp;
}

function clean(value: unknown): string {
	return typeof value === 'string' ? value.trim() : '';
}

export function evaluateContactPayload(
	payload: ContactPayload,
	now: number,
	secret?: string
): SpamVerdict {
	if (clean(payload.company)) {
		return { ok: false, reason: 'honeypot', message: 'Message sent successfully!' };
	}

	const issuedAt = parseFormToken(payload.formToken, secret);
	if (issuedAt === null || now - issuedAt > MAX_TOKEN_AGE_MS) {
		return {
			ok: false,
			reason: 'stale',
			message: 'This form has been open a while. Please refresh and try again.',
		};
	}
	if (now - issuedAt < MIN_FILL_MS) {
		return {
			ok: false,
			reason: 'too-fast',
			message: 'That was a little too fast. Please review your message and send again.',
		};
	}

	const name = clean(payload.name);
	const email = clean(payload.email).toLowerCase();
	const message = clean(payload.message);

	if (
		name.length < 2 ||
		name.length > 100 ||
		urlRe().test(name) ||
		!EMAIL_RE.test(email) ||
		email.length > 254 ||
		message.length < 10 ||
		message.length > 5000
	) {
		return {
			ok: false,
			reason: 'invalid',
			message: 'Please add your name, a valid email, and a message of at least 10 characters.',
		};
	}

	const links = message.match(urlRe())?.length ?? 0;
	const lower = message.toLowerCase();
	const phraseHits = SPAM_PHRASES.filter((phrase) => lower.includes(phrase)).length;
	const repeated = /(.)\1{19,}/.test(message);
	if (links > 2 || phraseHits >= 2 || (links > 0 && phraseHits >= 1) || repeated) {
		return {
			ok: false,
			reason: 'spam',
			message: 'Your message looks like spam to our filter. Try removing links, or reach Angga on WhatsApp.',
		};
	}

	return { ok: true, value: { name, email, message } };
}

/** Best-effort in-memory rate limit. Serverless instances do not share this
 * map, so it slows bursts rather than guaranteeing a global cap. */
const buckets = new Map<string, number[]>();

function recentHits(key: string, now: number, windowMs: number): number[] {
	const recent = (buckets.get(key) ?? []).filter((at) => now - at < windowMs);
	buckets.set(key, recent);
	return recent;
}

/**
 * Peek without consuming: the route checks this before sending and only
 * records a hit after the provider accepts the message, so failed attempts
 * (provider outage, misconfiguration) never burn a visitor's allowance and
 * a legitimate second message within the window still goes through.
 */
export function isRateLimited(
	key: string,
	now: number,
	limit = RATE_LIMIT_MAX,
	windowMs = RATE_LIMIT_WINDOW_MS
): boolean {
	return recentHits(key, now, windowMs).length >= limit;
}

export function recordRateLimitHit(
	key: string,
	now: number,
	windowMs = RATE_LIMIT_WINDOW_MS
): void {
	const recent = recentHits(key, now, windowMs);
	recent.push(now);
	buckets.set(key, recent);
	if (buckets.size > 1000) {
		for (const [bucketKey, hits] of buckets) {
			if (hits.every((at) => now - at >= windowMs)) buckets.delete(bucketKey);
		}
	}
}

export function checkRateLimit(
	key: string,
	now: number,
	limit = RATE_LIMIT_MAX,
	windowMs = RATE_LIMIT_WINDOW_MS
): boolean {
	if (isRateLimited(key, now, limit, windowMs)) return false;
	recordRateLimitHit(key, now, windowMs);
	return true;
}

/** Duplicate suppression: the same sender resubmitting the identical
 * message (double click, retry after a confusing success state) is told it
 * already arrived instead of delivering a second copy. A different message
 * from the same person is unaffected. Fingerprints are hashes, never the
 * submitted values, and expire with the window. */
const fingerprints = new Map<string, number>();

export function messageFingerprint(message: ContactMessage): string {
	const normalized = `${message.email.trim().toLowerCase()}\n${message.message.trim().replace(/\s+/g, ' ').toLowerCase()}`;
	return createHash('sha256').update(normalized).digest('hex');
}

export function isDuplicateMessage(
	fingerprint: string,
	now: number,
	windowMs = DUPLICATE_WINDOW_MS
): boolean {
	const seenAt = fingerprints.get(fingerprint);
	if (seenAt === undefined) return false;
	if (now - seenAt >= windowMs) {
		fingerprints.delete(fingerprint);
		return false;
	}
	return true;
}

export function recordMessageFingerprint(fingerprint: string, now: number): void {
	fingerprints.set(fingerprint, now);
	if (fingerprints.size > 1000) {
		for (const [key, seenAt] of fingerprints) {
			if (now - seenAt >= DUPLICATE_WINDOW_MS) fingerprints.delete(key);
		}
	}
}

export function isSameOrigin(origin: string | null, host: string | null): boolean {
	if (!origin) return true; // non-browser clients are handled by the other layers
	if (!host) return false;
	try {
		return new URL(origin).host === host;
	} catch {
		return false;
	}
}
