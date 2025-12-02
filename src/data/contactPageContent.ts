// =============================================================================
// AWANI CONTACT PAGE CONTENT
// =============================================================================

import type { ContentComponent } from '@/types';

export const contactPageComponents: ContentComponent[] = [
  {
    id: 'hero-contact',
    type: 'hero',
    title: 'Contact Me to Pay and Reserve',
    content: 'I\'ll be in the USA in mid-September and will deliver accordingly. Each piece is entirely one-of-a-kind, handcrafted by genuine Peruvian artisans in the Sacred Valley. Contact me to reserve your piece or ask questions.',
    metadata: {
      image: '/images/front1-black.JPG',
      imageCredit: 'Awani Photography'
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'contact-info',
    type: 'features',
    title: 'Get in Touch',
    content: 'Contact me to pay and reserve your piece. I\'ll be in the USA in mid-September and will deliver accordingly. Have questions about the collection, care instructions, or want to see more pictures of the leather accessories? Fill out the form below.',
    metadata: {
      columns: 3,
      features: [
        {
          title: 'Reserve Your Piece',
          description: 'Contact me to pay and reserve. Pieces from the first batch are available now.',
          icon: 'fi-ts-envelope'
        },
        {
          title: 'Delivery',
          description: 'I\'ll be in the USA in mid-September and will deliver accordingly',
          icon: 'fi-ts-time-fast'
        },
        {
          title: 'Made to Order',
          description: 'After the first batch, new pieces will be made to order',
          icon: 'fi-ts-user'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'contact-process',
    type: 'text',
    title: 'How It Works',
    content: `
      <p>Here's what you can expect when you contact me:</p>

      <h3>1. Contact & Reserve</h3>
      <p>Reach out to express interest in a piece from the collection. I'll share more details, answer questions, and help you reserve the piece that speaks to you.</p>

      <h3>2. Payment</h3>
      <p>Once you've chosen your piece, we'll arrange payment. I accept various payment methods to make it convenient for you.</p>

      <h3>3. Delivery</h3>
      <p>I'll be in the USA in mid-September and will deliver accordingly. We'll coordinate the best way to get your piece to you.</p>

      <h3>4. Made to Order (After First Batch)</h3>
      <p>After the first batch, new pieces will be made to order. This ensures each garment is created with intention, connecting you directly to the artisans in the Sacred Valley who craft it.</p>

      <div class="content-highlight content-highlight--info" style="margin: 2rem 0; padding: 2rem; background: rgba(184, 160, 133, 0.1); border-left: 4px solid #8b7355;">
        <h4>Leather Accessories</h4>
        <p>There is a local Peruvian woman who makes beautiful hand-stitched leatherwork—holsters and bags. She has many more pieces available. Contact me and I'll share more pictures.</p>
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
    id: 'faq',
    type: 'faq',
    title: 'Frequently Asked Questions',
    content: 'Common questions about Awani pieces, ordering, and care.',
    metadata: {
      faqs: [
        {
          question: 'When will you be in the USA?',
          answer: 'I\'ll be in the USA in mid-September and will deliver accordingly. Contact me to pay and reserve your piece, and we\'ll coordinate delivery.'
        },
        {
          question: 'What sizes are available?',
          answer: 'Ponchos and kimono garments come in various sizes. Unfortunately, the pants only come in approximately medium size (waist 28-31). Contact me to discuss sizing for made-to-order pieces after the first batch.'
        },
        {
          question: 'Can I wash these in a washing machine?',
          answer: 'No. IF YOU PUT THESE GARMENTS THROUGH A WASHING MACHINE, THEY WILL BE RUINED. These pieces require gentle hand-washing only. Alpaca\'s natural properties mean they rarely need washing—just airing out between wears.'
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'Contact me to discuss payment options. I accept various payment methods to make it convenient for you.'
        },
        {
          question: 'Are the pieces really one-of-a-kind?',
          answer: 'Yes, each piece is entirely one-of-a-kind. Natural variations in the alpaca fiber, combined with traditional hand-weaving techniques and each artisan\'s individual touch, ensure that no two pieces are exactly alike.'
        },
        {
          question: 'What about the leather accessories?',
          answer: 'There is a local Peruvian woman who makes beautiful hand-stitched leatherwork—holsters and bags. She has many more pieces available. Contact me and I\'ll share more pictures.'
        },
        {
          question: 'Will there be more pieces after the first batch?',
          answer: 'Yes, new pieces will be made to order after the first batch. This ensures each garment is created with intention, connecting you directly to the artisans who craft it.'
        },
        {
          question: 'Why are these garments biodegradable?',
          answer: 'Because they are pure alpaca wool with zero synthetics, untreated and undyed, these garments will naturally return to the soil when their journey is complete—just as we do. This is part of honoring the land they came from.'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
