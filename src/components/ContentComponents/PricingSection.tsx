// =============================================================================
// CATALOG SECTION COMPONENT (Ecommerce Style)
// =============================================================================

import React, { useState } from 'react';
import { Check, Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/Button';
import { createActionHandler, convertButtonToAction } from '@/utils/actionHandler';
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
          {pricing.map((product: any, index: number) => (
            <CatalogProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual Product Card Component
 */
const CatalogProductCard: React.FC<{ product: any }> = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(product.image || product.images?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const action = product.button ? convertButtonToAction(product.button) : null;
  
  const images = product.images || (product.image ? [product.image] : []);
  
  return (
    <article className={`catalog-product-card ${product.popular ? 'popular' : ''}`}>
      {product.popular && (
        <div className="product-badge">
          <Star size={16} />
          <span>Most Popular</span>
        </div>
      )}
      
      {/* Product Image Gallery */}
      <div className="product-image-container">
        <div className="product-main-image">
          <img 
            src={selectedImage} 
            alt={product.name}
            loading="lazy"
          />
        </div>
        {images.length > 1 && (
          <div className="product-image-thumbnails">
            {images.slice(0, 4).map((img: string, idx: number) => (
              <button
                key={idx}
                type="button"
                className={`thumbnail ${selectedImage === img ? 'active' : ''}`}
                onClick={() => setSelectedImage(img)}
                aria-label={`View ${product.name} image ${idx + 1}`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">
            <span className="price-amount">{product.price}</span>
          </div>
        </div>
        
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        
        {/* Size Selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="product-size-selector">
            <label htmlFor={`size-${product.name}`} className="size-label">
              Size
            </label>
            <select
              id={`size-${product.name}`}
              className="size-select"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {product.sizes.map((size: string, sizeIdx: number) => (
                <option key={sizeIdx} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}
        
        {/* Product Features */}
        {product.features && product.features.length > 0 && (
          <div className="product-features">
            <ul className="features-list">
              {product.features.slice(0, 4).map((feature: string, featureIndex: number) => (
                <li key={featureIndex} className="feature-item">
                  <Check size={14} className="feature-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Buy Now Button */}
        {action && (
          <div className="product-actions">
            <Button
              variant={action.variant || 'primary'}
              size="lg"
              onClick={createActionHandler(action)}
              className="buy-now-button"
            >
              <ShoppingCart size={18} />
              {action.label}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

export { CatalogSectionImpl };
