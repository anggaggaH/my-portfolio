import { NextResponse } from 'next/server';
import {
	checkRateLimit,
	evaluateContactPayload,
	isSameOrigin,
	issueFormToken,
	type ContactPayload,
} from '@/lib/contact/antispam';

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
		if (verdict.reason === 'honeypot') return NextResponse.json({ ok: true });
		return NextResponse.json({ error: verdict.message }, { status: 400 });
	}

	if (!checkRateLimit(clientIp(request), Date.now())) {
		return NextResponse.json(
			{ error: 'Too many messages from this connection. Please wait a few minutes, or use WhatsApp.' },
			{ status: 429 }
		);
	}

	// EmailJS is called from the server so the anti-spam layers above cannot
	// be bypassed by posting straight to EmailJS with the public key.
	const serviceId = process.env.EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAIL_SERVICE;
	const templateId = process.env.EMAILJS_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAIL_TEMPLATE;
	const publicKey = process.env.EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY;
	if (!serviceId || !templateId || !publicKey) {
		return NextResponse.json(
			{ error: 'Contact form is temporarily unavailable. Please use WhatsApp or email.' },
			{ status: 503 }
		);
	}

	try {
		const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				service_id: serviceId,
				template_id: templateId,
				user_id: publicKey,
				// Only needed when the EmailJS account uses strict mode.
				...(process.env.EMAILJS_PRIVATE_KEY
					? { accessToken: process.env.EMAILJS_PRIVATE_KEY }
					: {}),
				template_params: verdict.value,
			}),
		});
		if (!response.ok) throw new Error(`EmailJS responded ${response.status}`);
	} catch {
		return NextResponse.json(
			{ error: 'Failed to send message. Try again, or reach Angga on WhatsApp.' },
			{ status: 502 }
		);
	}

	return NextResponse.json({ ok: true });
}
