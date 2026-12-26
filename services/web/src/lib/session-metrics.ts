/** Normalize persisted session metadata at the presentation boundary.
 * Missing/invalid values retain the existing display fallback; this is
 * not evidence that an actual session had zero duration or confidence.
 */
export interface SessionMetrics {
    duration: number;
    confidence: number;
    intent: string;
}

export function readSessionMetrics(metadata: unknown): SessionMetrics {
    const fallback = { duration: 0, confidence: 0, intent: 'unknown' };
    if (typeof metadata !== 'string' || !metadata) return fallback;
    try {
        const parsed: unknown = JSON.parse(metadata);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
        const { duration, confidence, intent } = parsed as Record<string, unknown>;
        return {
            duration: typeof duration === 'number' && Number.isFinite(duration) && duration >= 0
                ? duration : 0,
            confidence: typeof confidence === 'number' && Number.isFinite(confidence) && confidence >= 0 && confidence <= 1
                ? confidence : 0,
            intent: typeof intent === 'string' && intent.trim() ? intent.trim() : 'unknown',
        };
    } catch {
        return fallback;
    }
}
