import { cookieSecure } from '#lib/server/auth.ts';
import { getSession } from '#lib/server/sessions.ts';
import type { Handle } from '@sveltejs/kit/hooks';

/**
 * Sent with every response. The page loads nothing from other sites, so these
 * only tighten what browsers allow: no framing (the login page can't be embedded
 * to capture passwords), no MIME sniffing, no referrer, no device APIs.
 */
const securityHeaders: Record<string, string> = {
	'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
	'X-Frame-Options': 'DENY',
	'X-Content-Type-Options': 'nosniff',
	'Referrer-Policy': 'no-referrer',
	'Cross-Origin-Opener-Policy': 'same-origin',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
};

export const handle: Handle = async ({ event, resolve }) => {
	const sid = event.cookies.get('sid');
	const session = getSession(sid);
	if (session) {
		event.locals.sid = sid;
		event.locals.session = session;
	}

	const response = await resolve(event);
	for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value);
	// HTTPS only: tell browsers to keep using it for a year.
	if (cookieSecure(event.url))
		response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
	return response;
};
