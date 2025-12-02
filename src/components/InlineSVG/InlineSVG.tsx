// =============================================================================
// INLINE SVG COMPONENT - SEO OPTIMIZED
// =============================================================================

import React, { useState, useEffect } from 'react';

interface InlineSVGProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
  fallback?: React.ReactNode;
}

export const InlineSVG: React.FC<InlineSVGProps> = ({
  src,
  alt,
  title,
  className = '',
  width = 24,
  height = 24,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden = false,
  fallback = null,
}) => {
  const [svgContent, setSvgContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSVG = async () => {
      try {
        setLoading(true);
        setError(false);
        
        const response = await fetch(src);
        if (!response.ok) {
          throw new Error(`Failed to load SVG: ${response.status}`);
        }
        
        const svgText = await response.text();
        setSvgContent(svgText);
      } catch (err) {
        console.error('Error loading SVG:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSVG();
  }, [src]);

  if (loading) {
    return (
      <div 
        className={`svg-loading ${className}`}
        style={{ width, height }}
        aria-label={ariaLabel || alt}
        aria-hidden={ariaHidden}
      >
        <div className="spinner" />
      </div>
    );
  }

  if (error || !svgContent) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <img
        src={src}
        alt={alt}
        title={title || alt}
        className={`svg-fallback ${className}`}
        width={width}
        height={height}
        aria-label={ariaLabel || alt}
        aria-hidden={ariaHidden}
        loading="lazy"
        decoding="async"
      />
    );
  }

  // Parse and optimize the SVG content
  const optimizedSVG = svgContent
    .replace(/<svg[^>]*>/, `<svg width="${width}" height="${height}" class="inline-svg ${className}" aria-label="${ariaLabel || alt}" ${ariaHidden ? 'aria-hidden="true"' : ''}>`)
    .replace(/<title>.*?<\/title>/g, title ? `<title>${title}</title>` : '')
    .replace(/<desc>.*?<\/desc>/g, `<desc>${alt}</desc>`);

  return (
    <div
      className={`inline-svg-container ${className}`}
      style={{ width, height }}
      dangerouslySetInnerHTML={{ __html: optimizedSVG }}
    />
  );
};

export default InlineSVG;
