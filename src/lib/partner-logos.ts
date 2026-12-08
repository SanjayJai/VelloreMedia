import fs from 'node:fs';
import path from 'node:path';

export interface PartnerLogoEntry {
  filename: string;
  src: string;
  displayName: string;
  alt: string;
}

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);

function formatPartnerNameFromFilename(filename: string): string {
  const base = path.basename(filename, path.extname(filename));
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

/**
 * Automatically reads partner/hotel/sponsor logos placed inside `public/images/partners/`.
 * Generates clean SEO display names and dynamic city-aware `alt` attributes.
 */
export function resolvePartnerLogos(cityName = 'Tamil Nadu'): PartnerLogoEntry[] {
  const partnersDir = path.join(process.cwd(), 'public', 'images', 'partners');
  if (!fs.existsSync(partnersDir)) {
    return [];
  }

  const files = fs
    .readdirSync(partnersDir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  return files.map((file) => {
    const displayName = formatPartnerNameFromFilename(file);
    return {
      filename: file,
      src: `/images/partners/${file}`,
      displayName,
      alt: `${displayName} — Trusted Partner & Client of VelloreMedia in ${cityName}`,
    };
  });
}
