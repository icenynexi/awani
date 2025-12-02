// =============================================================================
// AWANI - LUXURY ALPACA WOOL CLOTHING
// =============================================================================
// High-end custom clothing made from organic alpaca wool

import type { ContentComponent, NavItem } from '@/types';

// Navigation items
export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Footer links
export const footerLinks: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Shipping & Returns', href: '/documents/Shipping.pdf', external: true },
];

export const socialLinks: NavItem[] = [
  { label: 'Instagram', href: 'https://instagram.com/awani', external: true },
  { label: 'Email', href: '/contact', external: true },
];

// Homepage content components - All components wrapped in a storybook hero
export const homePageComponents: ContentComponent[] = [
  {
    id: 'storybook-hero-home',
    type: 'storybook-hero',
    title: 'Awani Story',
    content: 'Experience the story of Awani through our interactive book',
    fullWidth: true,
    metadata: {
      pages: [
        {
          id: 'hero-1',
          type: 'hero',
          title: 'Pure Alpaca. Zero Synthetics.',
          content: 'What you wear matters. Our garments leave nothing behind. Not on your skin, not in the soil. Biodegradable by design, crafted by hand in the Sacred Valley of Peru.',
          fullWidth: true,
          metadata: {
            image: '/images/hero1.jpg',
            imageCredit: 'Awani Photography',
            overlayOpacity: 0.5,
            minHeight: '90vh',
            textAlign: 'center',
            buttons: [
              {
                label: 'The Collection',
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
                url: '/about'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'collections-section',
          type: 'features',
          title: 'Belonging to the Land',
          content: 'As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time. Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans in the Sacred Valley, using only the finest Peruvian alpaca wool.',
          metadata: {
            columns: 3,
            features: [
              {
                title: 'Pure Alpaca, Zero Synthetics',
                description: 'Untreated, undyed, and biodegradable. When its journey is complete, it returns to the soil—just as we do. Our garments are made from pure Peruvian alpaca wool, with nothing artificial added.',
                icon: 'fi-ts-leaf'
              },
              {
                title: 'Handcrafted by Peruvian Artisans',
                description: 'This is a co-op project. Alpaca textiles are sourced locally and crafted by genuine Peruvian artisans in the Sacred Valley. Each piece carries the story of the hands that wove it.',
                icon: 'fi-ts-handmade'
              },
              {
                title: 'One-of-a-Kind Pieces',
                description: 'Every garment is entirely unique, especially our kimono pieces made with rare shalina weavings. Designs and styles are carefully chosen, ensuring each piece is a singular work of art.',
                icon: 'fi-ts-star'
              },
              {
                title: 'Alpaca Breathes With You',
                description: 'Thanks to its hollow, antimicrobial fibers, Awani garments resist odor, wick away moisture, and stay fresh even after repeated wear. They rarely ask to be washed—just aired out, like old friends by a fire.',
                icon: 'fi-ts-wind'
              },
              {
                title: 'Softens Over Time',
                description: 'Let them rest between wears, and they\'ll soften, reshape, and continue walking beside you. Treat your Awani piece with the same reverence you\'d give the land it came from.',
                icon: 'fi-ts-heart'
              },
              {
                title: 'Made to Order',
                description: 'After our first batch, new pieces will be made to order. This ensures each garment is created with intention and care, connecting you directly to the artisans who craft it.',
                icon: 'fi-ts-gift'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'text-1',
          type: 'text',
          title: 'AWANI',
          content: `
      <p>Awani is the Quechua word for "I Weave."</p>

      <p>Quechua is the indigenous language family that originated in central Peru—the land where our alpaca wool is born, where our artisans weave, and where each garment begins its journey.</p>

      <p>This is a co-op project. Alpaca textiles are sourced locally and crafted by Peruvian artisans in the Sacred Valley. Designs and styles are chosen with intention. Pieces are entirely one-of-a-kind, especially the kimono garments made with rare shalina weavings.</p>

      <div class="content-highlight content-highlight--info" style="margin: 2rem 0; padding: 2rem; background: rgba(184, 160, 133, 0.1); border-left: 4px solid #8b7355;">
        <h4>The Intention</h4>
        <p>The intention of this project is to facilitate the sale of beautiful, natural clothing, made by Sacred Valley Peruvians. When you wear Awani, you're not just wearing a garment—you're wearing a connection to the land, to the hands that wove it, and to a way of being that honors both beauty and the earth.</p>
      </div>

      <p>New pieces will be made to order after the first batch. There is also a local woman who makes beautiful hand-stitched leatherwork—holsters and bags that carry the same reverence for natural materials and traditional craftsmanship.</p>

      <p>This clothing is untreated, undyed, and biodegradable. When its journey is complete, it returns to the soil—just as we do. Treat it with the same reverence you'd give the land it came from.</p>
    `,
          metadata: {
            textAlign: 'left',
            maxWidth: 900,
            imagePosition: 'left',
            image: '/images/top1.jpg',
            imageAlt: 'The Story of Awani',
            imageCredit: 'Awani Photography'
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'process-showcase',
          type: 'image-showcase',
          title: 'From Fiber to Fashion',
          content: 'Witness the journey of our alpaca wool from the Andean highlands to your wardrobe. Each step of our process—from shearing to spinning, dyeing to weaving—is carried out with meticulous attention to detail and respect for traditional craftsmanship.',
          metadata: {
            backgroundImage: '/images/front-style.jpg',
            overlayOpacity: 0.6,
            buttons: [
              {
                label: 'View Collections',
                variant: 'primary',
                size: 'lg',
                action: 'internal',
                url: '/collections'
              },
              {
                label: 'Our Process',
                variant: 'secondary',
                size: 'lg',
                action: 'internal',
                url: '/about'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'video-showcase',
          type: 'text',
          title: 'Alpaca Breathes With You',
          content: `
      <p>Thanks to its hollow, antimicrobial fibers, Awani garments resist odor, wick away moisture, and stay fresh even after repeated wear.</p>
      
      <p>You'll notice: they rarely ask to be washed—just aired out, like old friends by a fire. Let them rest between wears, and they'll soften, reshape, and continue walking beside you.</p>

      <div class="content-highlight content-highlight--info" style="margin: 2rem 0; padding: 2rem; background: rgba(184, 160, 133, 0.1); border-left: 4px solid #8b7355;">
        <h4>Less Washing, More Harmony</h4>
        <p>Less washing means more harmony with your skin, your water, and our earth. Alpaca's natural properties mean your garment becomes a companion that adapts to you, rather than something that needs constant maintenance.</p>
      </div>

      <div style="background: rgb(97 64 10 / 10%); border: 2px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; margin: 2rem 0; border-radius: 8px;">
        <h4 style="color: #8b5a3c; margin-bottom: 1rem;">⚠️ Important Care Notice</h4>
        <p style="font-weight: 600; margin-bottom: 0.5rem;">IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE...THEY WILL BE RUINED.</p>
        <p>These pieces require gentle, hand-wash care. They are living materials that respond to how you treat them. Honor them, and they will honor you.</p>
      </div>
      
      <div style="text-align: center; margin-top: 2rem;">
        <a href="/collections" class="btn btn-primary" style="margin-right: 1rem;">The Collection</a>
        <a href="/about" class="btn btn-secondary">Care Guide</a>
      </div>
    `,
          metadata: {
            textAlign: 'center',
            maxWidth: 900
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'collections-preview',
          type: 'benefits',
          title: 'The Collection',
          content: 'Each piece is entirely one-of-a-kind, handcrafted in the Sacred Valley of Peru. From ponchos to kimono garments with rare shalina weavings, each carries the story of the land and the hands that created it.',
          metadata: {
            columns: 2,
            benefits: [
              {
                title: 'Ponchos',
                description: 'Handcrafted ponchos in pure Peruvian alpaca wool. Each piece is unique, with natural variations that tell the story of the fiber and the artisan who wove it.',
                icon: 'fi-ts-star',
                highlight: true,
                conditions: [
                  'Pure Alpaca Wool',
                  'Handcrafted in Peru',
                  'One-of-a-Kind',
                  'Natural Undyed Colors',
                  'Biodegradable',
                  'Made to Order Available'
                ]
              },
              {
                title: 'Kimono Garments',
                description: 'Rare shalina weavings create these exceptional kimono pieces. Each is entirely unique, featuring traditional Peruvian weaving techniques passed down through generations.',
                icon: 'fi-ts-gem',
                highlight: true,
                conditions: [
                  'Rare Shalina Weavings',
                  'Traditional Techniques',
                  'Entirely Unique',
                  'Sacred Valley Craftsmanship',
                  'Collector Pieces',
                  'Limited Availability'
                ]
              },
              {
                title: 'Leather Accessories',
                description: 'Beautiful hand-stitched leatherwork by a local Peruvian artisan. Holsters and bags that carry the same reverence for natural materials and traditional craftsmanship.',
                icon: 'fi-ts-handmade',
                highlight: true,
                conditions: [
                  'Hand-Stitched Leather',
                  'Local Artisan Made',
                  'Traditional Techniques',
                  'Holsters & Bags',
                  'Supporting Local Craft',
                  'Contact for Details'
                ]
              }
            ],
            buttons: [
              {
                label: 'View All Collections',
                variant: 'primary',
                size: 'lg',
                action: 'internal',
                url: '/collections'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'cards-1',
          type: 'card',
          title: 'Made to Order',
          content: 'After our first batch, new pieces will be made to order. This ensures each garment is created with intention, connecting you directly to the artisans in the Sacred Valley who craft it.',
          metadata: {
            columns: 3,
            cards: [
              {
                title: 'First Batch Collection',
                subtitle: 'Available Now',
                content: 'Our initial collection of ponchos, kimono garments, and accessories, each entirely one-of-a-kind. These pieces are ready to find their home with someone who values natural materials and traditional craftsmanship.',
                image: '/images/pants1.jpg',
                imageCredit: 'Awani Photography',
                button: {
                  label: 'View Collection',
                  variant: 'primary',
                  action: 'internal',
                  url: '/collections'
                }
              },
              {
                title: 'Made to Order',
                subtitle: 'After First Batch',
                content: 'New pieces will be made to order, ensuring each garment is created with intention and care. Connect directly with the process, from fiber selection to the final handcrafted details.',
                image: '/images/pants2.jpg',
                imageCredit: 'Awani Photography',
                button: {
                  label: 'Contact to Order',
                  variant: 'secondary',
                  action: 'internal',
                  url: '/contact'
                }
              },
              {
                title: 'Leather Accessories',
                subtitle: 'Hand-Stitched Craft',
                content: 'A local Peruvian woman creates beautiful hand-stitched leatherwork—holsters and bags that carry the same reverence for natural materials. Contact us to see more pictures and learn about these unique pieces.',
                image: '/images/leather-front.jpg',
                imageCredit: 'Awani Photography',
                button: {
                  label: 'Contact for Details',
                  variant: 'secondary',
                  action: 'internal',
                  url: '/contact'
                }
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'text-2',
          type: 'text',
          title: 'How to Care for Your Awani Piece',
          content: `
      <p>As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time.</p>

      <div style="background: rgb(97 64 10 / 10%); border: 2px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; margin: 2rem 0; border-radius: 8px;">
        <h4 style="color: #8b5a3c; margin-bottom: 1rem;">⚠️ Critical: Hand Wash Only</h4>
        <p style="font-weight: 600;">IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE...THEY WILL BE RUINED.</p>
      </div>

      <h3>Washing Instructions</h3>
      <ul>
        <li><strong>Hand wash only.</strong> Fill a basin with cool to lukewarm water.</li>
        <li>Add a small amount of natural shampoo (no bleach, no softeners).</li>
        <li>Gently submerge garments. Swirl softly. Do not rub, stretch, or wring.</li>
        <li>Let soak for 3–5 minutes. Rinse gently in clean water.</li>
      </ul>

      <h3>Drying Instructions</h3>
      <ul>
        <li>Gently press excess water out (do not twist).</li>
        <li>Lay flat on a towel in shaded, ventilated space.</li>
        <li>Let air dry fully. Avoid direct sun.</li>
      </ul>

      <div class="content-highlight content-highlight--info" style="margin: 2rem 0; padding: 2rem; background: rgba(184, 160, 133, 0.1); border-left: 4px solid #8b7355;">
        <h4>Remember</h4>
        <p>Alpaca breathes with you. These garments rarely ask to be washed—just aired out, like old friends by a fire. Let them rest between wears, and they'll soften, reshape, and continue walking beside you.</p>
      </div>
    `,
          metadata: {
            textAlign: 'left',
            maxWidth: 800
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'cta-1',
          type: 'hero',
          title: 'Contact Me to Pay and Reserve',
          content: 'I\'ll be in the USA in mid-September and will deliver accordingly. Each piece is waiting to find its home with someone who values natural materials, traditional craftsmanship, and the connection between what we wear and where it comes from.',
          fullWidth: true,
          metadata: {
            image: '/images/top2.jpg',
            overlayOpacity: 0.6,
            minHeight: '92vh',
            imageCredit: 'Awani Photography',
            buttons: [
              {
                label: 'The Collection',
                variant: 'primary',
                size: 'lg',
                action: 'internal',
                url: '/collections'
              },
              {
                label: 'Contact Me',
                variant: 'secondary',
                size: 'lg',
                action: 'internal',
                url: '/contact'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
