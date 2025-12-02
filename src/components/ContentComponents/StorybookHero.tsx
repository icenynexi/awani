// =============================================================================
// STORYBOOK HERO COMPONENT
// =============================================================================
// A hero component that displays multiple components as book pages with
// page-turning animation from left to right

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ContentComponent } from '@/types';
import { ContentRenderer } from '@/components/ContentRenderer';
import './StorybookHero.scss';

interface StorybookHeroProps {
  component: ContentComponent;
}

/**
 * Storybook Hero Component
 * Displays components as book pages with left-to-right navigation
 */
export const StorybookHero: React.FC<StorybookHeroProps> = ({ component }) => {
  const { id, metadata } = component;
  
  // Get pages from metadata - each page is a full component
  const pages: ContentComponent[] = metadata?.pages || [];
  
  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null);

  const goToPage = useCallback((pageIndex: number, dir: 'next' | 'prev') => {
    if (pageIndex < 0 || pageIndex >= pages.length || isTurning) return;
    
    setDirection(dir);
    setIsTurning(true);
    
    setTimeout(() => {
      setCurrentPage(pageIndex);
      setIsTurning(false);
      setDirection(null);
    }, 600); // Match animation duration
  }, [pages.length, isTurning]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isTurning) return;
      
      if (e.key === 'ArrowLeft' && currentPage > 0) {
        goToPage(currentPage - 1, 'prev');
      } else if (e.key === 'ArrowRight' && currentPage < pages.length - 1) {
        goToPage(currentPage + 1, 'next');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, pages.length, isTurning, goToPage]);

  // Handle swipe gestures for touch devices
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    if (isTurning) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentPage < pages.length - 1) {
      goToPage(currentPage + 1, 'next');
    }
    if (isRightSwipe && currentPage > 0) {
      goToPage(currentPage - 1, 'prev');
    }
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      goToPage(currentPage + 1, 'next');
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1, 'prev');
    }
  };

  if (pages.length === 0) {
    return null;
  }

  // Calculate page indices for display
  const getPageIndices = () => {
    const indices: { left: number | null; center: number; right: number | null } = {
      left: currentPage > 0 ? currentPage - 1 : null,
      center: currentPage,
      right: currentPage < pages.length - 1 ? currentPage + 1 : null,
    };
    return indices;
  };

  const pageIndices = getPageIndices();
  const showPrevButton = currentPage > 0;
  const showNextButton = currentPage < pages.length - 1;

  return (
    <section 
      id={id} 
      className="storybook-hero"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="storybook-container">
        {/* Navigation Arrows */}
        {showPrevButton && (
          <button
            className="storybook-nav storybook-nav-prev"
            onClick={prevPage}
            aria-label="Previous page"
            disabled={isTurning}
            type="button"
          >
            <ChevronLeft size={32} />
          </button>
        )}

        {showNextButton && (
          <button
            className="storybook-nav storybook-nav-next"
            onClick={nextPage}
            aria-label="Next page"
            disabled={isTurning}
            type="button"
          >
            <ChevronRight size={32} />
          </button>
        )}

        {/* Book Container */}
        <div className="storybook-book">
          {/* Left Page (Previous) */}
          {pageIndices.left !== null && (
            <div className={`storybook-page storybook-page-left ${direction === 'prev' && isTurning ? 'turning' : ''}`}>
              <div className="storybook-page-content">
                <ContentRenderer components={[pages[pageIndices.left]]} />
              </div>
            </div>
          )}

          {/* Center Page (Current) */}
          <div className={`storybook-page storybook-page-center ${direction ? `turning-${direction}` : ''} ${isTurning ? 'is-turning' : ''}`}>
            <div className="storybook-page-content">
              <ContentRenderer components={[pages[pageIndices.center]]} />
            </div>
          </div>

          {/* Right Page (Next) */}
          {pageIndices.right !== null && (
            <div className={`storybook-page storybook-page-right ${direction === 'next' && isTurning ? 'turning' : ''}`}>
              <div className="storybook-page-content">
                <ContentRenderer components={[pages[pageIndices.right]]} />
              </div>
            </div>
          )}
        </div>

        {/* Page Indicator Dots */}
        {pages.length > 1 && (
          <div className="storybook-indicators">
            {pages.map((_, index) => (
              <button
                key={index}
                className={`storybook-indicator ${index === currentPage ? 'active' : ''}`}
                onClick={() => goToPage(index, index > currentPage ? 'next' : 'prev')}
                aria-label={`Go to page ${index + 1}`}
                disabled={isTurning}
                type="button"
              >
                <span className="sr-only">Page {index + 1}</span>
              </button>
            ))}
          </div>
        )}

        {/* Page Counter */}
        <div className="storybook-counter">
          Page {currentPage + 1} of {pages.length}
        </div>
      </div>
    </section>
  );
};

export default StorybookHero;

