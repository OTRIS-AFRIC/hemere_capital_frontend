/** URL de l'API Laravel, préfixe /api inclus (même convention que lib/api-client.ts). */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost/api").replace(/\/$/, "");
