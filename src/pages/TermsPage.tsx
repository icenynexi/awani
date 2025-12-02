// =============================================================================
// TERMS PAGE COMPONENT
// =============================================================================

import React from 'react';
import { Navbar, Footer } from '@/components/Layout';
import { ContentRenderer } from '@/components/ContentRenderer';
import { SEOHead } from '@/components/SEO';
import { termsPageComponents } from '@/data/legalPageContent';
import { navItems, footerLinks, socialLinks } from '@/data/homeContent';
import { seoData } from '@/data/seoData';

export const TermsPage: React.FC = () => {
  const seo = seoData.terms;
  
  return (
    <div className="terms-page">
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonicalUrl={seo.canonicalUrl}
        noIndex={seo.noIndex}
      />
      
      <Navbar 
        brand="Awani"
        navItems={navItems}
        showThemeSwitcher={true}
      />
      
      <main className="main-content">
        <ContentRenderer components={termsPageComponents} />
      </main>
      
      <Footer
        brand="Awani"
        description="Terms of service for Awani Biofield Tuning and sound healing services. Read our policies and guidelines."
        links={footerLinks}
        socialLinks={socialLinks}
      />
    </div>
  );
};
