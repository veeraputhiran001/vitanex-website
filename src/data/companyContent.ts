export interface ValueHighlightItem {
  title: string;
  description: string;
  iconKey: 'network' | 'quality' | 'flexible' | 'coordination';
}

export interface WhyVitanexPillar {
  id: string;
  title: string;
  shortDescription: string;
  editorialDescription: string;
  iconKey:
    | 'sourcing'
    | 'product'
    | 'quality'
    | 'flexible'
    | 'coordination'
    | 'relationships';
}

export interface SupplyStep {
  step: number;
  title: string;
  description: string;
}

export interface IndustrySegment {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  imageUrl: string;
  imageAlt: string;
}

export const VALUE_HIGHLIGHTS: readonly ValueHighlightItem[] = [
  {
    title: 'Manufacturing Network',
    description: 'Sourcing relationships in Chatrapatti.',
    iconKey: 'network',
  },
  {
    title: 'Quality-Focused Sourcing',
    description: 'Agreed product specification checks.',
    iconKey: 'quality',
  },
  {
    title: 'Flexible Order Requirements',
    description: 'Multiple sizes and product requirements.',
    iconKey: 'flexible',
  },
  {
    title: 'Supply Coordination',
    description: 'Packing and dispatch coordination.',
    iconKey: 'coordination',
  },
] as const;

export const WHY_VITANEX_PILLARS: readonly WhyVitanexPillar[] = [
  {
    id: 'manufacturing-network',
    title: 'Reliable Sourcing',
    shortDescription:
      'Direct relationships with vetted manufacturing partners rooted in Chatrapatti.',
    editorialDescription:
      'Our presence within Chatrapatti’s medical bandage manufacturing ecosystem allows us to connect buyers with dependable production partners aligned to specific grade and volume expectations.',
    iconKey: 'sourcing',
  },
  {
    id: 'product-understanding',
    title: 'Product Understanding',
    shortDescription:
      'Practical familiarity with bandage widths, weights, thread characteristics, and grades.',
    editorialDescription:
      'We evaluate requirements in practical trade terms—width tolerances, stretched length expectations, roll weight, and finish—so buyers receive clear specification alignment before dispatch.',
    iconKey: 'product',
  },
  {
    id: 'quality-focused-checks',
    title: 'Quality-Focused Checks',
    shortDescription:
      'Structured specification verification prior to packing and dispatch.',
    editorialDescription:
      'Every order is coordinated against agreed buyer specifications. We focus on pre-dispatch visual and physical checks rather than unverified claims.',
    iconKey: 'quality',
  },
  {
    id: 'flexible-requirements',
    title: 'Flexible Requirements',
    shortDescription:
      'Adaptable across Economy, Standard, and specification-based requirements.',
    editorialDescription:
      'Whether supplying regional wholesalers seeking standard bulk cartons or hospitals requiring specific widths and packaging preferences, we structure quotes around your exact operational needs.',
    iconKey: 'flexible',
  },
  {
    id: 'order-coordination',
    title: 'Order Coordination',
    shortDescription:
      'Single-point coordination from enquiry and sourcing through packing and dispatch.',
    editorialDescription:
      'Healthcare procurement teams shouldn’t have to chase fragmented suppliers. VITANEX manages supplier alignment, batch packing checks, and dispatch timelines through one point of contact.',
    iconKey: 'coordination',
  },
  {
    id: 'customer-relationships',
    title: 'Customer Relationships',
    shortDescription:
      'Transparent communication built for long-term B2B supply continuity.',
    editorialDescription:
      'We prioritize honest timelines, clear commercial terms, and responsive follow-up so distributors and institutional buyers can build dependable recurring supply.',
    iconKey: 'relationships',
  },
] as const;

export const SUPPLY_PROCESS_STEPS: readonly SupplyStep[] = [
  {
    step: 1,
    title: 'Enquiry',
    description: 'Share required widths, grade, length, and monthly volume.',
  },
  {
    step: 2,
    title: 'Quotation',
    description: 'Receive commercial terms aligned to your specifications.',
  },
  {
    step: 3,
    title: 'Product Sourcing',
    description: 'Order aligned with selected manufacturing partners.',
  },
  {
    step: 4,
    title: 'Quality Inspection',
    description: 'Agreed physical and visual specification checks.',
  },
  {
    step: 5,
    title: 'Packing',
    description: 'Packed per agreed bulk or institutional packaging format.',
  },
  {
    step: 6,
    title: 'Dispatch',
    description: 'Coordinated dispatch to your destination across India.',
  },
] as const;

export const INDUSTRIES_WE_SERVE: readonly IndustrySegment[] = [
  {
    id: 'distributors-wholesalers',
    title: 'Distributors & Wholesalers',
    shortDescription:
      'Wholesale supply coordination for distributors looking for dependable product sourcing.',
    detailedDescription:
      'Wholesale supply coordination for surgical distributors and medical wholesalers seeking consistent cotton roller bandage availability across multiple widths and grades.',
    imageUrl: '/images/industry-distributors.jpg',
    imageAlt: 'Organized medical supply distribution warehouse with stacked cartons',
  },
  {
    id: 'hospitals',
    title: 'Hospitals',
    shortDescription:
      'Product supply support based on institutional requirements and applicable specifications.',
    detailedDescription:
      'Reliable institutional supply coordination supporting hospital procurement teams with specification-aligned cotton roller bandages and clear packing standards.',
    imageUrl: '/images/industry-hospitals.jpg',
    imageAlt: 'Clean hospital medical supply room with organized wound care dressings',
  },
  {
    id: 'clinics-nursing-homes',
    title: 'Clinics & Nursing Homes',
    shortDescription:
      'Healthcare essentials for regular procurement requirements.',
    detailedDescription:
      'Dependable regular supply of essential non-sterile cotton roller bandages tailored for outpatient clinics, nursing homes, and private healthcare centres.',
    imageUrl: '/images/industry-clinics.jpg',
    imageAlt: 'Modern clinic treatment room with tidy healthcare supplies',
  },
  {
    id: 'medical-retailers',
    title: 'Medical Retailers',
    shortDescription:
      'Product sourcing and bulk order coordination.',
    detailedDescription:
      'Structured bulk order coordination and specification consistency for medical retail chains and regional pharmacy suppliers.',
    imageUrl: '/images/industry-retailers.jpg',
    imageAlt: 'Modern medical retail pharmacy shelving and counter',
  },
] as const;

export const QUALITY_INSPECTION_PARAMETERS: readonly string[] = [
  'Width',
  'Stretched length',
  'Roll weight',
  'Thread count',
  'Appearance and whiteness',
  'Loose threads and edges',
  'Absorbency, where specified',
  'Batch identification',
] as const;

export const QUALITY_SUPPLY_FLOW: readonly string[] = [
  'Manufacturer',
  'Sourcing',
  'Inspection',
  'Packing',
  'Dispatch',
  'Customer',
] as const;
