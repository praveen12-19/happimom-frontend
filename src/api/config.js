const rawApiUrl = import.meta.env.VITE_API_URL;

if (!rawApiUrl || !rawApiUrl.trim()) {
  throw new Error('VITE_API_URL is not configured. Set it in your .env file or hosting environment.');
}

export const API_BASE_URL = rawApiUrl.trim().replace(/\/+$/, '');
