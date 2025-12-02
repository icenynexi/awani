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
      image: '/images/front-style2.JPG',
      overlayOpacity: 0.5,
      minHeight: '80vh',
      buttons: [
        {
          label: 'View Collections',
          variant: 'primary',
          size: 'lg',
          action: 'internal',
          url: '/services'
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
          icon: 'fi-ts-palette'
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
          icon: 'fi-ts-user'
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
    id: 'benefits-and-care',
    type: 'benefits',
    title: 'Benefits and Post Session Client Care',
    content: 'Biofield Tuning may help with these conditions, and here\'s what to expect during and after your session.',
    metadata: {
      columns: 2,
      benefits: [
        {
          title: 'Physical Conditions',
          description: 'Biofield Tuning can provide relief for various physical conditions including chronic pain, autoimmune diseases, and hormonal imbalances.',
          icon: 'fi-ts-lower-back',
          highlight: true,
          conditions: [
            'Chronic Pain',
            'Fibromyalgia', 
            'Migraines/Headaches',
            'Digestive Issues',
            'Autoimmune Diseases',
            'Adrenal Stress',
            'Menstrual Issues'
          ]
        },
        {
          title: 'Mental & Emotional Wellness',
          description: 'Support for mental health challenges, emotional processing, and psychological well-being through energy field balancing.',
          icon: 'fi-ts-heart-brain',
          highlight: true,
          conditions: [
            'Anxiety',
            'Depression', 
            'PTSD',
            'Fear/Phobias',
            'Addiction',
            'Grief',
            'Life Traumas',
            'Athletic Blocks'
          ]
        },
        {
          title: 'Balance & Coordination',
          description: 'Improvement in balance-related conditions through precise energy field alignment and nervous system support.',
          icon: 'fi-ts-barefoot',
          highlight: true,
          conditions: [
            'Vertigo',
            'Balance Issues',
            'Coordination Problems'
          ]
        }
      ],
      buttons: [
        {
          label: 'Book Your Session',
          variant: 'primary',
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
    id: 'session-experience',
    type: 'text',
    title: 'What to Expect During and After Your Session',
    content: `
      <p>Each body is unique, and every individual may respond differently after a Biofield Tuning session. Many clients report feeling lighter, clearer, calmer, more relaxed, and more self-aware.</p>

      <div class="content-highlight content-highlight--info">
        <h4>Common Post-Session Experiences</h4>
        <p>Most clients experience immediate relief and a sense of deep relaxation. You may feel energized, emotionally lighter, or experience a profound sense of peace and clarity. Some clients report better sleep, improved mood, and reduced physical tension within hours of their session.</p>
      </div>

      <h3>Understanding Detox Responses</h3>
      <p>At times, a temporary detox response may occur as the body rebalances. These symptoms can vary and may include:</p>
      <ul>
        <li>Fatigue or temporary tiredness</li>
        <li>Heightened emotions or emotional releases</li>
        <li>Mild headaches or head pressure</li>
        <li>Brief dizziness or lightheadedness</li>
        <li>Increased thirst or hunger</li>
      </ul>
      
      <p>These responses are generally mild and typically pass within 1–3 days as your energy field integrates the healing work. If any discomfort persists beyond this timeframe, please reach out to your practitioner for a follow-up adjustment.</p>

      <div class="content-highlight content-highlight--success">
        <h4>Post-Session Care Recommendations</h4>
        <p><strong>Stay Hydrated:</strong> Drink plenty of clean, filtered water to support your body's natural detoxification process.</p>
        <p><strong>Mineral Bath:</strong> Take a warm bath with Epsom salts or mineral salts to help ground and integrate the session energy.</p>
        <p><strong>Grounding Practice:</strong> Spend time with bare feet on the Earth to absorb naturally balancing negative ions and help integrate the session work.</p>
        <p><strong>Rest & Integration:</strong> Allow yourself time to rest and process. Avoid overstimulation and honor your body's need for gentle care.</p>
      </div>

      <p>Remember that healing is a process, and each session builds upon the previous work. Your body's wisdom will guide the pace and depth of your healing journey.</p>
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
    content: 'Common questions about Christina and her Biofield Tuning practice.',
    metadata: {
      faqs: [
        {
          question: 'What is Biofield Tuning and how does it work?',
          answer: 'Biofield Tuning is a sound healing modality that uses specialized tuning forks to assess and balance your energy field. The technique is based on the understanding that our bodies have measurable energy fields that can be influenced through specific sound frequencies, creating measurable healing outcomes.'
        },
        {
          question: 'What makes Christina\'s approach different?',
          answer: 'Christina brings a scientific, evidence-based approach to Biofield Tuning. With advanced practitioner certification and ongoing education in energy medicine, she focuses on creating measurable, reproducible results rather than just symptom relief. Her methodology combines rigorous training with compassionate, trauma-informed care.'
        },
        {
          question: 'What can I expect during my first session?',
          answer: 'Your first session begins with a thorough assessment of your energy field to identify areas of tension, trauma, and energetic blocks. Christina will explain what she\'s finding and what she\'s doing throughout the process. Most people experience deep relaxation, sometimes with sensations of tingling, warmth, or emotional releases as tension is released.'
        },
        {
          question: 'How many sessions will I need?',
          answer: 'Most people experience significant relief within 1-3 sessions, though some conditions may require more extensive work. Christina will discuss your specific needs during your consultation and create a personalized healing plan based on your unique situation and goals.'
        },
        {
          question: 'Is Biofield Tuning safe for everyone?',
          answer: 'Biofield Tuning is generally very safe and gentle. However, if you have a pacemaker, are pregnant, or have any serious medical conditions, please consult with your healthcare provider before scheduling a session. Christina always prioritizes your safety and wellbeing.'
        },
        {
          question: 'Can I do remote sessions?',
          answer: 'Absolutely! Remote sessions are just as effective as in-person sessions. The healing energy works across any distance, and many clients prefer the comfort and convenience of receiving sessions in their own space. Christina has extensive experience with remote healing work.'
        },
        {
          question: 'What conditions can Biofield Tuning help with?',
          answer: 'Biofield Tuning can help with chronic pain, stress, anxiety, trauma, sleep issues, emotional blocks, and many other conditions. It works by addressing the underlying energetic patterns that contribute to physical and emotional symptoms, rather than just treating the symptoms themselves.'
        },
        {
          question: 'What is the difference between Standard, Halo Activation, and Group sessions?',
          answer: 'Standard sessions focus on general energy field balancing and healing. Halo Activation is a specialized technique that awakens the pineal gland to enhance creativity, focus, and intuition. Group sessions create a collective healing field where participants benefit from both individual attention and the amplified energy of the group.'
        },
        {
          question: 'How do I prepare for a session?',
          answer: 'Come as you are! There\'s no special preparation needed. Wear comfortable clothing and avoid heavy meals or caffeine before your session. Most importantly, come with an open mind and heart, ready to receive the healing that\'s right for you in that moment.'
        },
        {
          question: 'What happens after a session?',
          answer: 'Healing continues after your session ends. Christina provides comprehensive aftercare guidance including hydration, rest, and self-care practices to support your body\'s natural healing process. You may experience continued shifts and integration for several days following your session.'
        }
      ]
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];
