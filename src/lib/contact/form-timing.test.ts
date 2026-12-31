import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MIN_FORM_FILL_MS, msUntilTokenReady } from './form-timing.ts';

test('fresh token waits out the minimum fill time', () => {
	const issuedAt = 1_700_000_000_000;
	assert.equal(msUntilTokenReady(issuedAt, issuedAt), MIN_FORM_FILL_MS);
	assert.equal(msUntilTokenReady(issuedAt, issuedAt + 1_000), MIN_FORM_FILL_MS - 1_000);
});

test('aged token (second message a minute later) posts immediately', () => {
	const issuedAt = 1_700_000_000_000;
	assert.equal(msUntilTokenReady(issuedAt, issuedAt + 60_000), 0);
	assert.equal(msUntilTokenReady(null, issuedAt), 0);
});
