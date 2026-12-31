import { NextResponse } from 'next/server';
import {
	evaluateContactPayload,
	isDuplicateMessage,
	isRateLimited,
	isSameOrigin,
	issueFormToken,
	messageFingerprint,
	recordMessageFingerprint,
	recordRateLimitHit,
	type ContactPayload,
} from '@/lib/contact/antispam';
import { resolveResendConfig, sendViaResend, ResendSendError } from '@/lib/contact/resend';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const secret = () => process.env.CONTACT_ANTISPAM_SECRET || undefined;

/** Hands the form its render timestamp token when it mounts. */
export function GET() {
	return NextResponse.json(
		{ formToken: issueFormToken(Date.now(), secret()) },
		{ headers: { 'Cache-Control': 'no-store' } }
	);
}

function clientIp(request: Request): string {
	const forwarded = request.headers.get('x-forwarded-for');
	return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: Request) {
	if (!isSameOrigin(request.headers.get('origin'), request.headers.get('host'))) {
		return NextResponse.json({ error: 'Invalid origin.' }, { status: 403 });
	}

	let payload: ContactPayload;
	try {
		payload = (await request.json()) as ContactPayload;
	} catch {
		return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
	}

	const verdict = evaluateContactPayload(payload, Date.now(), secret());
	if (!verdict.ok) {
		// Honeypot hits get a fake success so bots learn nothing.
		if (verdict.reason === 'honeypot')
			return NextResponse.json({ ok: true, formToken: issueFormToken(Date.now(), secret()) });
		return NextResponse.json({ error: verdict.message }, { status: 400 });
	}

	const fingerprint = messageFingerprint(verdict.value);
	if (isDuplicateMessage(fingerprint, Date.now())) {
		return NextResponse.json(
			{
				error:
					'This exact message was already sent. If you need to add something, change the message and send again, or use WhatsApp.',
			},
			{ status: 409 }
		);
	}

	// 2 delivered messages per 30 minutes per IP. Only successful sends
	// consume the allowance (recorded after Resend accepts), so a second
	// legitimate, different message still goes through.
	if (isRateLimited(clientIp(request), Date.now())) {
		return NextResponse.json(
			{
				error:
					'Too many messages from this connection. Please wait 30 minutes before sending another, or use WhatsApp.',
			},
			{ status: 429 }
		);
	}

	// Resend is called from the server so the anti-spam layers above cannot
	// be bypassed from the browser. RESEND_API_KEY is required. Until a
	// domain is verified in Resend, the default onboarding@resend.dev sender
	// can only deliver to the Resend account owner's own email address.
	const resendConfig = resolveResendConfig(process.env);
	if (!resendConfig) {
		return NextResponse.json(
			{ error: 'Contact form is temporarily unavailable. Please use WhatsApp or email.' },
			{ status: 503 }
		);
	}

	try {
		await sendViaResend(verdict.value, resendConfig);
	} catch (error) {
		// Log provider status/detail only, never submitted values, so Vercel
		// logs name the real cause (e.g. unverified domain or recipient).
		if (error instanceof ResendSendError) {
			console.error(`[contact] Resend send failed: ${error.status} ${error.detail}`);
		} else {
			console.error('[contact] Resend send error:', error instanceof Error ? error.message : 'unknown');
		}
		return NextResponse.json(
			{ error: 'Failed to send message. Try again, or reach Angga on WhatsApp.' },
			{ status: 502 }
		);
	}

	recordRateLimitHit(clientIp(request), Date.now());
	recordMessageFingerprint(fingerprint, Date.now());

	// Fresh timing token so the form can accept a second message right away
	// without reusing the token from the first submit.
	return NextResponse.json({ ok: true, formToken: issueFormToken(Date.now(), secret()) });
}
