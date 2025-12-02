// =============================================================================
// CONTACT PAGE COMPONENT
// =============================================================================

import React, { useState } from 'react';
import { Navbar, Footer } from '@/components/Layout';
import { ContentRenderer } from '@/components/ContentRenderer';
import { ContactForm } from '@/components/Form';
import { ScheduleCallForm } from '@/components/Form/ScheduleCallForm';
import { SEOHead } from '@/components/SEO';
import { contactPageComponents } from '@/data/contactPageContent';
import { navItems, footerLinks, socialLinks } from '@/data/homeContent';
import { seoData } from '@/data/seoData';
import { useAnalytics } from '@/hooks/useAnalytics';

export const ContactPage: React.FC = () => {
  useAnalytics('Contact - Awani');
  const seo = seoData.contact;
  const [formType, setFormType] = useState<'contact' | 'schedule'>('contact');
  
  const handleFormSubmit = (_data: unknown) => {
    // Form submission is handled by the ContactForm component
    // This callback can be used for additional analytics or tracking
    // TODO: Add analytics tracking here if needed
  };

  const handleScheduleSuccess = () => {
    // Handle successful call scheduling
    // Could add analytics tracking here
  };

  return (
    <div className="contact-page">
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
        <ContentRenderer components={contactPageComponents} />
        
        <section className="contact-form-section section-padding">
          <div className="container">
            <div className="contact-form-wrapper">
              <div className="form-intro">
                <h2>Get In Touch</h2>
                {/* <p>Choose how you'd like to connect with me.</p>
                
                <div className="form-type-selector">
                  <button
                    className={`form-type-btn ${formType === 'contact' ? 'active' : ''}`}
                    onClick={() => setFormType('contact')}
                  >
                    Send Message
                  </button>
                  <button
                    className={`form-type-btn ${formType === 'schedule' ? 'active' : ''}`}
                    onClick={() => setFormType('schedule')}
                  >
                    Reserve Your Piece
                  </button>
                </div> */}
              </div>
              
              {formType === 'contact' ? (
                <ContactForm onSubmit={handleFormSubmit} />
              ) : (
                <ScheduleCallForm onSuccess={handleScheduleSuccess} />
              )}
            </div>
          </div>
        </section>
      </main>
      
      <Footer
        brand="Awani"
        description="Get in touch with Awani to start your custom order, ask questions about our collections, or learn more about our luxury alpaca wool clothing."
        links={footerLinks}
        socialLinks={socialLinks}
      />
    </div>
  );
};
