// Decides whether manual ad units may be shown on the current page.
import { NO_AD_PATHS, NO_AD_SEGMENTS } from "../../config/ads.mjs";

export const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

/**
 * @param astro - the `Astro` global of the calling component
 * @param minWords - minimum words in the page's markdown body (unknown content counts as 0)
 */
export function isAdEligible(astro: { url: URL; locals: any }, minWords: number): boolean {
  const path: string = astro.url.pathname.replace(/\/$/, "") || "/";
  if (NO_AD_PATHS.some((p) => path === p || path.startsWith(`${p}/`))) return false;
  if (path.split("/").some((segment: string) => NO_AD_SEGMENTS.includes(segment))) return false;
  const route = astro.locals.starlightRoute;
  if (route?.entry?.data?.template === "splash") return false;
  return countWords(route?.entry?.body ?? "") >= minWords;
}
