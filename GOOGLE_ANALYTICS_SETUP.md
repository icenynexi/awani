# Google Analytics Setup - Voltage and Vibes

## Overview
Comprehensive Google Analytics 4 (GA4) implementation for the Voltage and Vibes website with end-to-end tracking of user behavior, conversions, and engagement metrics.

**Measurement ID:** `G-KN4JHFTG1H`

## Setup Components

### 1. Google Analytics Script (index.html)
The GA4 gtag.js script is loaded in the HTML head with manual page view tracking enabled for single-page application (SPA) compatibility.

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-KN4JHFTG1H"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-KN4JHFTG1H', {
    send_page_view: false // Manual tracking for SPA
  });
</script>
```

### 2. Analytics Service (`/src/services/analytics.ts`)
Centralized service for all analytics tracking with comprehensive event types:

#### Core Features
- **Environment-aware**: Only tracks in production
- **Type-safe**: Full TypeScript support
- **Development logging**: Console logs in dev mode for debugging
- **Singleton pattern**: Single instance across the app

#### Tracked Events

##### User Engagement
- `button_click` - Button interactions throughout the site
- `link_click` - Internal link clicks
- `scroll_depth` - Scroll tracking at 25%, 50%, 75%, 90%, 100%
- `time_on_page` - Time spent on each page (tracked every 30s)
- `outbound_link` - External link clicks

##### Form Interactions
- `form_start` - User begins filling out a form
- `form_submit_success` - Successful form submission
- `form_submit_error` - Failed form submission
- `form_field_interaction` - Individual field interactions
- `form_abandonment` - User leaves form incomplete

##### Conversions
- `generate_lead` - Contact form submissions
- `schedule_appointment` - Appointment booking completions
- `sign_up` - Newsletter signups
- `begin_checkout` - Payment process initiation
- `purchase` - Completed payment transactions

##### Content & Services
- `service_view` - Service page views
- `service_inquiry` - Service-specific inquiries
- `content_interaction` - Gallery, FAQ, testimonials
- `faq_interaction` - FAQ accordion opens/closes
- `testimonial_view` - Testimonial views

##### Navigation
- `navigation_click` - Nav menu interactions
- `mobile_menu_toggle` - Mobile menu open/close
- `cta_click` - Call-to-action button clicks

##### Media & Assets
- `file_download` - Document downloads
- `gallery_interaction` - Image gallery interactions
- `video_interaction` - Video play/pause/complete

##### Errors & Performance
- `exception` - JavaScript errors and exceptions
- `404_error` - Page not found tracking
- `search` - Search queries (if implemented)

### 3. React Hooks

#### `useAnalytics(pageTitle, options)`
Automatic tracking hook for pages with customizable options:

```typescript
useAnalytics('Home - Voltage and Vibes', {
  trackPageView: true,         // Auto-track page views
  trackScrollDepth: true,       // Track scroll milestones
  trackTimeOnPage: true,        // Track time spent
  scrollDepthThresholds: [25, 50, 75, 90, 100]
});
```

**Features:**
- Automatic page view tracking on route change
- Scroll depth tracking with custom thresholds
- Time on page tracking (every 30 seconds)
- Throttled scroll events for performance

#### `useFormAnalytics(formName)`
Form-specific tracking hook:

```typescript
const { 
  trackFormStart,
  trackFormSubmission,
  trackFieldInteraction,
  trackFormAbandonment 
} = useFormAnalytics('contact_form');
```

**Features:**
- Tracks form engagement start
- Individual field interactions
- Success/failure submission tracking
- Automatic abandonment detection on unmount

#### `useButtonAnalytics(buttonName, location)`
Button click tracking hook:

```typescript
const trackClick = useButtonAnalytics('Schedule Consultation', '/contact');
<button onClick={trackClick}>Schedule Consultation</button>
```

## Implementation Checklist

### ✅ Completed

#### Core Setup
- [x] GA4 script added to index.html
- [x] Analytics service created with comprehensive event types
- [x] React hooks created for easy integration
- [x] TypeScript types and interfaces defined

#### Page Tracking
- [x] HomePage - Auto page view, scroll, time tracking
- [x] AboutPage - Auto page view, scroll, time tracking
- [x] ServicesPage - Auto page view, scroll, time tracking
- [x] ContactPage - Auto page view, scroll, time tracking
- [x] PaymentPage - Auto page view tracking
- [x] NotFoundPage - 404 error tracking

#### Form Tracking
- [x] ContactForm - Field interactions, submissions, abandonment
- [x] ScheduleCallForm - Field interactions, appointment booking, time slot selection

#### Navigation Tracking
- [x] Navbar - Desktop navigation clicks
- [x] Navbar - Mobile menu toggle and navigation
- [x] Outbound link tracking

#### Conversion Tracking
- [x] Contact form lead generation
- [x] Appointment booking conversions
- [x] Form success/failure tracking

### 🔄 Future Enhancements

#### Additional Tracking Opportunities
- [ ] Newsletter signup tracking (when component is implemented)
- [ ] Payment completion tracking (integrate with payment service)
- [ ] FAQ accordion interactions
- [ ] Testimonial carousel tracking
- [ ] Image gallery interactions
- [ ] Service-specific CTA tracking
- [ ] Footer link tracking
- [ ] Social media link tracking

#### Advanced Analytics
- [ ] User properties (returning visitor, client type)
- [ ] Custom dimensions (service interest, form completions)
- [ ] Enhanced ecommerce tracking
- [ ] Cross-domain tracking (if needed)
- [ ] User ID tracking (for authenticated users)

#### Performance & UX
- [ ] Page load time tracking
- [ ] Core Web Vitals tracking
- [ ] Error boundary tracking
- [ ] API response time tracking

## Usage Examples

### Page Component
```typescript
import { useAnalytics } from '@/hooks/useAnalytics';

export const MyPage: React.FC = () => {
  // Automatic page view, scroll, and time tracking
  useAnalytics('My Page Title');
  
  return <div>...</div>;
};
```

### Form Component
```typescript
import { useFormAnalytics } from '@/hooks/useAnalytics';

export const MyForm: React.FC = () => {
  const { trackFormStart, trackFormSubmission, trackFieldInteraction } = 
    useFormAnalytics('my_form');
  
  const handleInputChange = (field: string) => {
    trackFieldInteraction(field);
    // ... field logic
  };
  
  const handleSubmit = async () => {
    trackFormStart();
    try {
      // ... submission logic
      trackFormSubmission(true);
    } catch (error) {
      trackFormSubmission(false);
    }
  };
  
  return <form onSubmit={handleSubmit}>...</form>;
};
```

### Button/CTA Component
```typescript
import { analytics } from '@/services/analytics';

const handleCTAClick = () => {
  analytics.trackCTAClick(
    'Book Consultation',
    'hero_section',
    '/contact'
  );
  // ... navigation logic
};
```

### Custom Event Tracking
```typescript
import { analytics } from '@/services/analytics';

// Track any custom event
analytics.trackEvent({
  action: 'custom_action',
  category: 'category_name',
  label: 'event_label',
  value: 100
});

// Track specific interactions
analytics.trackContentInteraction('gallery', 'before_after', 'view');
analytics.trackServiceView('biofield_tuning');
analytics.trackFileDownload('disclaimer.pdf', 'pdf');
```

## Google Analytics 4 Dashboard Setup

### Recommended Events to Monitor

#### Conversions (Set these as conversion events in GA4)
1. `generate_lead` - Contact form submissions
2. `schedule_appointment` - Appointment bookings
3. `sign_up` - Newsletter signups
4. `purchase` - Payment completions

#### Key Metrics to Track
- **Engagement Rate**: Pages per session, scroll depth, time on page
- **Form Performance**: Start rate, completion rate, abandonment rate
- **Service Interest**: Service page views, service inquiries
- **Navigation Patterns**: Click paths, most used nav items
- **Mobile vs Desktop**: Usage patterns, menu interactions
- **Error Rate**: 404 errors, exception rates

### Custom Reports to Create

1. **Form Funnel Report**
   - Form starts → Field interactions → Submissions

2. **Service Interest Report**
   - Service views → Service inquiries → Appointments booked

3. **User Journey Report**
   - Landing page → Content interactions → Conversions

4. **Engagement Quality Report**
   - Scroll depth → Time on page → Pages per session

## Environment Variables

The analytics service uses the environment variable:
```
VITE_GOOGLE_ANALYTICS_MEASUREMENT_ID=G-KN4JHFTG1H
```

Stored in `.env.local` (not committed to git)

## Development vs Production

### Development Mode
- All events logged to console
- No data sent to Google Analytics
- Useful for debugging tracking implementation

### Production Mode
- Events sent to Google Analytics
- Console logging disabled
- Full tracking enabled

## Testing Analytics

### Manual Testing
1. Open Chrome DevTools
2. Go to Network tab
3. Filter by "google-analytics"
4. Interact with the site
5. Verify analytics requests are being sent

### GA4 DebugView
1. Install Google Analytics Debugger extension
2. Enable debug mode
3. Open GA4 property → DebugView
4. See events in real-time

### Validation Checklist
- [ ] Page views tracked on navigation
- [ ] Form interactions tracked
- [ ] Button clicks tracked
- [ ] Scroll depth tracked
- [ ] Time on page tracked
- [ ] Conversions tracked
- [ ] 404 errors tracked
- [ ] Mobile menu interactions tracked

## Data Privacy & Compliance

### GDPR Compliance
- No PII (Personal Identifiable Information) is tracked
- User emails/names are NOT sent to analytics
- Consider adding cookie consent banner if serving EU users

### Data Retention
- Configure retention settings in GA4 admin
- Recommended: 14 months for standard analytics

## Maintenance

### Regular Reviews
- Monthly: Review conversion rates and form performance
- Quarterly: Analyze user journeys and optimize
- Annually: Review and update tracking strategy

### When to Update Tracking
- New features added to the site
- New forms or CTAs added
- Changes to conversion goals
- New services or content types

## Support & Documentation

- **Google Analytics Help**: https://support.google.com/analytics
- **GA4 Documentation**: https://developers.google.com/analytics/devguides/collection/ga4
- **Measurement Protocol**: https://developers.google.com/analytics/devguides/collection/protocol/ga4

## Troubleshooting

### Events Not Showing in GA4
1. Check that you're in production mode
2. Verify measurement ID is correct
3. Check browser console for errors
4. Ensure ad blockers are disabled for testing
5. Check GA4 DebugView for real-time events

### Page Views Not Tracking
1. Verify `send_page_view: false` is set in gtag config
2. Check that `useAnalytics` hook is called on each page
3. Verify route changes trigger the hook

### Form Tracking Issues
1. Check that form analytics hooks are properly implemented
2. Verify field names match tracking calls
3. Check success/failure paths both track appropriately

---

**Last Updated:** October 27, 2025
**Version:** 1.0
**Owner:** Voltage and Vibes Development Team

