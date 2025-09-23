"use client";

import { useEffect, useRef, useState } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

interface ScrollAnimationState {
  isVisible: boolean;
  hasTriggered: boolean;
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0
  } = options;

  const elementRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<ScrollAnimationState>({
    isVisible: false,
    hasTriggered: false
  });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;

        setState(prevState => {
          const shouldTrigger = isVisible && (!triggerOnce || !prevState.hasTriggered);

          if (shouldTrigger && delay > 0) {
            // Add delay for staggered animations
            setTimeout(() => {
              setState(prev => ({
                isVisible: true,
                hasTriggered: triggerOnce ? true : prev.hasTriggered
              }));
            }, delay);
          } else if (shouldTrigger) {
            setState({
              isVisible: true,
              hasTriggered: triggerOnce ? true : prevState.hasTriggered
            });
          } else if (!triggerOnce) {
            setState({
              isVisible: false,
              hasTriggered: prevState.hasTriggered
            });
          }

          return {
            isVisible: shouldTrigger ? true : prevState.isVisible,
            hasTriggered: shouldTrigger && triggerOnce ? true : prevState.hasTriggered
          };
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce, delay]);

  return {
    ref: elementRef,
    isVisible: state.isVisible,
    hasTriggered: state.hasTriggered
  };
}

// Predefined animation variants
export const scrollAnimationVariants = {
  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  fadeInRight: {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: 'easeOut' }
  },
  slideInFromBottom: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: 'easeOut' }
  },
  bounceIn: {
    initial: { opacity: 0, scale: 0.3 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: 'easeOut', type: 'spring', bounce: 0.4 }
  }
};