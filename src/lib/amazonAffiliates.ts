interface AmazonConfig {
  domain: string;
  tag: string;
  marketplace: string;
}

const COUNTRY_TO_AMAZON: Record<string, AmazonConfig> = {
  US: { domain: "amazon.com", tag: "mypagematch20-20", marketplace: "US" },
  CA: { domain: "amazon.ca", tag: "mypagematch-20", marketplace: "CA" },
  GB: { domain: "amazon.co.uk", tag: "mypagematch00-21", marketplace: "UK" },
  FR: { domain: "amazon.fr", tag: "mypagematch-21", marketplace: "FR" },
  DE: { domain: "amazon.de", tag: "mypagematch04-21", marketplace: "DE" },
  AT: { domain: "amazon.de", tag: "mypagematch04-21", marketplace: "DE" },
  ES: { domain: "amazon.es", tag: "mypagematches-21", marketplace: "ES" },
  IT: { domain: "amazon.it", tag: "mypagematchit-21", marketplace: "IT" },
  NL: { domain: "amazon.nl", tag: "mypagematchnl-21", marketplace: "NL" },
  BE: { domain: "amazon.com.be", tag: "mypagematchbe-21", marketplace: "BE" },
  SE: { domain: "amazon.se", tag: "mypagematchse-21", marketplace: "SE" },
  PL: { domain: "amazon.pl", tag: "mypagematchpl-21", marketplace: "PL" },
  AU: { domain: "amazon.com.au", tag: "mypagematchau-22", marketplace: "AU" },
  NZ: { domain: "amazon.com.au", tag: "mypagematchau-22", marketplace: "AU" },
  SG: { domain: "amazon.sg", tag: "mypagematchsg-22", marketplace: "SG" },
  JP: { domain: "amazon.co.jp", tag: "mypagematchjp-22", marketplace: "JP" },
  CH: { domain: "amazon.de", tag: "mypagematch04-21", marketplace: "DE" },
  IE: { domain: "amazon.co.uk", tag: "mypagematch00-21", marketplace: "UK" },
  LU: { domain: "amazon.fr", tag: "mypagematch-21", marketplace: "FR" },
  MC: { domain: "amazon.fr", tag: "mypagematch-21", marketplace: "FR" },
};

const DEFAULT_AMAZON: AmazonConfig = {
  domain: "amazon.com",
  tag: "mypagematch20-20",
  marketplace: "US",
};

export function getAmazonConfig(countryCode: string): AmazonConfig {
  return COUNTRY_TO_AMAZON[countryCode.toUpperCase()] || DEFAULT_AMAZON;
}

export function buildAmazonUrl(asin: string, countryCode: string): string {
  const config = getAmazonConfig(countryCode);
  return `https://www.${config.domain}/dp/${asin}?tag=${config.tag}`;
}

export function getVisitorCountry(): string {
  if (typeof document === "undefined") return "US";
  const match = document.cookie.match(/visitor-country=([A-Z]{2})/);
  return match?.[1] || "US";
}
