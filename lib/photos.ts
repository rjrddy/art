import fs from "node:fs";
import path from "node:path";
import sizeOf from "image-size";

export type Photo = {
  src: string;
  width: number;
  height: number;
  name: string;
};

const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");

export function getPhotos(): Photo[] {
  const files = fs
    .readdirSync(PHOTOS_DIR)
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
    .filter((f) => !f.startsWith("."));

  return files
    .map((file) => {
      const filePath = path.join(PHOTOS_DIR, file);
      const buf = fs.readFileSync(filePath);
      const { width = 1600, height = 1200 } = sizeOf(buf);
      return {
        src: `/photos/${file}`,
        width,
        height,
        name: file.replace(/\.[^.]+$/, ""),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
