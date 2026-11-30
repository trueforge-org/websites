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
  /**
   * Responsive display unit shown below the page content.
   * Disabled (was "2453869877") in favour of Google's Anchor ads (Auto ads format): custom sticky
   * bottom bars are not allowed on mobile and must be <=300px wide on desktop.
   */
  belowContent: "",
  /** Responsive display unit at the bottom of each site's homepage ("/"). */
  homeBottom: "2453869877",
  /** Vertical/responsive display unit shown in the right-hand sidebar (desktop only). */
  sidebar: "9556006834",
  /** "In-article" unit, injected before the 2nd H2 (or ~40% into the page) on long pages. */
  inArticle: "9163969642",
  /** "In-feed" (or responsive display) unit, shown between entries on blog list pages. */
  inFeed: "6405557327",
};

/** data-ad-layout-key of the in-feed unit (from the AdSense code). Empty = use a responsive display unit. */
export const IN_FEED_LAYOUT_KEY = "-fb+5w+4e-db+86";

/** Show one feed ad after every N blog entries on list pages (and N version entries on changelogs). */
export const FEED_EVERY = 4;

/** Maximum in-feed ads on a single changelog page (they can be very long). */
export const CHANGELOG_FEED_MAX = 3;

/**
 * Thin-content protection: pages with fewer words than this get no manual ads
 * (AdSense "low value content" policy). Pages with unknown content (lists, custom pages) count as 0.
 */
export const MIN_WORDS_AD = 100;
/**
 * Minimum words for the sidebar ad. 0 = also on list pages (blog index, container list), whose
 * markdown body is nearly empty because a component renders the list.
 */
export const MIN_WORDS_SIDEBAR = 0;
/** The mid-content unit only appears on pages with at least this many words. */
export const MIN_WORDS_IN_ARTICLE = 400;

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
export const NO_AD_PATHS = ["/privacy", "/cookies", "/404", "/general/legal"];

/**
 * Any path containing one of these segments gets no sidebar ad. Instead of the in-article unit,
 * AdContent.astro places in-feed units between the version entries (see CHANGELOG_FEED_MAX).
 * Auto ads follow the AdSense page exclusions instead.
 */
export const NO_AD_SEGMENTS = ["changelog"];
