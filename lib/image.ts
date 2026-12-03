import sharp from "sharp";

import { DataError } from "./db";

/**
 * The pictures are shrunk before they are stored.
 *
 * A phone photo is 3-5MB and 4000px wide. Nobody on a phone in Wakiso
 * needs that, and the browser was downloading the whole thing to draw it
 * in a 300px slot. Every picture is therefore turned into a WebP that is
 * at most `maxWidth` wide, which takes a 400KB JPEG down to roughly 60KB.
 */

/** A listing photo is shown at most 1600px wide. */
export const PHOTO_MAX_WIDTH = 1600;

/** The banner is full width on a desktop screen, so it gets a little more. */
export const BANNER_MAX_WIDTH = 1920;

export type OptimisedImage = {
  /** The bytes to upload. */
  data: Buffer;
  /** Always "image/webp" -- the bucket accepts it. */
  contentType: "image/webp";
  /** The extension the file must be given. */
  extension: "webp";
};

/**
 * Turn an uploaded picture into a WebP that is no wider than `maxWidth`.
 *
 * The photo is also rotated according to its EXIF orientation, which a
 * browser would otherwise apply on its own -- doing it here means the
 * stored file is already the right way up.
 *
 * If the file cannot be read as an image the upload is refused rather than
 * stored broken.
 */
export async function optimiseImage(
  file: File,
  maxWidth: number,
  quality: number,
): Promise<OptimisedImage> {
  try {
    const input = Buffer.from(await file.arrayBuffer());

    const data = await sharp(input)
      .rotate()
      .resize({
        width: maxWidth,
        withoutEnlargement: true,
      })
      .webp({ quality })
      .toBuffer();

    return { data, contentType: "image/webp", extension: "webp" };
  } catch {
    throw new DataError(
      "That file could not be read as a picture. Please try another one.",
      { status: 400 },
    );
  }
}
