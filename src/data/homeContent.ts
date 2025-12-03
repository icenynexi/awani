// =============================================================================
// AWANI - LUXURY ALPACA WOOL CLOTHING
// =============================================================================
// High-end custom clothing made from organic alpaca wool

import type { ContentComponent, NavItem } from '@/types';

// Navigation items
export const navItems: NavItem[] = [
  { label: 'Our Story', href: '/about' },
  { label: 'Collections', href: '/collections' },
];

// Footer links
export const footerLinks: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Shipping & Returns', href: '/terms#shipping', external: true },
];

export const socialLinks: NavItem[] = [
  { label: 'Instagram', href: 'https://instagram.com/awani', external: true },
  { label: 'Email', href: '/about#contact-form', external: false },
];

// Homepage content components - Simple hero only
export const homePageComponents: ContentComponent[] = [
  {
    id: 'hero-home',
    type: 'hero',
    title: 'Pure Alpaca. Zero Synthetics.',
    content: 'What you wear matters. Our garments leave nothing behind. Not on your skin, not in the soil. Biodegradable by design, crafted by hand in the Sacred Valley of Peru.',
    fullWidth: true,
    metadata: {
      image: '/images/hero1.jpg',
      overlayOpacity: 0.5,
      logo: '/images/logo.png',
      showLogo: true,
      minHeight: '90vh',
      textAlign: 'center',
      buttons: [
        {
          label: 'Shop Collections',
          variant: 'primary',
          size: 'lg',
          action: 'internal',
          url: '/collections'
        },
        {
          label: 'Our Story',
          variant: 'secondary',
          size: 'lg',
          action: 'internal',
          url: '/about#about-story'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
