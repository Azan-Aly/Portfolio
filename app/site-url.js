const FALLBACK_SITE_URL = "https://muhammadazanali.pages.dev";

function getValidUrl(value) {
  if (!value || value.includes("your-domain.example")) return undefined;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    return parsed.origin + parsed.pathname.replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

const configuredSiteUrl = getValidUrl(process.env.NEXT_PUBLIC_SITE_URL?.trim());
const vercelSiteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? getValidUrl(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`)
  : undefined;

export const siteUrl = configuredSiteUrl || vercelSiteUrl || FALLBACK_SITE_URL;
export const cleanSiteUrl = siteUrl.replace(/\/$/, "");
