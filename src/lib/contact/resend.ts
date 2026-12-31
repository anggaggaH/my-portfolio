import type { ContactMessage } from './antispam.ts';

export type ResendConfig = {
	apiKey: string;
	toEmail: string;
	fromEmail: string;
};

type EnvLike = Record<string, string | undefined>;

// Public contact address already shown on the site; env can override it.
export const DEFAULT_CONTACT_TO_EMAIL = 'anggah.net@gmail.com';
// Resend's shared onboarding sender. Until a domain is verified in Resend,
// it can only deliver to the Resend account owner's own email address.
export const DEFAULT_CONTACT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';

export function resolveResendConfig(env: EnvLike): ResendConfig | null {
	const apiKey = env.RESEND_API_KEY?.trim();
	if (!apiKey) return null;
	return {
		apiKey,
		toEmail: env.CONTACT_TO_EMAIL?.trim() || DEFAULT_CONTACT_TO_EMAIL,
		fromEmail: env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_CONTACT_FROM_EMAIL,
	};
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function singleLine(value: string): string {
	return value.replace(/[\r\n]+/g, ' ').trim();
}

export function buildResendEmail(message: ContactMessage, config: ResendConfig) {
	const name = singleLine(message.name);
	const email = singleLine(message.email);
	// Include a message excerpt so consecutive messages from the same sender
	// get distinct subjects. With an identical subject, Gmail threads them
	// into one conversation and the second message looks like it never
	// arrived in the inbox list.
	const excerpt = singleLine(message.message).slice(0, 60);
	const subject = `Portfolio contact from ${name}: ${excerpt}`;
	const text = [
		`Name: ${name}`,
		`Email: ${email}`,
		'',
		message.message,
	].join('\n');
	const html = [
		`<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
		`<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
		`<p>${escapeHtml(message.message).replaceAll('\n', '<br>')}</p>`,
	].join('\n');

	return {
		from: config.fromEmail,
		to: [config.toEmail],
		reply_to: email,
		subject,
		text,
		html,
	};
}

export class ResendSendError extends Error {
	status: number;
	detail: string;

	constructor(status: number, detail: string) {
		super(`Resend responded ${status}`);
		this.name = 'ResendSendError';
		this.status = status;
		this.detail = detail.slice(0, 300);
	}
}

type FetchLike = typeof fetch;

export async function sendViaResend(
	message: ContactMessage,
	config: ResendConfig,
	fetchImpl: FetchLike = fetch
): Promise<void> {
	const response = await fetchImpl('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${config.apiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(buildResendEmail(message, config)),
	});

	if (!response.ok) {
		const detail = await response.text().catch(() => '');
		throw new ResendSendError(response.status, detail);
	}
}
