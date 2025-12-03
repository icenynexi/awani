// =============================================================================
// AWANI COLLECTIONS PAGE CONTENT
// =============================================================================
// Our curated collections of luxury alpaca wool clothing

import type { ContentComponent } from '@/types';

export const servicesPageComponents: ContentComponent[] = [
  {
    id: 'storybook-hero-collections',
    type: 'storybook-hero',
    title: 'Awani Collections',
    content: 'Explore our luxury alpaca wool collections',
    fullWidth: true,
    metadata: {
      pages: [
        {
          id: 'collections-overview',
          type: 'card',
          title: 'Our Collections',
          content: 'Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans using pure alpaca wool from the Sacred Valley. Untreated, undyed, and biodegradable.',
          metadata: {
            columns: 3,
            cards: [
              {
                title: 'Ponchos',
                subtitle: 'Handcrafted in Peru',
                content: 'Beautiful ponchos in pure Peruvian alpaca wool. Each piece is unique, with natural variations that tell the story of the fiber and the artisan who wove it. Available in various styles and natural colors.',
                image: '/images/top2.jpg',
              },
              {
                title: 'Kimono Garments',
                subtitle: 'Rare Shalina Weavings',
                content: 'Exceptional kimono pieces featuring rare shalina weavings. Each is entirely unique, showcasing traditional Peruvian weaving techniques passed down through generations. These are collector pieces.',
                image: '/images/front1-black.jpg',
              },
              {
                title: 'Pants',
                subtitle: 'Limited Sizes Available',
                content: 'Handcrafted alpaca wool pants in three styles. Unfortunately, these pants only come in approximately medium size (waist 28-31). Each pair is one-of-a-kind, crafted with the same reverence for natural materials.',
                image: '/images/pants3.jpg',
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'pricing',
          type: 'pricing',
          title: 'Catalog',
          content: 'Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans using pure alpaca wool from the Sacred Valley. Custom made to order, delivered within 2-4 weeks.',
          metadata: {
            columns: 2,
            pricing: [
              {
                name: 'Poncho',
                montageImage: '/images/ponchos.jpg',
                description: 'Handcrafted ponchos in pure Peruvian alpaca wool. Each piece is unique, with natural variations that tell the story of the fiber and the artisan who wove it. Available in various styles and natural colors.',
                sizes: ['One Size'],
                features: [
                  'Pure alpaca, zero synthetics',
                  'Handcrafted in Sacred Valley',
                  'One-of-a-kind pieces',
                  'Untreated and undyed',
                  'Biodegradable by design',
                  'Natural color variations'
                ],
                products: [
                  {
                    image: '/images/poncho1.jpg',
                    price: '$198'
                  },
                  {
                    image: '/images/poncho2.jpg',
                    price: '$155'
                  },
                  {
                    image: '/images/poncho3.jpg',
                    price: '$198'
                  },
                  {
                    image: '/images/poncho4.jpg',
                    price: '$198'
                  }
                ],
                button: {
                  label: 'Buy Now',
                  variant: 'primary',
                  action: 'internal',
                  url: '/about#contact-form'
                },
                popular: true
              },
              {
                name: 'Kimono',
                montageImage: '/images/kimonos.jpg',
                description: 'Exceptional kimono pieces featuring rare shalina weavings. Each is entirely unique, showcasing traditional Peruvian weaving techniques passed down through generations. These are collector pieces.',
                sizes: ['One Size'],
                features: [
                  'Rare shalina weavings',
                  'Entirely one-of-a-kind',
                  'Traditional techniques',
                  'Sacred Valley craftsmanship',
                  'Limited availability',
                  'Contact for details'
                ],
                products: [
                  {
                    image: '/images/kimono1.jpg',
                    price: '$240'
                  },
                  {
                    image: '/images/kimono2.jpg',
                    price: '$240'
                  },
                  {
                    image: '/images/kimono3.jpg',
                    price: '$240'
                  },
                  {
                    image: '/images/kimono4.jpg',
                    price: '$240'
                  }
                ],
                button: {
                  label: 'Buy Now',
                  variant: 'primary',
                  action: 'internal',
                  url: '/about#contact-form'
                },
                popular: false
              },
              {
                name: 'Pants',
                montageImage: '/images/pants.jpg',
                description: 'Handcrafted alpaca wool pants in three styles. Unfortunately, these pants only come in approximately medium size (waist 28-31). Each pair is one-of-a-kind, crafted with the same reverence for natural materials.',
                sizes: ['Medium (Waist 28-31)'],
                features: [
                  'Three styles available',
                  'Pure alpaca wool',
                  'Handcrafted in Peru',
                  'Limited sizes (waist 28-31)',
                  'One-of-a-kind',
                  'Contact for availability'
                ],
                products: [
                  {
                    image: '/images/pants1.jpg',
                    price: '$120'
                  },
                  {
                    image: '/images/pants2.jpg',
                    price: '$120'
                  },
                  {
                    image: '/images/pants3.jpg',
                    price: '$120'
                  },
                  {
                    image: '/images/pants4.jpg',
                    price: '$120'
                  }
                ],
                button: {
                  label: 'Buy Now',
                  variant: 'primary',
                  action: 'internal',
                  url: '/about#contact-form'
                },
                popular: false
              },
              {
                name: 'Leather',
                montageImage: '/images/leathers.jpg',
                description: 'Beautiful hand-stitched leatherwork by a local Peruvian artisan. Holsters and bags that carry the same reverence for natural materials and traditional craftsmanship. Various styles available.',
                sizes: ['One Size'],
                features: [
                  'Hand-stitched leather',
                  'Local Peruvian artisan',
                  'Traditional craftsmanship',
                  'Various styles available',
                  'Contact for pictures',
                  'Supporting local craft'
                ],
                products: [
                  {
                    image: '/images/leather-front.jpg',
                    price: '$330'
                  },
                  {
                    image: '/images/leather-front2.jpg',
                    price: '$330'
                  },
                  {
                    image: '/images/leather-front-brown.jpg',
                    price: '$330'
                  },
                  {
                    image: '/images/leather-back-brown.jpg',
                    price: '$380'
                  }
                ],
                button: {
                  label: 'Buy Now',
                  variant: 'primary',
                  action: 'internal',
                  url: '/about#contact-form'
                },
                popular: false
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'care-instructions',
          type: 'text',
          title: 'Care Instructions',
          content: `
      <div style="background: rgb(97 64 10 / 10%); border: 2px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; margin: 2rem 0; border-radius: 8px;">
        <h4 style="color: #8b5a3c; margin-bottom: 1rem;">⚠️ Critical: Hand Wash Only</h4>
        <p style="font-weight: 600; margin-bottom: 0.5rem;">IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE...THEY WILL BE RUINED.</p>
        <p>These pieces require gentle, hand-wash care. They are living materials that respond to how you treat them.</p>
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
            maxWidth: 900
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'faq',
          type: 'faq',
          title: 'Frequently Asked Questions',
          content: 'Common questions about Awani garments, care, and ordering.',
          metadata: {
            faqs: [
              {
                question: 'What makes Awani garments special?',
                answer: 'Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans in the Sacred Valley using pure alpaca wool. They are untreated, undyed, and biodegradable. Pure alpaca, zero synthetics.'
              },
              {
                question: 'Why are the pieces one-of-a-kind?',
                answer: 'Natural variations in the alpaca fiber, combined with traditional hand-weaving techniques and each artisan\'s individual touch, ensure that no two pieces are exactly alike. This is especially true for our kimono garments with rare shalina weavings.'
              },
              {
                question: 'Can I wash these in a washing machine?',
                answer: 'No. IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE, THEY WILL BE RUINED. These pieces require gentle hand-washing only. Alpaca\'s natural properties mean they rarely need washing—just airing out between wears.'
              },
              {
                question: 'What sizes are available?',
                answer: 'Ponchos and kimono garments come in various sizes. Pants are available in approximately medium size (waist 28-31). Custom sizing available for made-to-order pieces.'
              },
              {
                question: 'How long does delivery take?',
                answer: 'Your custom piece will be delivered within 2-4 weeks of purchase. Each garment is made to order by artisans in the Sacred Valley.'
              },
              {
                question: 'What is shalina weaving?',
                answer: 'Shalina is a rare traditional Peruvian weaving technique. Our kimono garments featuring shalina weavings are collector pieces, each entirely unique and showcasing generations of weaving knowledge.'
              },
              {
                question: 'Are new pieces available after the first batch?',
                answer: 'Yes, new pieces will be made to order after the first batch. This ensures each garment is created with intention, connecting you directly to the artisans who craft it.'
              },
              {
                question: 'What about the leather accessories?',
                answer: 'There is a local Peruvian woman who makes beautiful hand-stitched leatherwork—holsters and bags. She has many more pieces available. Contact me and I\'ll share more pictures.'
              },
              {
                question: 'Why are these garments biodegradable?',
                answer: 'Because they are pure alpaca wool with zero synthetics, untreated and undyed, these garments will naturally return to the soil when their journey is complete—just as we do. This is part of honoring the land they came from.'
              },
              {
                question: 'How do I care for my Awani piece?',
                answer: 'As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time. Hand wash only, air dry, and let them rest between wears. They\'ll continue walking beside you for years.'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'cta-services',
          type: 'cta',
          title: 'Custom Made to Order',
          content: 'Each piece is custom made to order and delivered within 2-4 weeks. Handcrafted by Peruvian artisans using pure alpaca wool from the Sacred Valley.',
          metadata: {
            buttons: [
              {
                label: 'Shop Collections',
                variant: 'primary',
                size: 'lg',
                action: 'internal',
                url: '/collections#pricing'
              },
              {
                label: 'Learn More',
                variant: 'secondary',
                size: 'lg',
                action: 'internal',
                url: '/about#about-story'
              }
            ],
            backgroundImage: '/images/back1.jpg',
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
