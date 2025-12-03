// =============================================================================
// AWANI ABOUT PAGE CONTENT (COMBINED WITH CONTACT)
// =============================================================================
// Complete story of Awani, our mission, quality, and care

import type { ContentComponent } from '@/types';

export const aboutPageComponents: ContentComponent[] = [
  {
    id: 'storybook-hero-about',
    type: 'storybook-hero',
    title: 'Awani Story',
    content: 'Experience the story of Awani through our interactive book',
    fullWidth: true,
    metadata: {
      pages: [
        {
          id: 'about-story',
          type: 'text',
          title: 'AWANI',
          content: `
      <p>Awani is the Quechua word for "I Weave."</p>

      <p>Quechua is the indigenous language family that originated in central Peru—the land where our alpaca wool is born, where our artisans weave, and where each garment begins its journey.</p>

      <p>This is a co-op project. Alpaca textiles are sourced locally and crafted by Peruvian artisans in the Sacred Valley. Designs and styles are chosen with intention. Pieces are entirely one-of-a-kind, especially the kimono garments made with rare shalina weavings.</p>

      <div class="content-highlight content-highlight--info">
        <h4>The Intention</h4>
        <p>The intention of this project is to facilitate the sale of beautiful, natural clothing, made by Sacred Valley Peruvians. When you wear Awani, you're not just wearing a garment—you're wearing a connection to the land, to the hands that wove it, and to a way of being that honors both beauty and the earth.</p>
      </div>

      <p>This clothing is untreated, undyed, and biodegradable. When its journey is complete, it returns to the soil—just as we do. Treat it with the same reverence you'd give the land it came from.</p>
    `,
          metadata: {
            textAlign: 'left',
            maxWidth: 900,
            imagePosition: 'left',
            image: '/images/top1.jpg',
            imageAlt: 'The Story of Awani',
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
                title: 'Custom Made to Order',
                description: 'Each piece is custom made to order and delivered within 2-4 weeks. This ensures each garment is created with intention, connecting you directly to the artisans who craft it.',
                icon: 'fi-ts-gift'
              }
            ]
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
                url: '/collections#collections-overview'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'made-to-order',
          type: 'card',
          title: 'Made to Order',
          content: 'Each piece is custom made to order and delivered within 2-4 weeks. This ensures each garment is created with intention, connecting you directly to the artisans in the Sacred Valley who craft it.',
          metadata: {
            columns: 3,
            cards: [
              {
                title: 'First Batch Collection',
                subtitle: 'Available Now',
                content: 'Our initial collection of ponchos, kimono garments, and accessories, each entirely one-of-a-kind. These pieces are ready to find their home with someone who values natural materials and traditional craftsmanship.',
                image: '/images/pants1.jpg',
                button: {
                  label: 'View Collection',
                  variant: 'primary',
                  action: 'internal',
                  url: '/collections'
                }
              },
              {
                title: 'Custom Made to Order',
                subtitle: '2-4 Weeks Delivery',
                content: 'New pieces are custom made to order, ensuring each garment is created with intention and care. Connect directly with the process, from fiber selection to the final handcrafted details.',
                image: '/images/pants2.jpg',
                button: {
                  label: 'Shop Collections',
                  variant: 'secondary',
                  action: 'internal',
                  url: '/collections'
                }
              },
              {
                title: 'Leather Accessories',
                subtitle: 'Hand-Stitched Craft',
                content: 'A local Peruvian woman creates beautiful hand-stitched leatherwork—holsters and bags that carry the same reverence for natural materials and traditional craftsmanship.',
                image: '/images/leather-front.jpg',
                button: {
                  label: 'Learn More',
                  variant: 'secondary',
                  action: 'internal',
                  url: '/collections'
                }
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'care-and-longevity',
          type: 'text',
          title: 'Care Instructions',
          content: `
      <p>As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time.</p>

      <div style="background: rgb(97 64 10 / 10%); border: 2px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; margin: 2rem 0; border-radius: 8px;">
        <h4 style="color: #8b5a3c; margin-bottom: 1rem;">⚠️ Critical: Hand Wash Only</h4>
        <p style="font-weight: 600; margin-bottom: 0.5rem;">IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE, THEY WILL BE RUINED.</p>
        <p>These pieces require gentle, hand-wash care only.</p>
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

      <div class="content-highlight content-highlight--info">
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
          content: 'Common questions about Awani and our alpaca wool clothing.',
          metadata: {
            faqs: [
              {
                question: 'What makes Awani garments special?',
                answer: 'Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans using pure alpaca wool. Pure alpaca, zero synthetics, biodegradable by design.'
              },
              {
                question: 'How long does delivery take?',
                answer: 'Your custom piece will be delivered within 2-4 weeks of purchase. Each garment is made to order by artisans in the Sacred Valley.'
              },
              {
                question: 'Can I wash these in a washing machine?',
                answer: 'No. IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE, THEY WILL BE RUINED. Hand wash only. Alpaca rarely needs washing—just airing out between wears.'
              },
              {
                question: 'What sizes are available?',
                answer: 'Ponchos and kimono garments come in various sizes. Pants are available in approximately medium size (waist 28-31). Custom sizing available for made-to-order pieces.'
              },
              {
                question: 'What is shalina weaving?',
                answer: 'Shalina is a rare traditional Peruvian weaving technique. Our kimono garments featuring shalina weavings are collector pieces, each entirely unique.'
              },
              {
                question: 'Are pieces made to order?',
                answer: 'Yes, each piece is custom made to order. This ensures each garment is created with intention, connecting you directly to the artisans who craft it.'
              },
              {
                question: 'Why are these garments biodegradable?',
                answer: 'Because they are pure alpaca wool with zero synthetics, untreated and undyed, these garments will naturally return to the soil when their journey is complete.'
              },
              {
                question: 'How do I care for my Awani piece?',
                answer: 'Hand wash only, air dry, and let them rest between wears. Alpaca responds best to gentle hands and slow care. They\'ll continue walking beside you for years.'
              }
            ]
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'contact-form',
          type: 'contact-form',
          title: 'Contact Us',
          content: 'Have questions about our collections or need assistance? Get in touch.',
          metadata: {},
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
