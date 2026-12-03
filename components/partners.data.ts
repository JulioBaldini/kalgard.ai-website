// Partners shown in the marquee under the hero. Add one only once the
// partner has agreed to appear on the site; no name or logo goes here
// otherwise. A partner without a logo file is shown by its name.

export type Partner = {
  name: string
  logo?: { src: string; width: number; height: number }
}

export const PARTNERS: Partner[] = [
  {
    name: 'Inria',
    // official République française + Inria lock-up: shown as supplied,
    // never recoloured
    logo: { src: '/logos/partners/RF-Inria_Logo_RVB.jpg', width: 800, height: 286 },
  },
]
