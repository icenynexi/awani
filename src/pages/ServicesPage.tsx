// =============================================================================
// SERVICES PAGE COMPONENT
// =============================================================================

import React from 'react';
import { Navbar, Footer } from '@/components/Layout';
import { ContentRenderer } from '@/components/ContentRenderer';
import { SEOHead } from '@/components/SEO';
import { servicesPageComponents } from '@/data/servicesPageContent';
import { navItems, footerLinks, socialLinks } from '@/data/homeContent';
import { seoData } from '@/data/seoData';
import { useAnalytics } from '@/hooks/useAnalytics';

export const ServicesPage: React.FC = () => {
  useAnalytics('Services - Awani');
  const seo = seoData.services;
  
  return (
    <div className="services-page">
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonicalUrl={seo.canonicalUrl}
        structuredData={seo.structuredData}
      />
      
      <Navbar 
        brand="Awani"
        navItems={navItems}
        showThemeSwitcher={true}
      />
      
      <main className="main-content">
        <ContentRenderer components={servicesPageComponents} />
      </main>
      
      <Footer
        brand="Awani"
        description="Explore our curated catalog of luxury alpaca wool clothing. Handcrafted ponchos, kimono garments, alpaca pants, and leather accessories."
        links={footerLinks}
        socialLinks={socialLinks}
      />
    </div>
  );
};
