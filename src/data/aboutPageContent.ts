// =============================================================================
// AWANI ABOUT PAGE CONTENT
// =============================================================================
// The story of Awani and our commitment to sustainable luxury

import type { ContentComponent } from '@/types';

export const aboutPageComponents: ContentComponent[] = [
  {
    id: 'hero-about',
    type: 'hero',
    title: 'AWANI',
    content: 'Awani is the Quechua word for "I Weave." This is a co-op project, alpaca textiles are sourced locally and crafted by Peruvian artisans in the Sacred Valley. Each piece carries the story of the land and the hands that created it.',
    fullWidth: false,
    metadata: {
      image: '/images/front-style2.jpg',
      overlayOpacity: 0.5,
      minHeight: '80vh',
      buttons: [
        {
          label: 'View Collections',
          variant: 'primary',
          size: 'lg',
          action: 'internal',
          url: '/collections'
        },
        {
          label: 'Contact Us',
          variant: 'secondary',
          size: 'lg',
          action: 'internal',
          url: '/contact'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'about-story',
    type: 'text',
    title: 'Belonging to the Land',
    content: `
      <p>Quechua is the indigenous language family that originated in central Peru—the land where our alpaca wool is born, where our artisans weave, and where each garment begins its journey.</p>

      <p>As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time.</p>

      <div class="content-highlight content-highlight--info">
        <h4>The Intention</h4>
        <p>The intention of this project is to facilitate the sale of beautiful, natural clothing, made by Sacred Valley Peruvians. This is a co-op project—alpaca textiles are sourced locally and crafted by genuine Peruvian artisans. Designs and styles are chosen with intention. Pieces are entirely one-of-a-kind, especially the kimono garments made with rare shalina weavings.</p>
      </div>

      <p>This clothing is untreated, undyed, and biodegradable. When its journey is complete, it returns to the soil—just as we do. Treat it with the same reverence you'd give the land it came from.</p>

      <p>New pieces will be made to order after the first batch. There is also a local woman who makes beautiful hand-stitched leatherwork—holsters and bags that carry the same reverence for natural materials and traditional craftsmanship.</p>

      <div class="content-highlight content-highlight--success">
        <h4>Pure Alpaca. Zero Synthetics.</h4>
        <p>What you wear matters. Our garments leave nothing behind. Not on your skin, not in the soil. Biodegradable by design, crafted by hand in the Sacred Valley of Peru.</p>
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
    id: 'testimonials',
    type: 'testimonial',
    title: 'What Our Customers Say',
    content: 'Discover why our customers choose Awani for their most cherished pieces.',
    metadata: {
      columns: 2,
      testimonials: [
        {
          name: 'Sarah M.',
          role: 'Custom Cardigan',
          company: 'New York, NY',
          body: `I've never experienced such attention to detail in a custom piece. The team at Awani worked with me through every step—from selecting the perfect shade of natural brown to ensuring the fit was exactly right. The alpaca wool is incredibly soft, and I love knowing that my purchase supports sustainable farming practices. This cardigan has become my most treasured piece.`,
          rating: 5
        },
        {
          name: 'James R.',
          role: 'Essential Collection',
          company: 'San Francisco, CA',
          body: `As someone with sensitive skin, finding quality natural fibers has always been a challenge. My Awani sweater is not only beautiful but also incredibly comfortable—no itching or irritation. The quality is exceptional, and I appreciate the company's commitment to ethical sourcing. This is what luxury should be.`,
          rating: 5
        },
        {
          name: 'Elena K.',
          role: 'Limited Edition Wrap',
          body: `The craftsmanship is extraordinary. Every detail, from the hand-finished edges to the way the fabric drapes, shows the care that went into creating this piece. It's warm without being heavy, elegant without being fussy. I've received countless compliments, and I love sharing the story behind Awani.`,
          rating: 5
        },
        {
          name: 'Michael T.',
          role: 'Custom Made-to-Order',
          company: 'London, UK',
          body: `Working with Awani on a custom piece was a wonderful experience. The design consultation helped me understand the possibilities, and the team was patient and creative in bringing my vision to life. The finished garment exceeded my expectations—it's perfectly tailored, beautifully made, and I know it will last for years. The investment was absolutely worth it.`,
          rating: 5
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'approach',
    type: 'features',
    title: 'From the Sacred Valley to You',
    content: 'Each piece begins with pure Peruvian alpaca wool, sourced locally in the Sacred Valley. From there, genuine Peruvian artisans transform fiber into fabric using traditional techniques passed down through generations.',
    metadata: {
      columns: 3,
      features: [
        {
          title: 'Local Sourcing',
          description: 'Alpaca textiles are sourced locally in the Sacred Valley of Peru. We work directly with the land and the people who have tended these animals for generations.',
          icon: 'fi-ts-leaf'
        },
        {
          title: 'Untreated & Undyed',
          description: 'This clothing is untreated, undyed, and biodegradable. We honor the natural colors and properties of alpaca wool, allowing each piece to speak in its own voice.',
          icon: 'fi-ts-hand-holding-seeding'
        },
        {
          title: 'Traditional Weaving',
          description: 'Genuine Peruvian artisans bring designs to life using traditional looms and techniques. Each piece carries the story of the hands that wove it, especially our kimono garments with rare shalina weavings.',
          icon: 'fi-ts-handmade'
        },
        {
          title: 'One-of-a-Kind',
          description: 'Pieces are entirely one-of-a-kind. Natural variations in the fiber, the artisan\'s touch, and traditional techniques ensure no two pieces are exactly alike.',
          icon: 'fi-ts-star'
        },
        {
          title: 'Handcrafted Details',
          description: 'Every detail is created by hand. From the initial weaving to the final finishing, each step is carried out with the reverence that natural materials deserve.',
          icon: 'fi-ts-heart'
        },
        {
          title: 'Made to Order',
          description: 'After the first batch, new pieces will be made to order. This ensures each garment is created with intention, connecting you directly to the artisans who craft it.',
          icon: 'fi-ts-gift'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'values',
    type: 'text',
    title: 'What We Believe',
    content: `
      <div class="content-highlight content-highlight--gradient">
        <h3>Belonging to the Land</h3>
        <p>As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time. We believe in honoring the land, the animals, and the artisans who make this possible.</p>
      </div>

      <h3>Pure Materials, Zero Compromise</h3>
      <p>Pure alpaca. Zero synthetics. What you wear matters. Our garments leave nothing behind—not on your skin, not in the soil. Biodegradable by design, they return to the earth when their journey is complete.</p>

      <h3>Supporting Sacred Valley Artisans</h3>
      <p>This is a co-op project. The intention is to facilitate the sale of beautiful, natural clothing, made by Sacred Valley Peruvians. When you wear Awani, you're supporting traditional craftsmanship and the communities that have preserved these techniques for generations.</p>

      <h3>One-of-a-Kind, Always</h3>
      <p>Each piece is entirely unique. Natural variations in the fiber, the artisan's individual touch, and traditional techniques ensure that no two garments are exactly alike. Especially our kimono pieces with rare shalina weavings—each is a collector's item.</p>

      <div class="content-highlight content-highlight--info">
        <h4>Alpaca Breathes With You</h4>
        <p>Thanks to its hollow, antimicrobial fibers, Awani garments resist odor, wick away moisture, and stay fresh even after repeated wear. They rarely ask to be washed—just aired out, like old friends by a fire. Less washing means more harmony with your skin, your water, and our earth.</p>
        <a href="/contact" class="content-link">Contact Me to Reserve</a>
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
    id: 'care-and-longevity',
    type: 'text',
    title: 'Care & Longevity',
    content: `
      <p>As with all things wild and natural, alpaca responds best to gentle hands and slow care. Honor them, and they will soften with you over time.</p>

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
          answer: 'Ponchos and kimono garments come in various sizes. Unfortunately, the pants only come in approximately medium size (waist 28-31). Contact me to discuss sizing for made-to-order pieces after the first batch.'
        },
        {
          question: 'When will you be in the USA?',
          answer: 'I\'ll be in the USA in mid-September and will deliver accordingly. Contact me to pay and reserve your piece.'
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
  }
];
