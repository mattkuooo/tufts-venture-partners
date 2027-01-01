import type { OrgLogo } from "@/data/orgLogos";

/** Funds TVP works with or has worked with, shown as logos on the home page.
 *  Add a fund only once it has agreed to be named. Files go in
 *  /public/images/logos/: SVG or transparent PNG, dark version. */
export const partners: (OrgLogo & { name: string })[] = [];
