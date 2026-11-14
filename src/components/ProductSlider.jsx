import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductSlider({ products, onViewDetails, onEnquire }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, products.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  return (
    <section 
      className="section-padding" 
      style={{ background: '#F8FAFC', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h2 style={{ color: '#0F172A', fontSize: '2.1rem', fontFamily: 'Outfit', fontWeight: 800 }}>
              Explore All Cleaning Products
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem' }}>
              Swipe or click the arrows to browse our complete range of household cleaning solutions.
            </p>
          </div>

          {/* Navigation Controls */}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button
              onClick={handlePrev}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1.5px solid #CBD5E1',
                color: '#0F172A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.25s ease'
              }}
              aria-label="Previous product"
              className="slider-nav-btn"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={handleNext}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #06B6D4, #1E3A8A)',
                border: 'none',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(6, 182, 212, 0.35)',
                transition: 'all 0.25s ease'
              }}
              aria-label="Next product"
              className="slider-nav-btn"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Carousel Slider Window */}
        <div 
          ref={containerRef}
          style={{
            overflow: 'hidden',
            borderRadius: '24px',
            padding: '0.5rem 0.25rem'
          }}
        >
          <div style={{
            display: 'flex',
            gap: '1.75rem',
            transform: `translateX(-${currentIndex * (310 + 28)}px)`,
            transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
          }}>
            {products.map((product) => (
              <div 
                key={product.id}
                style={{
                  minWidth: '310px',
                  maxWidth: '310px',
                  flexShrink: 0
                }}
              >
                <ProductCard
                  product={product}
                  onViewDetails={onViewDetails}
                  onEnquire={onEnquire}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dots Pagination */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2.5rem' }}>
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '32px' : '10px',
                height: '10px',
                borderRadius: '5px',
                background: idx === currentIndex ? '#06B6D4' : '#CBD5E1',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              aria-label={`Go to product ${idx + 1}`}
            />
          ))}
        </div>

      </div>

      <style>{`
        .slider-nav-btn:hover {
          transform: scale(1.08);
        }
      `}</style>
    </section>
  );
}
