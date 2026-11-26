const PREFIX = 'ff_studio_';

function sanitizeParsed(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const clean = Object.create(null);
    for (const [k, v] of Object.entries(value)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      clean[k] = sanitizeParsed(v);
    }
    return clean;
  }
  return value;
}

export function readStorage(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return sanitizeParsed(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode restrictions gracefully.
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    // Ignore safely.
  }
}
