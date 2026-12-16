// Spaces out login attempts per account: at most one every `intervalMs`. There is
// no failure count or lockout; a too-early attempt is simply told to wait.

export class AttemptThrottle {
	private last = new Map<string, number>();

	constructor(
		private intervalMs: number,
		private now: () => number = () => Date.now()
	) {}

	/** Records an attempt and returns 0, or returns how many ms to wait (nothing recorded). */
	take(key: string) {
		const now = this.now();
		const previous = this.last.get(key);
		if (previous !== undefined && now - previous < this.intervalMs)
			return this.intervalMs - (now - previous);
		this.last.set(key, now);
		return 0;
	}

	/** Drops entries old enough not to matter. */
	sweep() {
		const now = this.now();
		for (const [key, at] of this.last) if (now - at >= this.intervalMs) this.last.delete(key);
	}

	get size() {
		return this.last.size;
	}
}

/**
 * Allows up to `max` attempts per key in each `windowMs` window, then asks to
 * wait until that window ends. Used per client address.
 */
export class WindowLimit {
	private windows = new Map<string, { start: number; count: number }>();

	constructor(
		private max: number,
		private windowMs: number,
		private now: () => number = () => Date.now()
	) {}

	/** Records an attempt and returns 0, or returns how many ms to wait (nothing recorded). */
	take(key: string) {
		const now = this.now();
		const w = this.windows.get(key);
		if (!w || now - w.start >= this.windowMs) {
			this.windows.set(key, { start: now, count: 1 });
			return 0;
		}
		if (w.count < this.max) {
			w.count++;
			return 0;
		}
		return this.windowMs - (now - w.start);
	}

	/** Drops windows that have ended. */
	sweep() {
		const now = this.now();
		for (const [key, w] of this.windows) if (now - w.start >= this.windowMs) this.windows.delete(key);
	}

	get size() {
		return this.windows.size;
	}
}

/** One login attempt per account every 3 seconds. */
export const loginThrottle = new AttemptThrottle(3000);

/**
 * Login attempts per client address every 10 minutes (LOGIN_ATTEMPTS_PER_IP, default
 * 30). Behind a reverse proxy, set ADDRESS_HEADER so each visitor counts separately.
 */
export const ipLoginLimit = new WindowLimit(
	Number(process.env.LOGIN_ATTEMPTS_PER_IP) || 30,
	10 * 60_000
);

setInterval(() => {
	loginThrottle.sweep();
	ipLoginLimit.sweep();
}, 60_000).unref();

/** Same account regardless of capitals or surrounding spaces in the username. */
export const accountKey = (portalBase: string, username: string) =>
	`${portalBase}|${username.trim().toLowerCase()}`;
