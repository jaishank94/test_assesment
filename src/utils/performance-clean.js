/**
 * Performance Optimization Utilities
 * Professional-grade optimizations for React applications
 */

import { memo, useMemo, useCallback } from 'react';

// Debounce utility for performance optimization
export const debounce = (func, wait, immediate = false) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func.apply(this, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(this, args);
  };
};

// Throttle utility for scroll and resize events
export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// HOC for memoizing components
export const withMemo = (Component, areEqual) => {
  return memo(Component, areEqual);
};

// Optimized image preloader
export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = reject;
    img.src = src;
  });
};

// Performance monitoring
export const measurePerformance = (name, fn) => {
  return (...args) => {
    const start = performance.now();
    const result = fn.apply(this, args);
    const end = performance.now();
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`${name} took ${end - start} milliseconds`);
    }
    
    return result;
  };
};

// Memory leak prevention
export const createCleanupManager = () => {
  const cleanupFunctions = new Set();
  
  return {
    add: (cleanup) => {
      if (typeof cleanup === 'function') {
        cleanupFunctions.add(cleanup);
      }
    },
    cleanup: () => {
      cleanupFunctions.forEach(cleanup => {
        try {
          cleanup();
        } catch (error) {
          console.warn('Cleanup function failed:', error);
        }
      });
      cleanupFunctions.clear();
    }
  };
};

// Optimized event listeners
export const createOptimizedEventListener = (element, event, handler, options = {}) => {
  const optimizedHandler = throttle(handler, options.throttle || 16);
  const finalHandler = options.passive !== false 
    ? optimizedHandler 
    : (e) => {
        e.preventDefault();
        optimizedHandler(e);
      };
  
  element.addEventListener(event, finalHandler, {
    passive: options.passive !== false,
    capture: options.capture || false,
    once: options.once || false
  });
  
  return () => element.removeEventListener(event, finalHandler);
};

// React performance hooks
export const useOptimizedCallback = (callback, deps) => {
  return useCallback(callback, deps);
};

export const useOptimizedMemo = (factory, deps) => {
  return useMemo(factory, deps);
};

// Component display name helper
export const setDisplayName = (Component, name) => {
  Component.displayName = name;
  return Component;
};