// Brands the company installs and credentials it holds, for the logo strip
// under the homepage hero (master prompt section 12). Every entry is a real
// relationship Ricardo confirmed (ADR-007): never a logo for a product the
// crew has not installed. Files are the brands' own marks, from their sites
// or the HomeSource repo (2026-10-23); nothing redrawn.
import type { ImageMetadata } from 'astro';
import shingleMasterBadge from '@/assets/brands/certainteed-shinglemaster.png';
import jamesHardie from '@/assets/brands/james-hardie.png';
import provia from '@/assets/brands/provia.png';
import brava from '@/assets/brands/brava.svg?raw';
import velux from '@/assets/brands/velux.svg?raw';
import bbb from '@/assets/brands/bbb.svg?raw';
import enhancify from '@/assets/brands/enhancify.svg?raw';

export interface Brand {
  name: string;
  /** What the logo stands for on this site, for the alt text and the title. */
  claim: string;
  /** Where the logo links: the page about that product or credential. */
  href: string;
  /** Raster mark through the image pipeline, or an inline SVG string. */
  image?: ImageMetadata;
  svg?: string;
  /** Rendered height in px on desktop; marks vary a lot in proportion. */
  height: number;
}

export const brands: Brand[] = [
  { name: 'CertainTeed', claim: 'CertainTeed ShingleMaster', href: '/certainteed-roofing/', image: shingleMasterBadge, height: 52 },
  { name: 'Brava', claim: 'Brava Cedar Shake Level 1 certified installer', href: '/roof-replacement/', svg: brava.replace(/fill="#FFF"/g, 'fill="currentColor"'), height: 40 },
  { name: 'Better Business Bureau', claim: 'BBB Accredited Business', href: '/about/', svg: bbb, height: 40 },
  { name: 'James Hardie', claim: 'James Hardie fiber cement siding', href: '/siding/', image: jamesHardie, height: 30 },
  { name: 'ProVia', claim: 'ProVia windows and doors', href: '/windows-doors/', image: provia, height: 40 },
  { name: 'VELUX', claim: 'VELUX skylights', href: '/skylights/', svg: velux, height: 26 },
  { name: 'Enhancify', claim: 'Financing through Enhancify', href: '/financing/', svg: enhancify, height: 20 },
];

// The ShingleMaster Credentialed badge (ADR-016), cut from CertainTeed's artwork
// (design/assets/images/IMG_1859.JPG). The brand strip uses it in place of the
// CertainTeed wordmark; CredentialBadge shows it under the H2 of BADGE_SECTIONS.
export const shingleMaster = {
  claim: 'CertainTeed ShingleMaster',
  href: '/certainteed-roofing/',
  profile: 'https://www.certainteed.com/profiles/r-c-all-exteriors-llc',
  image: shingleMasterBadge,
};

// RooferID directory listing, claimed by Ricardo Dec 2026 (ADR-032). The badge is
// hosted here, not hotlinked: RooferID's own image URL changes its wording.
export const rooferId = {
  claim: 'Verified Owner on RooferID',
  profile: 'https://rooferid.com/va/prince-william-county/rc-all-exteriors-woodbridge/',
  badge: '/logos/rooferid-verified-owner.svg',
};

/** Route to the copy section name that carries the badge under its H2. */
export const BADGE_SECTIONS: Record<string, string> = {
  '/certainteed-roofing/': 'Why CertainTeed',
  '/about/': 'Trust signals',
};
