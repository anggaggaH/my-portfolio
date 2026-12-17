export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-04-22';

// Public identifiers only. Fallbacks keep local/CI builds from crashing at import
// when env vars are absent; production values are set in Vercel.
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder';
export const sanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
