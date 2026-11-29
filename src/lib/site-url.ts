export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return "https://main.dvtzul8xu80t5.amplifyapp.com";
  }
  return raw.replace(/\/+$/, "");
}
