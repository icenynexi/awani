// =============================================================================
// PRODUCT TYPES
// =============================================================================

export interface ProductVariant {
  id: string;
  sku: string;
  image: string;
  price: number; // Price in cents
  priceDisplay: string; // Display price e.g., "$324"
  isAvailable: boolean;
  inventoryCount?: number;
  variantName?: string; // e.g., "Option 1", "Natural Brown"
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  sku: string; // Base SKU for the product category
  name: string; // e.g., "Poncho", "Kimono"
  category: string; // e.g., "Ponchos and Kimonos", "Pants and Accessories"
  montageImage: string; // Main category image
  description: string;
  categoryDescription?: string;
  sizes: string[]; // Available sizes
  features: string[]; // Product features
  variants: ProductVariant[]; // Product variations (4 variations per product)
  price: number; // Base price in cents (lowest variant price)
  priceDisplay: string; // Display price e.g., "$324"
  priceRange?: string; // e.g., "$324 - $360"
  isActive: boolean;
  isPopular: boolean;
  tags: string[]; // For filtering/searching
  metadata?: {
    material?: string; // e.g., "Pure Alpaca Wool"
    origin?: string; // e.g., "Sacred Valley, Peru"
    careInstructions?: string;
    dimensions?: string;
    weight?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  products: Product[];
  displayOrder: number;
  isActive: boolean;
}

