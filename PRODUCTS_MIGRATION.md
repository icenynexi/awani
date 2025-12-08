# Products Component Migration Guide

## Overview

A new `Products` component has been created that duplicates the functionality of the `Pricing` component but reads product data from Firestore instead of JSON files.

## What Was Created

### 1. **Products Component** (`src/components/ContentComponents/ProductsSection.tsx`)
   - Duplicates PricingSection functionality
   - Fetches products from Firestore `products` collection
   - Supports category filtering via metadata
   - Reuses PricingSection.scss styles

### 2. **Products Service** (`src/services/productsService.ts`)
   - `getAllProducts()` - Fetches all active products
   - `getProductById()` - Fetches single product by ID
   - `getProductsByCategory()` - Fetches products by category
   - `convertProductToPricingFormat()` - Converts Product to PricingSection format

### 3. **Product Types** (`src/types/products.ts`)
   - `Product` interface with SKU, variants, metadata
   - `ProductVariant` interface with SKU per variant
   - `ProductCategory` interface

### 4. **Migration Function** (`functions/src/index.ts`)
   - `migrateProductsToFirestore` - HTTP endpoint to migrate products
   - Requires authorization token

## Product Schema

Each product in Firestore includes:

```typescript
{
  id: string,                    // Firestore document ID
  sku: string,                   // Base SKU (e.g., "AWANI-PONCHO")
  name: string,                  // Product name (e.g., "Poncho")
  category: string,              // Category (e.g., "Ponchos and Kimonos")
  montageImage: string,          // Main category image
  description: string,           // Product description
  sizes: string[],              // Available sizes
  features: string[],            // Product features
  variants: ProductVariant[],    // Product variations (4 per product)
  price: number,                // Base price in cents
  priceDisplay: string,         // Display price (e.g., "$324")
  priceRange?: string,          // Price range if variants differ
  isActive: boolean,            // Whether product is active
  isPopular: boolean,           // Whether to show "Most Popular" badge
  displayOrder: number,          // Display order
  tags: string[],               // Search/filter tags
  metadata: {
    material?: string,          // e.g., "Pure Alpaca Wool"
    origin?: string,            // e.g., "Sacred Valley, Peru"
    careInstructions?: string,
  },
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

Each variant includes:
```typescript
{
  id: string,
  sku: string,                  // Variant SKU (e.g., "AWANI-PONCHO-V1")
  image: string,
  price: number,                // Price in cents
  priceDisplay: string,         // Display price
  isAvailable: boolean,
  variantName?: string,         // e.g., "Poncho - Option 1"
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Running the Migration

### Option 1: Using Firebase Function (Recommended)

1. Deploy the functions:
   ```bash
   cd functions
   npm run build
   firebase deploy --only functions:migrateProductsToFirestore
   ```

2. Call the migration endpoint:
   ```bash
   curl -X POST https://YOUR_REGION-YOUR_PROJECT.cloudfunctions.net/migrateProductsToFirestore \
     -H "Authorization: Bearer migration-secret-token" \
     -H "Content-Type: application/json"
   ```

   Or set `MIGRATION_TOKEN` in your Firebase Functions environment:
   ```bash
   firebase functions:config:set migration.token="your-secret-token"
   ```

### Option 2: Using Standalone Script

1. Install dependencies:
   ```bash
   npm install firebase tsx
   ```

2. **Important**: Make sure Firestore security rules allow writes to the `products` collection:
   ```javascript
   match /products/{productId} {
     allow write: if true; // Or your specific rule
   }
   ```

3. Run the script:
   ```bash
   npx tsx scripts/migrateProductsToFirestore.ts
   ```

   **Note**: The script uses the Firebase client SDK with your project configuration. If you encounter permission errors, you may need to temporarily adjust Firestore security rules or use the Firebase Function method instead.

## Products to be Migrated

The migration will create 4 products with 4 variants each:

1. **Poncho** (SKU: AWANI-PONCHO)
   - Variants: AWANI-PONCHO-V1 through V4
   - Price: $324 each
   - Category: Ponchos and Kimonos
   - Popular: Yes

2. **Kimono** (SKU: AWANI-KIMONO)
   - Variants: AWANI-KIMONO-V1 through V4
   - Price: $360 each
   - Category: Ponchos and Kimonos
   - Popular: No

3. **Pants** (SKU: AWANI-PANTS)
   - Variants: AWANI-PANTS-V1 through V4
   - Price: $150 each
   - Category: Pants and Accessories
   - Popular: No

4. **Leather** (SKU: AWANI-LEATHER)
   - Variants: AWANI-LEATHER-V1 through V4
   - Price: $150 each
   - Category: Pants and Accessories
   - Popular: No

## Using the Products Component

Add a `products` component to your page data:

```typescript
{
  id: 'products-section',
  type: 'products',
  title: 'Our Products',
  content: 'Browse our handcrafted collection',
  metadata: {
    columns: 2,
    category: 'Ponchos and Kimonos' // Optional: filter by category
  }
}
```

The component will automatically fetch products from Firestore and display them using the same UI as the Pricing component.

## Differences from Pricing Component

- **Data Source**: Firestore vs JSON
- **SKU Support**: Products component includes SKU tracking
- **Real-time Updates**: Products can be updated in Firestore without code changes
- **Filtering**: Supports category filtering via metadata
- **Loading States**: Shows loading/error states while fetching

## Next Steps

1. Run the migration to populate Firestore
2. Test the Products component on a page
3. Update products in Firestore as needed
4. Consider migrating from Pricing to Products component over time

