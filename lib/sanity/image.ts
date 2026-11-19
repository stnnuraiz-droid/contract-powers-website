import createImageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";

import type { SanityImage } from "@/types/sanity";

/*
 * Built from the two public env values only — deliberately NOT from ./client —
 * so importing urlFor never pulls the Sanity client into a browser bundle.
 */
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

export function urlFor(source: Image) {
  if (!builder) {
    throw new Error("Sanity client not configured");
  }
  return builder.image(source);
}

/**
 * Photographs: request a JPEG at a fixed quality from the Sanity CDN, so
 * next/image (the Vercel optimizer) starts from a small source instead of
 * the uploaded original (often a multi-MB PNG). With a height the image is
 * cropped to that box, honouring the editor's hotspot/crop.
 */
export function photoUrl(source: Image, width: number, height?: number): string {
  const sized = urlFor(source).width(width).format("jpg").quality(85);
  return (height ? sized.height(height).fit("crop") : sized).url();
}

/**
 * Logos rendered `unoptimized`: raster logos are resized on the Sanity CDN to
 * about 2× their display width; SVG logos are served untouched.
 */
export function logoUrl(source: Image, width: number): string {
  const asset = source.asset as { _id?: string; _ref?: string } | undefined;
  const id = asset?._id ?? asset?._ref ?? "";
  return id.endsWith("-svg") ? urlFor(source).url() : urlFor(source).width(width).url();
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
