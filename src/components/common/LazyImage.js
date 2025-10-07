import React, { useState, useCallback } from 'react';
import './LazyImage.css';

const LazyImage = ({ 
  src, 
  alt, 
  className = '', 
  placeholder = null,
  onLoad = null,
  onError = null,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback((e) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  }, [onLoad]);

  const handleError = useCallback((e) => {
    setHasError(true);
    if (onError) onError(e);
  }, [onError]);

  if (hasError) {
    return (
      <div className={`lazy-image-error ${className}`} {...props}>
        <i className="fas fa-image" />
        <span>Image failed to load</span>
      </div>
    );
  }

  return (
    <div className={`lazy-image-container ${className}`} {...props}>
      {!isLoaded && placeholder && (
        <div className="lazy-image-placeholder">
          {placeholder}
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`lazy-image ${isLoaded ? 'loaded' : 'loading'}`}
        onLoad={handleLoad}
        onError={handleError}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default LazyImage;