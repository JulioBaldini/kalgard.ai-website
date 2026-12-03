// Partners shown in the marquee under the hero, in display order. A
// partner without a logo file is shown by its name, set as a wordmark.
//
// Logos are rendered in monochrome white on bedrock:
// - 'silhouette': transparent background (SVG or PNG); every visible pixel
//   becomes white;
// - 'knockout': opaque white background (JPG); colours are inverted to
//   greys and the background drops out.
//
// 'emblem' marks a near-square logo (crest above a wordmark): it is set
// taller than a wide logo so its lettering stays readable.

export type Partner = {
  name: string
  logo?: { src: string; width: number; height: number; mode: 'silhouette' | 'knockout'; emblem?: boolean }
}

export const PARTNERS: Partner[] = [
  {
    name: 'Armée de Terre',
    logo: { src: '/logos/partners/armee-de-terre.png', width: 310, height: 240, mode: 'silhouette', emblem: true },
  },
  {
    name: "Armée de l'Air et de l'Espace",
    logo: { src: '/logos/partners/armee-de-l-air-et-de-l-espace.png', width: 330, height: 240, mode: 'silhouette', emblem: true },
  },
  {
    name: 'Marine Nationale',
    logo: { src: '/logos/partners/marine-nationale.png', width: 180, height: 240, mode: 'silhouette', emblem: true },
  },
  {
    name: 'AMIAD',
    logo: { src: '/logos/partners/amiad.png', width: 282, height: 240, mode: 'silhouette', emblem: true },
  },
  {
    name: 'Inria',
    logo: { src: '/logos/partners/RF-Inria_Logo_RVB.jpg', width: 800, height: 286, mode: 'knockout' },
  },
]
