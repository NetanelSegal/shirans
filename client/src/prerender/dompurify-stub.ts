/**
 * Stands in for isomorphic-dompurify in the prerender bundle only (see
 * vite.config.ts). The shared Zod schemas import it to clean form input, so
 * it lands in the bundle, but nothing there ever parses a form. The real
 * package loads jsdom on import, and jsdom can't run in the Netlify function
 * that reuses this bundle (netlify/functions/page-fallback.mjs). If prerender
 * code ever does sanitize something, this fails loudly instead of letting
 * unsanitized input through.
 */
const DOMPurify = {
  sanitize(): never {
    throw new Error('DOMPurify is not available in the prerender bundle.');
  },
};

export default DOMPurify;
