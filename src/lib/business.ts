// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  /** Primary brand color used for icon backgrounds and OG accents */
  accent: string;
  /** Foreground text/glyph color on the brand background */
  onAccent: string;
  /** Page background for OG cards */
  bg: string;
  /** Primary text on OG cards */
  ink: string;
  /** Secondary text on OG cards */
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Milkwood",
  tagline: "A postpartum doula collective for the first forty days.",
  email: "hello@milkwood.palmstreetweb.design",
  phone: "(617) 555-0193",
  address: "31 Garden Lane, Cambridge, MA 02138",
  url: "https://milkwood.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/milkwood.collective" },
    { name: "Substack", href: "https://milkwood.substack.com" },
    { name: "Email", href: "mailto:hello@milkwood.palmstreetweb.design" },
  ],
  brand: {
    accent: "#D97D6A",
    onAccent: "#FFF6EC",
    bg: "#FFF6EC",
    ink: "#3A2924",
    inkMuted: "#7A6056",
  },
};
