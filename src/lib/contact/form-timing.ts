export const MIN_FORM_FILL_MS = 2_500;

/**
 * How long the client should wait before posting with a freshly issued
 * timing token. Waiting (instead of posting immediately and bouncing off
 * the server's too-fast check) lets a legitimate second message sent
 * right after the first go through, while the server still enforces the
 * same minimum fill time for everyone.
 */
export function msUntilTokenReady(tokenIssuedAt: number | null, now: number): number {
	if (!tokenIssuedAt) return 0;
	return Math.max(0, MIN_FORM_FILL_MS - (now - tokenIssuedAt));
}
