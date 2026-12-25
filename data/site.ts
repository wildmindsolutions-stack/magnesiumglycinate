import type { Site } from '@/lib/types';

// Settings for magnesiumglycinates.com. This file only chooses headings, layout and which products to show.
// Every fact on the site (specifications, descriptions, features, company details) comes from
// lib/catalog.ts and lib/company.ts, which are copied from adityachemicals.in. Don't add claims here.
const site: Site = {
  key: 'magnesiumglycinate',
  domain: 'magnesiumglycinates.com',
  wordmark: ['Magnesium', 'Glycinate'],
  name: 'Magnesium Glycinate',
  tagline: 'Magnesium Bis Glycinate · Aditya Chemicals',
  keywords: ['magnesium glycinate', 'magnesium bisglycinate', 'magnesium bis glycinate', 'magnesium glycinate bulk', 'magnesium bisglycinate bulk', 'magnesium glycinate supplier', 'magnesium glycinate manufacturer', 'CAS 14783-68-7', 'magnesium citrate', 'magnesium malate', 'magnesium taurate'],
  market: 'global',
  nav: [
    { label: 'Magnesium Glycinate', href: '/products/magnesium-bisglycinate/' },
    { label: 'Specification', href: '/#specification' },
    { label: 'Products', href: '/products/' },
    { label: 'Quality', href: '/quality/' },
    { label: 'About', href: '/about/' },
  ],
  products: ['magnesium-bisglycinate', 'magnesium-citrate', 'magnesium-malate', 'magnesium-taurate', 'magnesium-orotate'],
  owns: ['magnesium-bisglycinate'],
  productsTitle: 'Magnesium compounds',
  home: {
    metaTitle: 'Magnesium Glycinate (Bisglycinate) Manufacturer & Bulk Supplier | CAS 14783-68-7',
    heroTitle: 'Magnesium Bis Glycinate manufacturer and bulk supplier',
    heroHighlight: 'Magnesium Bis Glycinate',
    focus: 'product',
    photos: { intro: '/img/scenes/plant.jpg', features: '/img/scenes/banner-minerals.jpg' },
  },
};

export default site;
