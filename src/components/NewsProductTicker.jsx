import React from 'react';
import { Sparkles, Send } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function NewsProductTicker({ onViewDetails, onEnquire }) {
  // Duplicate products array for seamless infinite looping
  const tickerProducts = [...PRODUCTS, ...PRODUCTS];

  return (
    <div style={{
      background: 'linear-gradient(90deg, #0F172A 0%, #1E3A8A 50%, #0F172A 100%)',
      color: '#FFFFFF',
      padding: '0.85rem 0',
      borderTop: '2px solid #06B6D4',
      borderBottom: '2px solid #06B6D4',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 -10px 25px rgba(0,0,0,0.15)'
    }}>
      {/* Ticker Header Ribbon */}
      <div className="container" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{
            background: '#06B6D4',
            color: '#FFFFFF',
            fontSize: '0.75rem',
            fontWeight: 800,
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 2px 8px rgba(6,182,212,0.4)'
          }}>
            <Sparkles size={13} /> LIVE PRODUCT TICKER
          </span>
        </div>

        <span style={{ fontSize: '0.8rem', color: '#94A3B8' }} className="desktop-only">
          (Hover to pause scrolling)
        </span>
      </div>

      {/* Ticker Track */}
      <div className="news-ticker-container">
        <div className="news-ticker-track">
          {tickerProducts.map((product, idx) => (
            <div 
              key={`${product.id}-${idx}`}
              className="news-ticker-item"
              onClick={() => onViewDetails(product)}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '8px',
                overflow: 'hidden',
                flexShrink: 0,
                background: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2px'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                />
              </div>

              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                  {product.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#06B6D4', fontWeight: 600 }}>
                  Sizes: {product.availableSizes.slice(0, 2).join(', ')}
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEnquire(product);
                }}
                style={{
                  background: 'rgba(6, 182, 212, 0.2)',
                  color: '#ECFEFF',
                  border: '1px solid #06B6D4',
                  borderRadius: '6px',
                  padding: '0.2rem 0.55rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  marginLeft: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                className="ticker-enquire-btn"
              >
                <Send size={11} />
                <span>Enquire</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Animation Keyframes */}
      <style>{`
        .news-ticker-container {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
        }

        .news-ticker-track {
          display: inline-flex;
          gap: 1.25rem;
          animation: newsTicker 35s linear infinite;
        }

        .news-ticker-container:hover .news-ticker-track {
          animation-play-state: paused;
        }

        .news-ticker-item {
          display: inline-flex;
          alignItems: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.45rem 0.85rem;
          borderRadius: 12px;
          cursor: pointer;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }

        .news-ticker-item:hover {
          background: rgba(6, 182, 212, 0.18);
          border-color: #06B6D4;
          transform: translateY(-2px);
        }

        .ticker-enquire-btn:hover {
          background: #06B6D4 !important;
          color: #FFFFFF !important;
        }

        @keyframes newsTicker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .desktop-only {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
