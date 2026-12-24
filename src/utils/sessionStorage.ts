const PROGRESS_KEY_PREFIX = 'infinity_talent_progress_v1_';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomBlock(length: number): string {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += CODE_CHARS[bytes[i] % CODE_CHARS.length];
  }
  return out;
}

export function generateUniqueSessionCode(existingCodes: Iterable<string>): string {
  const used = new Set(Array.from(existingCodes, (c) => c.trim().toUpperCase()));
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const candidate = `INF-${randomBlock(4)}-${randomBlock(4)}`;
    if (!used.has(candidate)) {
      return candidate;
    }
  }
  return `INF-${Date.now().toString(36).toUpperCase().slice(-4)}-${randomBlock(4)}`;
}

export function formatCostaRicaDate(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('es-CR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'America/Costa_Rica',
    }).format(date);
    return `${formatted} (America/Costa_Rica)`;
  } catch {
    return `${date.toLocaleDateString('es-CR')} (America/Costa_Rica)`;
  }
}

export interface ParticipantProgress {
  answers: Record<string, number>;
  qIdx: number;
  updatedAt: string;
}

export function saveParticipantProgress(
  code: string,
  answers: Record<string, number>,
  qIdx: number
): void {
  try {
    const key = `${PROGRESS_KEY_PREFIX}${code.trim().toUpperCase()}`;
    const payload: ParticipantProgress = {
      answers,
      qIdx,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadParticipantProgress(code: string): ParticipantProgress | null {
  try {
    const key = `${PROGRESS_KEY_PREFIX}${code.trim().toUpperCase()}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ParticipantProgress;
    if (parsed && typeof parsed.answers === 'object') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearParticipantProgress(code: string): void {
  try {
    const key = `${PROGRESS_KEY_PREFIX}${code.trim().toUpperCase()}`;
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}
