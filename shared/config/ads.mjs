// Single source of truth for Google AdSense / Analytics settings, shared by all sites.

/** Google AdSense publisher ID (must match the pub-… id in shared/public/ads.txt). */
export const ADSENSE_ID = "ca-pub-9270569596814796";

/** Google Analytics measurement ID. */
export const GA_ID = "G-Q9NT692BZZ";

/**
 * Manual ad unit slot IDs (AdSense > Ads > By ad unit).
 * Leave a slot empty ("") until the ad unit has been created; empty slots render nothing.
 */
export const AD_SLOTS = {
  /** Responsive display unit shown below the page content. */
  belowContent: "1111111111",
  /** Vertical/responsive display unit shown in the right-hand sidebar (desktop only). */
  sidebar: "2222222222",
};

/**
 * Hostnames on which ads and analytics are allowed to load.
 * Anything else (localhost, *.workers.dev previews, ...) never requests Google scripts.
 */
export const PRODUCTION_DOMAINS = [
  "trueforge.org",
  "truecharts.org",
  "containerforge.org",
  "gamingforge.org",
  "bodyforge.org",
  "manicmeads.com",
];

export const PRODUCTION_HOSTS = PRODUCTION_DOMAINS.flatMap((d) => [d, `www.${d}`]);

/**
 * Regions where consent must be collected before ads/analytics storage is granted
 * (EEA + UK + Switzerland). Used for Consent Mode v2 defaults.
 */
export const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO",
  "SK", "SI", "ES", "SE", "GB", "CH",
];

/**
 * Inline JS snippet (string) that evaluates to true only on production hosts.
 * Reused by the head script and by <AdSlot>.
 */
export const IS_PRODUCTION_HOST_JS = `${JSON.stringify(PRODUCTION_HOSTS)}.indexOf(location.hostname) !== -1`;

/** Paths (exact or prefix) where no manual ad units are rendered. */
export const NO_AD_PATHS = ["/privacy", "/cookies", "/404"];
