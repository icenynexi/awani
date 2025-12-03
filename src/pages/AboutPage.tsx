// =============================================================================
// ABOUT PAGE COMPONENT (COMBINED WITH CONTACT)
// =============================================================================

import React from 'react';
import { Navbar, Footer } from '@/components/Layout';
import { ContentRenderer } from '@/components/ContentRenderer';
import { SEOHead } from '@/components/SEO';
import { aboutPageComponents } from '@/data/aboutPageContent';
import { navItems, footerLinks, socialLinks } from '@/data/homeContent';
import { seoData } from '@/data/seoData';
import { useAnalytics } from '@/hooks/useAnalytics';

export const AboutPage: React.FC = () => {
  useAnalytics('About - Awani');
  const seo = seoData.about;
  
  return (
    <div className="about-page">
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
        <ContentRenderer components={aboutPageComponents} />
      </main>
      
      <Footer
        brand="Awani"
        description="Learn about Awani's commitment to creating luxury clothing from organic alpaca wool. Discover our story, values, and the artisans who bring our designs to life."
        links={footerLinks}
        socialLinks={socialLinks}
      />
    </div>
  );
};
