/**
 * Supporting photos from Ryan's media folder, grouped by the sets he made
 * (Website Mockups/media). Each spot on the site uses one set, so the photos
 * shown together come from the same moment. Resized and stripped of metadata.
 */
const dir = "/images/broll";

export const broll = {
  /** Set 1: a team session in the office. */
  team: [`${dir}/XX44733.jpg`, `${dir}/XX45135.jpg`, `${dir}/XX44994.jpg`],
  /** Set 1, the rest of the session: the Work page hero. */
  workHero: [`${dir}/XX44940.jpg`, `${dir}/XX45135.jpg`],
  /** Set 2: speaking to a room. */
  speaking: [`${dir}/talk-2.jpg`, `${dir}/speaking.jpg`, `${dir}/talk-1.jpg`],
  /** Set 3: the yellow-wall office, used in the home hero. */
  office: {
    main: "/images/ryan-office-1600.jpg",
    back: `${dir}/XX45004.jpg`,
    inset: `${dir}/XX45005.jpg`,
  },
  /** Set 4: at the desk. */
  desk: [`${dir}/desk-laugh.jpg`, `${dir}/desk-type.jpg`],
  /** Set 5: a meeting. */
  meeting: `${dir}/CC33924.jpg`,
  /** Profile. */
  whiteboard: `${dir}/whiteboard.jpg`,
  candid: `${dir}/candid.jpg`,
  sunset: `${dir}/sunset.jpg`,
} as const;

/** A photo's 640 pixel wide copy, for places where it shows small. */
export const small = (src: string) => src.replace(/\.jpg$/, "-640.jpg");

/** srcset and sizes so a phone loads the small copy and a wide screen the large one. */
export const responsive = (src: string, sizes: string) => ({
  src,
  srcSet: `${small(src)} 640w, ${src} 1400w`,
  sizes,
});
