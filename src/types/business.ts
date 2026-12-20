export interface BusinessAddress {
  line1: string;
  line2: string;
  cityDistrict: string;
  state: string;
  country: string;
  formatted: string;
  mapsQueryUrl: string;
}

export interface BusinessConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  businessModel: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  coverage: string;
  address: BusinessAddress;
  copyright: string;
  siteUrl: string;
}

export interface NavItem {
  label: string;
  path: string;
}
