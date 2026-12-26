export const site = {
  name: "Repairora",
  url: "https://repairora.computoraai.com",
  supportEmail: "support@computoraai.com",
};

export const product = {
  productName: "Repairora",
  price: { label: "One-time purchase", amount: 39.99, currency: "USD", display: "$39.99 USD" },
  platforms: {
    supported: ["Windows 11 (x64)"],
    requirements: ["Windows 11 x64 recommended", "64-bit Intel or AMD PC", ".NET 10 desktop runtime included", "Internet for activation and verification every 15 minutes", "Local NTFS folders for quarantine"],
  },
  claims: [
    "System and process diagnostics",
    "Read-only disk and duplicate-file analysis",
    "Startup inventory and supported shortcut management",
    "Temporary-file cleanup preview and selected quarantine",
  ],
};

interface LaunchConfig {
  checkout: { enabled: boolean; url: string; provider: string; priceLabel: string };
  download: { enabled: boolean; url: string };
}

export function checkoutUrl(source: string, content: string, medium = "referral"): string | undefined {
  const checkout = (window as Window & { RepairoraConfig?: LaunchConfig }).RepairoraConfig?.checkout;
  if (!checkout?.enabled || checkout.provider !== "Gumroad" || checkout.url !== "https://computora.gumroad.com/l/repairora") return undefined;

  try {
    const url = new URL(checkout.url);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "computora.gumroad.com" ||
      url.port || url.username || url.password ||
      !/^\/l\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)
    ) {
      return undefined;
    }

    // Match Foldora's non-identifying checkout source and location parameters.
    url.searchParams.set("utm_source", new URL(site.url).hostname);
    url.searchParams.set("utm_medium", medium);
    url.searchParams.set("utm_campaign", source);
    url.searchParams.set("utm_content", content);
    return url.toString();
  } catch {
    return undefined;
  }
}

export function absoluteUrl(route = "") {
  return new URL(route || "/", site.url).href;
}
