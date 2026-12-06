// Central registry of outbound retailer links.
// These are plain retailer URLs today. The day affiliate approvals land
// (CJ / Skimlinks / AWIN), swap the `url` values here and every
// <AffLink> across the site updates at once.

export interface RetailerLink {
  name: string;
  /** Outbound link used by <AffLink>. Replace with tracking URL when approved. */
  url: string;
  /** The brand's own site, for "official size chart" anchor links. */
  officialSiteUrl: string;
  /**
   * Whether we have an affiliate relationship with this retailer.
   *
   * Required, not optional: a brand with no program must be a deliberate
   * declaration, not an omission. When false, <AffLink> renders a plain
   * untracked anchor — no `sponsored` token, no `data-aff` hook, and no
   * tracking parameters are ever constructed for the brand.
   */
  affiliate: boolean;
}

export const affiliateLinks: Record<string, RetailerLink> = {
  uniqlo: {
    name: 'Uniqlo',
    url: 'https://www.uniqlo.com/',
    officialSiteUrl: 'https://www.uniqlo.com/',
    affiliate: true,
  },
  levis: {
    name: "Levi's",
    url: 'https://www.levi.com/',
    officialSiteUrl: 'https://www.levi.com/',
    affiliate: true,
  },
  adidas: {
    name: 'Adidas',
    url: 'https://www.adidas.com/',
    officialSiteUrl: 'https://www.adidas.com/',
    affiliate: true,
  },
  // Gap Inc. brands (Gap, Old Navy, Banana Republic, Athleta): declined
  // together through Impact brand-direct, so all four are deliberately
  // false and <AffLink> emits plain untracked anchors. A live `sponsored`
  // token with no relationship is a false disclosure — do not flip any of
  // these without an actual approval.
  gap: {
    name: 'Gap',
    url: 'https://www.gap.com/',
    officialSiteUrl: 'https://www.gap.com/',
    affiliate: false,
  },
  oldnavy: {
    name: 'Old Navy',
    url: 'https://oldnavy.gap.com/',
    officialSiteUrl: 'https://oldnavy.gap.com/',
    affiliate: false,
  },
  bananarepublic: {
    name: 'Banana Republic',
    url: 'https://bananarepublic.gap.com/',
    officialSiteUrl: 'https://bananarepublic.gap.com/',
    affiliate: false,
  },
  athleta: {
    name: 'Athleta',
    url: 'https://athleta.gap.com/',
    officialSiteUrl: 'https://athleta.gap.com/',
    affiliate: false,
  },
  shein: {
    name: 'Shein',
    url: 'https://www.shein.com/',
    officialSiteUrl: 'https://www.shein.com/',
    affiliate: true,
  },
  lululemon: {
    name: 'Lululemon',
    url: 'https://shop.lululemon.com/',
    officialSiteUrl: 'https://shop.lululemon.com/',
    affiliate: true,
  },
  mango: {
    name: 'Mango',
    url: 'https://shop.mango.com/',
    officialSiteUrl: 'https://shop.mango.com/',
    affiliate: true,
  },
  victoriassecret: {
    name: "Victoria's Secret",
    url: 'https://www.victoriassecret.com/us/',
    officialSiteUrl: 'https://www.victoriassecret.com/us/',
    affiliate: false,
  },
  arcteryx: {
    name: "Arc'teryx",
    url: 'https://arcteryx.com/us/en/',
    officialSiteUrl: 'https://arcteryx.com/us/en/',
    affiliate: false,
  },
  agolde: {
    name: 'AGOLDE',
    url: 'https://agolde.com/',
    officialSiteUrl: 'https://agolde.com/',
    affiliate: false,
  },
  theory: {
    name: 'Theory',
    url: 'https://www.theory.com/',
    officialSiteUrl: 'https://www.theory.com/',
    affiliate: false,
  },
  thenorthface: {
    name: 'The North Face',
    url: 'https://www.thenorthface.com/',
    officialSiteUrl: 'https://www.thenorthface.com/',
    affiliate: false,
  },
  patagonia: {
    name: 'Patagonia',
    url: 'https://www.patagonia.com/',
    officialSiteUrl: 'https://www.patagonia.com/',
    affiliate: false,
  },
  reformation: {
    name: 'Reformation',
    url: 'https://www.thereformation.com/',
    officialSiteUrl: 'https://www.thereformation.com/',
    affiliate: false,
  },
  fabletics: {
    name: 'Fabletics',
    url: 'https://www.fabletics.com/',
    officialSiteUrl: 'https://www.fabletics.com/',
    affiliate: false,
  },
  hawesandcurtis: {
    name: 'Hawes & Curtis',
    url: 'https://www.hawesandcurtis.com/',
    officialSiteUrl: 'https://www.hawesandcurtis.com/',
    affiliate: false,
  },
  tmlewin: {
    name: 'T.M. Lewin',
    url: 'https://www.tmlewin.co.uk/',
    officialSiteUrl: 'https://www.tmlewin.co.uk/',
    affiliate: false,
  },
  asos: {
    name: 'ASOS',
    url: 'https://www.asos.com/',
    officialSiteUrl: 'https://www.asos.com/',
    affiliate: true,
  },
  hm: {
    name: 'H&M',
    url: 'https://www2.hm.com/',
    officialSiteUrl: 'https://www2.hm.com/',
    affiliate: true,
  },
  nike: {
    name: 'Nike',
    url: 'https://www.nike.com/',
    officialSiteUrl: 'https://www.nike.com/',
    affiliate: true,
  },
  zara: {
    name: 'Zara',
    url: 'https://www.zara.com/',
    officialSiteUrl: 'https://www.zara.com/',
    affiliate: true,
  },
  // No US affiliate program. Deliberately false so <AffLink> emits a plain
  // untracked anchor — do not flip this without an actual approval.
  skechers: {
    name: 'Skechers',
    url: 'https://www.skechers.com/',
    officialSiteUrl: 'https://www.skechers.com/',
    affiliate: false,
  },
};
