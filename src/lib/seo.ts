const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://karthik.staysync.io";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const SITE_HOST = new URL(SITE_URL).host;
