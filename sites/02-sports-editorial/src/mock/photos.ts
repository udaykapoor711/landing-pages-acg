import type { StaticImageData } from "next/image";
import A from "../../public/images/photos/A.jpg";
import B from "../../public/images/photos/B.jpg";
import C from "../../public/images/photos/C.jpg";
import D from "../../public/images/photos/D.jpg";
import E from "../../public/images/photos/E.jpg";
import F from "../../public/images/photos/F.jpg";
import H from "../../public/images/photos/H.jpg";
import I from "../../public/images/photos/I.jpg";

/**
 * Proposed photography (Unsplash License), pending ACG approval.
 * Existing venues and cities only, shown for context, never an ACG project.
 * No photos of people anywhere on the site, and none on the Jury page.
 */
export type Photo = { src: StaticImageData; place: string; credit: string };

export const PHOTOS = {
  A: { src: A, place: "Mbombela Stadium, South Africa", credit: "Sergio Martins" },
  B: { src: B, place: "Mbombela Stadium, South Africa", credit: "Sergio Martins" },
  C: { src: C, place: "Teslim Balogun Stadium, Lagos, Nigeria", credit: "Vitalis Nwenyi" },
  D: { src: D, place: "Stade Félix Éboué", credit: "Valdhy Mbemba" },
  E: { src: E, place: "Kigali Arena, Rwanda", credit: "Ifeoluwa B." },
  F: { src: F, place: "Kigali, Rwanda", credit: "Christian Rebero Twahirwa" },
  H: { src: H, place: "Lagos, Nigeria", credit: "Namnso Ukpanah" },
  I: { src: I, place: "Victoria Island, Lagos, Nigeria", credit: "Seun Idowu" },
} satisfies Record<string, Photo>;
