/**
 * Reusable fetch helper for Fake Restaurant API
 * - try/catch, loading state, JSON parsing, error handling
 */

const BASE_URL = import.meta.env.DEV ? '/api' : 'https://fakerestaurantapi.runasp.net/api';

let loadingCallback = null;

export function setLoadingCallback(cb) {
  loadingCallback = cb;
}

function setLoading(show) {
  if (typeof loadingCallback === 'function') loadingCallback(show);
}

/**
 * @param {string} path - Path after base (e.g. '/User', '/Restaurant/1')
 * @param {RequestInit} [options] - fetch options (method, body, headers)
 * @returns {Promise<{ data?: any, error?: string }>}
 */
export async function fetchApi(path, options = {}) {
  const base = path.startsWith('http') ? '' : BASE_URL;
  const url = path.startsWith('http') ? path : `${base}${path.startsWith('/') ? path : '/' + path}`;
  setLoading(true);
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    const text = await res.text();
    setLoading(false);

    if (!res.ok) {
      return { error: text || `HTTP ${res.status}` };
    }

    if (!text || text.trim() === '') {
      return { data: null };
    }

    try {
      const data = JSON.parse(text);
      return { data };
    } catch {
      return { data: text };
    }
  } catch (err) {
    setLoading(false);
    return { error: err.message || 'Network error' };
  }
}

export { BASE_URL };
