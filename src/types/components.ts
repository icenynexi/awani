// =============================================================================
// NORMALIZED COMPONENT TYPE DEFINITIONS
// =============================================================================
// Discriminated union types for content components
// Each component type has its own specific configuration

import type { LayoutConfig, DisplayConfig } from './layout';
import type { ActionConfig } from '@/utils/actionHandler';

/**
 * Base component interface
 * All components extend this
 */
export interface BaseContentComponent {
  id: string;
  order: number;
  layout: LayoutConfig;
  display: DisplayConfig;
  createdAt: string;  // ISO 8601 string
  updatedAt: string;  // ISO 8601 string
}

/**
 * Content block for text-based components
 */
export interface ContentBlock {
  title?: string;
  subtitle?: string;
  body?: string;
  description?: string;
}

/**
 * Media configuration
 */
export interface MediaConfig {
  image?: string;
  video?: string;
  alt?: string;
  caption?: string;
}

// =============================================================================
// HERO COMPONENT
// =============================================================================

export interface HeroComponent extends BaseContentComponent {
  type: 'hero';
  content: {
    title: string;
    subtitle?: string;
    body: string;
  };
  media?: MediaConfig;
  actions: ActionConfig[];
}

// =============================================================================
// TEXT COMPONENT
// =============================================================================

export interface TextComponent extends BaseContentComponent {
  type: 'text';
  content: {
    title?: string;
    body: string;  // Supports HTML
  };
  media?: MediaConfig;
}

// =============================================================================
// CARD COMPONENT
// =============================================================================

export interface CardItemConfig {
  id?: string;
  title: string;
  subtitle?: string;
  body?: string;
  image?: string;
  actions?: ActionConfig[];
  metadata?: Record<string, unknown>;  // For custom data (e.g., technologies, features)
}

export interface CardComponent extends BaseContentComponent {
  type: 'card';
  content: {
    title: string;
    description?: string;
  };
  items: CardItemConfig[];
}

// =============================================================================
// FEATURES COMPONENT
// =============================================================================

export interface FeatureItemConfig {
  id?: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

export interface FeaturesComponent extends BaseContentComponent {
  type: 'features';
  content: {
    title: string;
    description?: string;
  };
  items: FeatureItemConfig[];
}

// =============================================================================
// STATS COMPONENT
// =============================================================================

export interface StatItemConfig {
  id?: string;
  number: string;
  label: string;
  description?: string;
  suffix?: string;
  prefix?: string;
}

export interface StatsComponent extends BaseContentComponent {
  type: 'stats';
  content: {
    title?: string;
    description?: string;
  };
  items: StatItemConfig[];
}

// =============================================================================
// CTA COMPONENT
// =============================================================================

export interface CTAComponent extends BaseContentComponent {
  type: 'cta';
  content: {
    title: string;
    body: string;
  };
  media?: MediaConfig;
  actions: ActionConfig[];
}

// =============================================================================
// TESTIMONIAL COMPONENT
// =============================================================================

export interface TestimonialItemConfig {
  id?: string;
  name: string;
  role: string;
  company?: string;
  body: string;
  avatar?: string;
  rating?: number;
}

export interface TestimonialComponent extends BaseContentComponent {
  type: 'testimonial';
  content: {
    title: string;
    description?: string;
  };
  items: TestimonialItemConfig[];
}

// =============================================================================
// GALLERY COMPONENT
// =============================================================================

export interface GalleryItemConfig {
  id?: string;
  image: string;
  alt: string;
  title?: string;
  description?: string;
  link?: string;
}

export interface GalleryComponent extends BaseContentComponent {
  type: 'gallery';
  content: {
    title?: string;
    description?: string;
  };
  items: GalleryItemConfig[];
  settings?: {
    imageHeight?: string;
    showTitles?: boolean;
    showDescriptions?: boolean;
  };
}

// =============================================================================
// STORY GALLERY COMPONENT
// =============================================================================

export interface StoryGalleryItemConfig {
  id: string;
  title: string;
  description?: string;
  image: string;
  category?: string;
  tags?: string[];
  action?: ActionConfig;
}

export interface StoryGalleryComponent extends BaseContentComponent {
  type: 'story-gallery';
  content: {
    title: string;
    description?: string;
  };
  items: StoryGalleryItemConfig[];
  settings?: {
    showTitles?: boolean;
    showDescriptions?: boolean;
    showCategories?: boolean;
    showTags?: boolean;
    imageHeight?: string;
  };
  actions?: ActionConfig[];
}

// =============================================================================
// TIMELINE COMPONENT
// =============================================================================

export interface TimelineItemConfig {
  id?: string;
  date: string;
  title: string;
  body: string;
  icon?: string;
  image?: string;
}

export interface TimelineComponent extends BaseContentComponent {
  type: 'timeline';
  content: {
    title?: string;
    description?: string;
  };
  items: TimelineItemConfig[];
}

// =============================================================================
// PRICING COMPONENT
// =============================================================================

export interface PricingTierConfig {
  id?: string;
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  popular?: boolean;
  action?: ActionConfig;
}

export interface PricingComponent extends BaseContentComponent {
  type: 'pricing';
  content: {
    title: string;
    description?: string;
  };
  items: PricingTierConfig[];
}

// =============================================================================
// FAQ COMPONENT
// =============================================================================

export interface FAQItemConfig {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FAQComponent extends BaseContentComponent {
  type: 'faq';
  content: {
    title: string;
    description?: string;
  };
  items: FAQItemConfig[];
}

// =============================================================================
// TEAM COMPONENT
// =============================================================================

export interface TeamMemberConfig {
  id?: string;
  name: string;
  role: string;
  bio?: string;
  avatar?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

export interface TeamComponent extends BaseContentComponent {
  type: 'team';
  content: {
    title: string;
    description?: string;
  };
  items: TeamMemberConfig[];
}

// =============================================================================
// LOGO CLOUD COMPONENT
// =============================================================================

export interface LogoItemConfig {
  id?: string;
  name: string;
  logo: string;
  url?: string;
  alt?: string;
}

export interface LogoCloudComponent extends BaseContentComponent {
  type: 'logo-cloud';
  content: {
    title?: string;
    description?: string;
  };
  items: LogoItemConfig[];
}

// =============================================================================
// NEWSLETTER COMPONENT
// =============================================================================

export interface NewsletterComponent extends BaseContentComponent {
  type: 'newsletter';
  content: {
    title: string;
    body: string;
    successMessage?: string;
    errorMessage?: string;
  };
  settings: {
    placeholder?: string;
    buttonLabel?: string;
    endpoint?: string;
  };
}

// =============================================================================
// IMAGE SHOWCASE COMPONENT
// =============================================================================

export interface ImageShowcaseComponent extends BaseContentComponent {
  type: 'image-showcase';
  content: {
    title: string;
    body: string;
  };
  media: MediaConfig;
  actions: ActionConfig[];
}

// =============================================================================
// BENEFITS COMPONENT
// =============================================================================

export interface BenefitItemConfig {
  id?: string;
  title: string;
  description: string;
  icon?: string;
  highlight?: boolean;
  conditions?: string[];
}

export interface BenefitsComponent extends BaseContentComponent {
  type: 'benefits';
  content: {
    title: string;
    description?: string;
  };
  items: BenefitItemConfig[];
}

// =============================================================================
// DISCRIMINATED UNION
// =============================================================================

/**
 * Main ContentComponent type
 * Discriminated union of all component types
 */
export type ContentComponent =
  | HeroComponent
  | TextComponent
  | CardComponent
  | FeaturesComponent
  | StatsComponent
  | CTAComponent
  | TestimonialComponent
  | GalleryComponent
  | StoryGalleryComponent
  | TimelineComponent
  | PricingComponent
  | FAQComponent
  | TeamComponent
  | LogoCloudComponent
  | NewsletterComponent
  | ImageShowcaseComponent
  | BenefitsComponent;

/**
 * Component type string literals
 */
export type ComponentType = ContentComponent['type'];

/**
 * Type guard to check component type
 */
export function isComponentType<T extends ComponentType>(
  component: ContentComponent,
  type: T
): component is Extract<ContentComponent, { type: T }> {
  return component.type === type;
}

/**
 * Get default layout for component type
 */
export function getDefaultLayout(type: ComponentType): Partial<LayoutConfig> {
  const defaults: Record<ComponentType, Partial<LayoutConfig>> = {
    'hero': { fullWidth: true, padding: 'xl', alignment: 'center' },
    'text': { fullWidth: false, padding: 'lg', alignment: 'left' },
    'card': { fullWidth: false, padding: 'lg', columns: 3, gap: 'lg' },
    'features': { fullWidth: false, padding: 'lg', columns: 3, gap: 'md' },
    'stats': { fullWidth: false, padding: 'lg', columns: 4, gap: 'lg' },
    'cta': { fullWidth: true, padding: 'xl', alignment: 'center' },
    'testimonial': { fullWidth: false, padding: 'lg', columns: 3, gap: 'lg' },
    'gallery': { fullWidth: false, padding: 'lg', columns: 3, gap: 'md' },
    'story-gallery': { fullWidth: false, padding: 'lg', columns: 3, gap: 'lg' },
    'timeline': { fullWidth: false, padding: 'lg', columns: 1 },
    'pricing': { fullWidth: false, padding: 'lg', columns: 3, gap: 'lg' },
    'faq': { fullWidth: false, padding: 'lg', columns: 1 },
    'team': { fullWidth: false, padding: 'lg', columns: 4, gap: 'lg' },
    'logo-cloud': { fullWidth: false, padding: 'md', columns: 6, gap: 'lg' },
    'newsletter': { fullWidth: false, padding: 'lg', alignment: 'center' },
    'image-showcase': { fullWidth: true, padding: 'xl', alignment: 'center' },
    'benefits': { fullWidth: false, padding: 'lg', columns: 3, gap: 'lg' },
  };
  
  return defaults[type] || {};
}

