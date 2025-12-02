// =============================================================================
// NEWSLETTER SECTION COMPONENT
// =============================================================================

import React from 'react';
import { NewsletterSignup } from './NewsletterSignup';
import type { BaseComponentProps } from '@/types';

interface NewsletterSectionProps extends BaseComponentProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'minimal';
  className?: string;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  title = 'Stay in the Loop',
  description = 'Get the latest updates, insights, and exclusive content delivered directly to your inbox.',
  variant = 'default',
  className = '',
}) => {
  return (
    <section className={`newsletter-section ${className}`}>
      <div className="newsletter-content">
        <h2>{title}</h2>
        <p>{description}</p>
        
        <div className="newsletter-form-container">
          <NewsletterSignup
            variant={variant}
            title=""
            description=""
            showIcon={true}
            showDescription={false}
          />
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
