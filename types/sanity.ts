export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  /** Projected alongside `hotspot`; @sanity/image-url needs both to honour the editor's framing. */
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  [key: string]: unknown;
}

export interface SanitySlug {
  _type: "slug";
  current: string;
}

export interface SanityReference {
  _type: "reference";
  _ref: string;
}

export interface SanityDocument {
  _id: string;
  _type: string;
  _createdAt: string;
  _updatedAt: string;
  _rev: string;
}

/** A link as edited in the Studio (label + destination). */
export interface SanityLink {
  _key: string;
  label?: string;
  url?: string;
  openInNewTab?: boolean;
}
