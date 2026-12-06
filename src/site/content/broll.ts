/** Supporting photos from Ryan's media folder, resized and stripped of camera data. */
const dir = "/images/broll";

export const broll = {
  team: [`${dir}/XX44726.jpg`, `${dir}/XX45135.jpg`, `${dir}/XX44940.jpg`],
  meeting: `${dir}/CC33924.jpg`,
  office: [`${dir}/XX44904.jpg`, `${dir}/XX45004.jpg`],
  deskLaugh: `${dir}/desk-laugh.jpg`,
  speaking: `${dir}/speaking.jpg`,
  candid: `${dir}/candid.jpg`,
  sunset: `${dir}/sunset.jpg`,
} as const;
