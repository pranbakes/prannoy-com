import { readFile } from "node:fs/promises";
import path from "node:path";
import { imageSize, type ImageSize } from "./image-size";

/** Size of an image under public/, or null if it is missing or unreadable. */
export async function localImageSize(src: string): Promise<ImageSize | null> {
  try {
    const file = path.join(process.cwd(), "public", src);
    return imageSize(new Uint8Array(await readFile(file)));
  } catch {
    return null;
  }
}
