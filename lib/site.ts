// Canonical production origin. Override per environment with NEXT_PUBLIC_SITE_URL
// (set it in Vercel Project Settings to the real .it domain). Trailing slash stripped.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://everbright.it').replace(
  /\/+$/,
  ''
)

// AI usage policy advertised to agents, mirrored from Cloudflare "Markdown for Agents".
// Flip ai-train to "no" if training use should be disallowed.
export const CONTENT_SIGNAL = 'ai-train=yes, search=yes, ai-input=yes'
