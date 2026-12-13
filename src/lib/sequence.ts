import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".webp", ".png", ".jpg", ".jpeg", ".avif"]);

/**
 * Extracts the first numeric token from a filename so frames like
 * `frame_00_delay-0.067s.webp` .. `frame_88_delay-0.067s.webp`
 * sort cleanly in natural sequence order.
 */
function extractFrameNumber(filename: string): number {
  const match = filename.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

/**
 * Discovers all image sequence frames located in `public/sequence/`.
 * Returns public URL paths (`/sequence/<filename>`) sorted by frame index.
 */
export function getSequenceFrames(): string[] {
  const sequenceDir = path.join(process.cwd(), "public", "sequence");

  if (!fs.existsSync(sequenceDir)) {
    return [];
  }

  try {
    const files = fs
      .readdirSync(sequenceDir)
      .filter((file) => {
        if (file.startsWith(".")) return false;
        const ext = path.extname(file).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .sort((a, b) => {
        const numDiff = extractFrameNumber(a) - extractFrameNumber(b);
        return numDiff !== 0 ? numDiff : a.localeCompare(b);
      });

    return files.map((file) => `/sequence/${file}`);
  } catch {
    return [];
  }
}
