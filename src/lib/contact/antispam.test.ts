import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	checkRateLimit,
	evaluateContactPayload,
	isDuplicateMessage,
	isRateLimited,
	isSameOrigin,
	issueFormToken,
	messageFingerprint,
	recordMessageFingerprint,
	recordRateLimitHit,
} from './antispam.ts';

const NOW = 1_700_000_000_000;
const SECRET = 'test-secret';
const valid = {
	name: 'Jane Recruiter',
	email: 'jane@example.com',
	message: 'Hi Angga, we have a fullstack role that fits your portfolio.',
	company: '',
	formToken: issueFormToken(NOW - 10_000, SECRET),
};

test('accepts a normal message with a signed token', () => {
	const verdict = evaluateContactPayload(valid, NOW, SECRET);
	assert.equal(verdict.ok, true);
});

test('honeypot hit is dropped', () => {
	const verdict = evaluateContactPayload({ ...valid, company: 'Spam Co' }, NOW, SECRET);
	assert.deepEqual(verdict.ok, false);
	if (!verdict.ok) assert.equal(verdict.reason, 'honeypot');
});

test('instant submit is too fast', () => {
	const verdict = evaluateContactPayload(
		{ ...valid, formToken: issueFormToken(NOW - 100, SECRET) },
		NOW,
		SECRET
	);
	assert.equal(verdict.ok, false);
	if (!verdict.ok) assert.equal(verdict.reason, 'too-fast');
});

test('forged signature is rejected when a secret is set', () => {
	const verdict = evaluateContactPayload(
		{ ...valid, formToken: `${NOW - 10_000}.forged` },
		NOW,
		SECRET
	);
	assert.equal(verdict.ok, false);
	if (!verdict.ok) assert.equal(verdict.reason, 'stale');
});

test('unsigned token still works before the secret is configured', () => {
	const verdict = evaluateContactPayload(
		{ ...valid, formToken: issueFormToken(NOW - 10_000) },
		NOW
	);
	assert.equal(verdict.ok, true);
});

test('link-heavy spam is rejected, one link is fine', () => {
	const spam = evaluateContactPayload(
		{ ...valid, message: 'Visit https://a.example https://b.example https://c.example now please' },
		NOW,
		SECRET
	);
	assert.equal(spam.ok, false);
	const fine = evaluateContactPayload(
		{ ...valid, message: 'Our company site is https://example.com and the role is remote.' },
		NOW,
		SECRET
	);
	assert.equal(fine.ok, true);
});

test('invalid email and short message are rejected', () => {
	assert.equal(evaluateContactPayload({ ...valid, email: 'nope' }, NOW, SECRET).ok, false);
	assert.equal(evaluateContactPayload({ ...valid, message: 'hi' }, NOW, SECRET).ok, false);
});

test('rate limit allows 2 delivered messages per 30 minutes, then blocks', () => {
	const key = `test-${NOW}`;
	// Peeking does not consume: failed attempts keep the allowance intact.
	assert.equal(isRateLimited(key, NOW), false);
	assert.equal(isRateLimited(key, NOW), false);
	recordRateLimitHit(key, NOW);
	// Second legitimate message within the window is allowed.
	assert.equal(isRateLimited(key, NOW + 60 * 1000), false);
	recordRateLimitHit(key, NOW + 60 * 1000);
	assert.equal(isRateLimited(key, NOW + 2 * 60 * 1000), true);
	assert.equal(checkRateLimit(key, NOW + 2 * 60 * 1000), false);
	// Window slides after 30 minutes.
	assert.equal(isRateLimited(key, NOW + 31 * 60 * 1000), false);
});

test('duplicate identical message is suppressed, different message is not', () => {
	const first = { name: 'Jane', email: 'jane@example.com', message: 'Hello Angga, first message here.' };
	const same = { name: 'Jane', email: 'JANE@example.com', message: '  hello   angga, first message here. ' };
	const different = { name: 'Jane', email: 'jane@example.com', message: 'Hello Angga, a different follow-up.' };
	const fp = messageFingerprint(first);
	assert.equal(messageFingerprint(same), fp);
	assert.notEqual(messageFingerprint(different), fp);
	assert.equal(isDuplicateMessage(fp, NOW), false);
	recordMessageFingerprint(fp, NOW);
	assert.equal(isDuplicateMessage(fp, NOW + 60 * 1000), true);
	assert.equal(isDuplicateMessage(messageFingerprint(different), NOW + 60 * 1000), false);
	assert.equal(isDuplicateMessage(fp, NOW + 31 * 60 * 1000), false);
});

test('second submit a minute later with a fresh token is accepted', () => {
	const second = {
		...valid,
		message: 'Following up with a second, different message for Angga.',
		formToken: issueFormToken(NOW + 55_000, SECRET),
	};
	assert.equal(evaluateContactPayload(second, NOW + 60_000, SECRET).ok, true);
});

test('origin check matches host and tolerates missing origin', () => {
	assert.equal(isSameOrigin('https://angga-hermawan.vercel.app', 'angga-hermawan.vercel.app'), true);
	assert.equal(isSameOrigin('https://evil.example', 'angga-hermawan.vercel.app'), false);
	assert.equal(isSameOrigin(null, 'angga-hermawan.vercel.app'), true);
});
