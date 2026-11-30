// Decides whether manual ad units may be shown on the current page.
import { NO_AD_PATHS, NO_AD_SEGMENTS } from "../../config/ads.mjs";

export const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

/**
 * @param astro - the `Astro` global of the calling component
 * @param minWords - minimum words in the page's markdown body (unknown content counts as 0)
 * @param options.ignoreSegments - skip the NO_AD_SEGMENTS check (e.g. changelog pages)
 * @param options.allowSplash - do not exclude splash (landing) pages
 */
export function isAdEligible(
  astro: { url: URL; locals: any },
  minWords: number,
  options: { ignoreSegments?: boolean; allowSplash?: boolean } = {},
): boolean {
  const path: string = astro.url.pathname.replace(/\/$/, "") || "/";
  if (NO_AD_PATHS.some((p) => path === p || path.startsWith(`${p}/`))) return false;
  if (!options.ignoreSegments && path.split("/").some((segment: string) => NO_AD_SEGMENTS.includes(segment))) return false;
  const route = astro.locals.starlightRoute;
  if (!options.allowSplash && route?.entry?.data?.template === "splash") return false;
  return countWords(route?.entry?.body ?? "") >= minWords;
}
