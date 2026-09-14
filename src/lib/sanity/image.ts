import { createImageUrlBuilder } from "@sanity/image-url";
import type { Image } from "sanity";

import { dataset, projectId } from "@/sanity/env";
import type { ImageAsset } from "@/types/wedding";

const builder = createImageUrlBuilder({ projectId, dataset });

export type SanityImageWithAlt = Image & { alt?: string };

export function urlFor(source: Image) {
  return builder.image(source);
}

export function resolveImage(
  source: SanityImageWithAlt | null | undefined,
  width = 1600
): ImageAsset | undefined {
  if (!source?.asset) return undefined;
  return {
    src: urlFor(source).width(width).fit("max").auto("format").url(),
    alt: source.alt ?? "",
  };
}
