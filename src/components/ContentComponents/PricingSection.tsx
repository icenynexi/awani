// =============================================================================
// CATALOG SECTION COMPONENT (Ecommerce Style)
// =============================================================================

import React, { useState } from 'react';
import { Check, Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/Button';
import { createActionHandler, convertButtonToAction } from '@/utils/actionHandler';
import { useShoppingBag } from '@/contexts/ShoppingBagContext';
import { useToast } from '@/contexts/ToastContext';
import type { ContentComponent } from '@/types';

interface PricingSectionProps {
  component: ContentComponent;
}

/**
 * Catalog Section Component
 */
export const PricingSection: React.FC<PricingSectionProps> = ({ component }) => {
  return <CatalogSectionImpl component={component} />;
};

/**
 * Catalog Section Implementation
 */
const CatalogSectionImpl: React.FC<{ component: ContentComponent }> = ({ component }) => {
  const { id, title, content, metadata } = component;
  
  const pricing = metadata?.pricing || [];
  const columns = metadata?.columns || 2;
  
  return (
    <section id={id} className="content-section catalog-section">
      <div className="container">
        {title && (
          <div className="section-header">
            <h2>{title}</h2>
            {content && <p>{content}</p>}
          </div>
        )}
        
        <div className={`catalog-grid grid-cols-${columns}`}>
          {pricing.map((category: any, index: number) => (
            <CatalogProductCard key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual Product Card Component (Category with multiple products)
 */
const CatalogProductCard: React.FC<{ category: any }> = ({ category }) => {
  // Default to montage image, no product selected
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedSize, setSelectedSize] = useState(category.sizes?.[0] || '');
  const { addItem, openBag } = useShoppingBag();
  const toast = useToast();
  
  const products = category.products || [];
  const currentImage = selectedProduct !== null 
    ? products[selectedProduct]?.image 
    : category.montageImage;
  const currentPrice = selectedProduct !== null 
    ? products[selectedProduct]?.price 
    : null;
  
  // Calculate price range for display when no product is selected
  const getPriceRange = (): string => {
    if (products.length === 0) return '';
    const prices = products.map((p: any) => parseInt(p.price.replace('$', '')));
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    return minPrice === maxPrice ? `$${minPrice}` : `$${minPrice} - $${maxPrice}`;
  };

  // Parse price string to cents
  const parsePrice = (priceStr: string): number => {
    const cleaned = priceStr.replace(/[^0-9.]/g, '');
    const dollars = parseFloat(cleaned);
    return Math.round(dollars * 100);
  };

  // Handle adding item to shopping bag
  const handleAddToBag = () => {
    // If no product selected, select first one or show message
    if (selectedProduct === null) {
      if (products.length > 0) {
        // Auto-select first product
        const productToAdd = products[0];
        const price = parsePrice(productToAdd.price);
        
        addItem({
          categoryName: category.name,
          productName: `${category.name} - Option 1`,
          image: productToAdd.image,
          price: price,
          priceDisplay: productToAdd.price,
          size: selectedSize,
          description: category.description,
          categoryDescription: category.description,
        });
        
        toast.success('Added to shopping bag');
        openBag();
      } else {
        toast.error('Please select a product');
      }
      return;
    }

    // Add selected product to bag
    const product = products[selectedProduct];
    const price = parsePrice(product.price);
    
    addItem({
      categoryName: category.name,
      productName: `${category.name} - Option ${selectedProduct + 1}`,
      image: product.image,
      price: price,
      priceDisplay: product.price,
      size: selectedSize,
      description: category.description,
      categoryDescription: category.description,
    });
    
    toast.success('Added to shopping bag');
    openBag();
  };
  
  return (
    <article className={`catalog-product-card ${category.popular ? 'popular' : ''}`}>
      {category.popular && (
        <div className="product-badge">
          <Star size={16} />
          <span>Most Popular</span>
        </div>
      )}
      
      {/* Product Image Gallery */}
      <div className="product-image-container">
        <div className="product-main-image">
          <img 
            src={currentImage} 
            alt={selectedProduct !== null ? `${category.name} ${selectedProduct + 1}` : `${category.name} Collection`}
            loading="lazy"
          />
          {selectedProduct === null && (
            <div className="montage-overlay">
              <span className="montage-label">Click a thumbnail to view individual pieces</span>
            </div>
          )}
        </div>
        {products.length > 0 && (
          <div className="product-image-thumbnails">
            {products.map((product: any, idx: number) => (
              <button
                key={idx}
                type="button"
                className={`thumbnail ${selectedProduct === idx ? 'active' : ''}`}
                onClick={() => setSelectedProduct(idx)}
                aria-label={`View ${category.name} ${idx + 1}`}
              >
                <img src={product.image} alt={`${category.name} ${idx + 1}`} />
                <span className="thumbnail-price">{product.price}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{category.name}</h3>
          <div className="product-price">
            {currentPrice ? (
              <span className="price-amount">{currentPrice}</span>
            ) : (
              <span className="price-amount price-range">
                {getPriceRange()}
              </span>
            )}
          </div>
        </div>
        
        {category.description && (
          <p className="product-description">{category.description}</p>
        )}
        
        {/* Size Selector */}
        {category.sizes && category.sizes.length > 0 && (
          <div className="product-size-selector">
            <label htmlFor={`size-${category.name}`} className="size-label">
              Size
            </label>
            <select
              id={`size-${category.name}`}
              className="size-select"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {category.sizes.map((size: string, sizeIdx: number) => (
                <option key={sizeIdx} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}
        
        {/* Product Features */}
        {category.features && category.features.length > 0 && (
          <div className="product-features">
            <ul className="features-list">
              {category.features.slice(0, 4).map((feature: string, featureIndex: number) => (
                <li key={featureIndex} className="feature-item">
                  <Check size={14} className="feature-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Add to Bag Button */}
        <div className="product-actions">
          <Button
            variant="primary"
            size="lg"
            onClick={handleAddToBag}
            className="buy-now-button"
            disabled={!currentPrice && products.length === 0}
          >
            <ShoppingCart size={18} />
            Add to Bag
          </Button>
        </div>
      </div>
    </article>
  );
};

export { CatalogSectionImpl };
