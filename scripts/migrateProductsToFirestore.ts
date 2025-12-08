// =============================================================================
// PRODUCT MIGRATION SCRIPT
// =============================================================================
// This script migrates products from homepage JSON data to Firestore
// 
// To run this script:
// 1. Make sure you have Firebase SDK installed: npm install firebase
// 2. Run: npx tsx scripts/migrateProductsToFirestore.ts
//
// Note: This uses the Firebase client SDK. Make sure Firestore security rules
// allow writes to the 'products' collection, or run this from an authenticated context.

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCiYv6eeGPLqV4ZANhPME591cS4ETtnCN8",
  authDomain: "awani-e8e87.firebaseapp.com",
  projectId: "awani-e8e87",
  storageBucket: "awani-e8e87.firebasestorage.app",
  messagingSenderId: "395808543126",
  appId: "1:395808543126:web:204947532e1def95c30db7",
  measurementId: "G-CJLNV2XG1C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Product data from homepage
const productsData = [
  {
    name: 'Poncho',
    category: 'Ponchos and Kimonos',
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
    variants: [
      { image: '/images/poncho1.jpg', price: '$324' },
      { image: '/images/poncho2.jpg', price: '$324' },
      { image: '/images/poncho3.jpg', price: '$324' },
      { image: '/images/poncho4.jpg', price: '$324' }
    ],
    popular: true,
    displayOrder: 1
  },
  {
    name: 'Kimono',
    category: 'Ponchos and Kimonos',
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
    variants: [
      { image: '/images/kimono1.jpg', price: '$360' },
      { image: '/images/kimono2.jpg', price: '$360' },
      { image: '/images/kimono3.jpg', price: '$360' },
      { image: '/images/kimono4.jpg', price: '$360' }
    ],
    popular: false,
    displayOrder: 2
  },
  {
    name: 'Pants',
    category: 'Pants and Accessories',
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
    variants: [
      { image: '/images/pants1.jpg', price: '$150' },
      { image: '/images/pants2.jpg', price: '$150' },
      { image: '/images/pants3.jpg', price: '$150' },
      { image: '/images/pants4.jpg', price: '$150' }
    ],
    popular: false,
    displayOrder: 3
  },
  {
    name: 'Leather',
    category: 'Pants and Accessories',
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
    variants: [
      { image: '/images/leather-front.jpg', price: '$150' },
      { image: '/images/leather-front2.jpg', price: '$150' },
      { image: '/images/leather-front-brown.jpg', price: '$150' },
      { image: '/images/leather-back-brown.jpg', price: '$150' }
    ],
    popular: false,
    displayOrder: 4
  }
];

async function migrateProducts() {
  console.log('Starting product migration to Firestore...\n');

  try {
    for (const productData of productsData) {
      // Generate base SKU
      const baseSku = `AWANI-${productData.name.toUpperCase().replace(/\s+/g, '-')}`;
      
      // Calculate base price (lowest variant price)
      const prices = productData.variants.map(v => parseInt(v.price.replace('$', '')));
      const basePrice = Math.min(...prices);
      
      // Create product variants with SKUs
      const variants = productData.variants.map((variant, index) => {
        const variantSku = `${baseSku}-V${index + 1}`;
        const priceInCents = parseInt(variant.price.replace('$', '')) * 100;
        
        return {
          id: `variant-${Date.now()}-${index}`,
          sku: variantSku,
          image: variant.image,
          price: priceInCents,
          priceDisplay: variant.price,
          isAvailable: true,
          variantName: `${productData.name} - Option ${index + 1}`,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        };
      });

      // Create product document
      const productDoc = {
        sku: baseSku,
        name: productData.name,
        category: productData.category,
        montageImage: productData.montageImage,
        description: productData.description,
        categoryDescription: productData.description,
        sizes: productData.sizes,
        features: productData.features,
        variants: variants,
        price: basePrice * 100, // Base price in cents
        priceDisplay: `$${basePrice}`,
        priceRange: prices.length > 0 && Math.min(...prices) !== Math.max(...prices)
          ? `$${Math.min(...prices)} - $${Math.max(...prices)}`
          : `$${basePrice}`,
        isActive: true,
        isPopular: productData.popular || false,
        displayOrder: productData.displayOrder,
        tags: [
          productData.name.toLowerCase(),
          productData.category.toLowerCase(),
          'alpaca',
          'handcrafted',
          'peru',
          'sustainable',
          'natural'
        ],
        metadata: {
          material: productData.name === 'Leather' ? 'Hand-stitched Leather' : 'Pure Alpaca Wool',
          origin: 'Sacred Valley, Peru',
          careInstructions: 'Hand wash only. Use cool to lukewarm water with natural shampoo. Lay flat to air dry.',
        },
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      };

      // Add to Firestore
      const productsRef = collection(db, 'products');
      const docRef = await addDoc(productsRef, productDoc);
      console.log(`✅ Added product: ${productData.name} (ID: ${docRef.id}, SKU: ${baseSku})`);
      console.log(`   Variants: ${variants.length} (SKUs: ${variants.map(v => v.sku).join(', ')})`);
    }

    console.log('\n✅ Migration completed successfully!');
    console.log(`   Total products migrated: ${productsData.length}`);
    console.log(`   Total variants: ${productsData.reduce((sum, p) => sum + p.variants.length, 0)}`);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run migration
migrateProducts()
  .then(() => {
    console.log('\nMigration script completed.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });

