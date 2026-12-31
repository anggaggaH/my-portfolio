import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	buildResendEmail,
	resolveResendConfig,
	sendViaResend,
	ResendSendError,
} from './resend.ts';

const message = {
	name: 'Jane <Recruiter>\r\nBcc: evil@example.com',
	email: 'jane@example.com',
	message: 'Hi <script>alert(1)</script>\nSecond line & more.',
};

test('config requires API key and applies safe defaults', () => {
	assert.equal(resolveResendConfig({}), null);
	assert.deepEqual(resolveResendConfig({ RESEND_API_KEY: ' re_test ' }), {
		apiKey: 're_test',
		toEmail: 'anggah.net@gmail.com',
		fromEmail: 'Portfolio Contact <onboarding@resend.dev>',
	});
	assert.deepEqual(
		resolveResendConfig({
			RESEND_API_KEY: 're_test',
			CONTACT_TO_EMAIL: 'me@example.com',
			CONTACT_FROM_EMAIL: 'Contact <contact@example.com>',
		}),
		{
			apiKey: 're_test',
			toEmail: 'me@example.com',
			fromEmail: 'Contact <contact@example.com>',
		}
	);
});

test('email sets reply-to and escapes subject and HTML body', () => {
	const email = buildResendEmail(message, {
		apiKey: 're_test',
		toEmail: 'me@example.com',
		fromEmail: 'Contact <contact@example.com>',
	});
	assert.equal(email.reply_to, 'jane@example.com');
	assert.equal(email.subject.includes('\n'), false);
	assert.equal(email.html.includes('<script>'), false);
	assert.match(email.html, /&lt;script&gt;/);
	assert.match(email.html, /Second line &amp; more/);
	assert.match(email.text, /Second line & more/);
});

test('consecutive messages get distinct subjects so Gmail does not thread them', () => {
	const config = { apiKey: 're_test', toEmail: 'me@example.com', fromEmail: 'Contact <contact@example.com>' };
	const first = buildResendEmail({ name: 'Jane', email: 'jane@example.com', message: 'First message about a role.' }, config);
	const second = buildResendEmail({ name: 'Jane', email: 'jane@example.com', message: 'Second message with more detail.' }, config);
	assert.notEqual(first.subject, second.subject);
	assert.match(first.subject, /First message/);
	assert.match(second.subject, /Second message/);
});

test('send posts to Resend with bearer auth and mocked provider', async () => {
	let seenUrl = '';
	let seenInit: RequestInit | undefined;
	const fetchMock = async (url: string | URL | Request, init?: RequestInit) => {
		seenUrl = String(url);
		seenInit = init;
		return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
	};

	await sendViaResend(
		message,
		{ apiKey: 're_test', toEmail: 'me@example.com', fromEmail: 'onboarding@resend.dev' },
		fetchMock as typeof fetch
	);

	assert.equal(seenUrl, 'https://api.resend.com/emails');
	assert.equal((seenInit?.headers as Record<string, string>).Authorization, 'Bearer re_test');
	const body = JSON.parse(String(seenInit?.body));
	assert.deepEqual(body.to, ['me@example.com']);
	assert.equal(body.reply_to, 'jane@example.com');
});

test('provider failure throws status and truncated detail', async () => {
	const fetchMock = async () =>
		new Response('domain is not verified '.repeat(30), { status: 403 });

	await assert.rejects(
		sendViaResend(
			message,
			{ apiKey: 're_test', toEmail: 'me@example.com', fromEmail: 'onboarding@resend.dev' },
			fetchMock as typeof fetch
		),
		(error: unknown) =>
			error instanceof ResendSendError && error.status === 403 && error.detail.length === 300
	);
});
