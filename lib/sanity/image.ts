import createImageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";

import type { SanityImage } from "@/types/sanity";

import { client } from "./client";

const builder = client
  ? createImageUrlBuilder({
      projectId: client.config().projectId ?? "",
      dataset: client.config().dataset ?? "production",
    })
  : null;

export function urlFor(source: Image) {
  if (!builder) {
    throw new Error("Sanity client not configured");
  }
  return builder.image(source);
}

/** Sanity asset ids carry their pixel size: `image-<hash>-1254x836-png`. */
const ASSET_ID_DIMENSIONS = /-(\d+)x(\d+)-[a-z]+$/i;

interface DereferencedAsset {
  _id?: string;
  _ref?: string;
  metadata?: {
    dimensions?: { aspectRatio?: number; width?: number; height?: number };
  };
}

/**
 * The image's true width ÷ height, so a frame can take the shape of the
 * picture inside it. Two sources, because `metadata` only arrives when the
 * query dereferences the asset (`asset->`); otherwise the id still encodes
 * the dimensions.
 */
export function getImageAspectRatio(image: SanityImage | undefined): number | undefined {
  const asset = image?.asset as DereferencedAsset | undefined;
  if (!asset) return undefined;

  const ratio = asset.metadata?.dimensions?.aspectRatio;
  if (typeof ratio === "number" && ratio > 0) return ratio;

  const { width, height } = asset.metadata?.dimensions ?? {};
  if (width && height) return width / height;

  const match = (asset._id ?? asset._ref ?? "").match(ASSET_ID_DIMENSIONS);
  if (!match) return undefined;

  const parsedWidth = Number(match[1]);
  const parsedHeight = Number(match[2]);
  if (!parsedWidth || !parsedHeight) return undefined;

  return parsedWidth / parsedHeight;
}
