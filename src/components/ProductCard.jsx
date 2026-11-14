import React from 'react';
import { Eye, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProductCard({ product, onViewDetails, onEnquire }) {
  return (
    <div className="fmcg-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#FFFFFF' }}>
      {/* Image Header with Badge */}
      <div style={{ 
        position: 'relative', 
        height: '240px', 
        background: '#F8FAFC', 
        overflow: 'hidden', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        borderBottom: '1px solid #F1F5F9'
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.65rem', transition: 'transform 0.4s ease' }}
          className="product-img"
        />
        
        {product.badge && (
          <span 
            className="badge-tag badge-aqua" 
            style={{ position: 'absolute', top: '12px', left: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          >
            <Sparkles size={12} />
            {product.badge}
          </span>
        )}

        <span 
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(30, 58, 138, 0.85)',
            color: '#FFFFFF',
            fontSize: '0.75rem',
            padding: '0.25rem 0.6rem',
            borderRadius: '6px',
            backdropFilter: 'blur(4px)',
            fontWeight: 600
          }}
        >
          {product.categoryName}
        </span>
      </div>

      {/* Body Content */}
      <div style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem', fontFamily: 'Outfit', color: '#0F172A', lineHeight: 1.3 }}>
          {product.name}
        </h3>
        
        <p style={{ fontSize: '0.85rem', color: '#1E3A8A', fontWeight: 600, marginBottom: '0.75rem' }}>
          {product.subtitle}
        </p>

        <p style={{ fontSize: '0.875rem', color: '#334155', lineHeight: 1.5, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </p>

        {/* Key Benefit Highlight */}
        {product.benefits && product.benefits[0] && (
          <div style={{
            background: '#ECFEFF',
            borderLeft: '3px solid #06B6D4',
            padding: '0.5rem 0.75rem',
            borderRadius: '0 8px 8px 0',
            fontSize: '0.8125rem',
            color: '#0891B2',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            <CheckCircle2 size={14} style={{ color: '#06B6D4', flexShrink: 0 }} />
            <span><strong>Key Benefit:</strong> {product.benefits[0]}</span>
          </div>
        )}

        {/* Available Sizes Tags */}
        <div style={{ marginTop: 'auto', marginBottom: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            Available Sizes:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {product.availableSizes.map((size, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.75rem',
                  background: '#F1F5F9',
                  color: '#0F172A',
                  padding: '0.2rem 0.55rem',
                  borderRadius: '4px',
                  fontWeight: 500,
                  border: '1px solid #E2E8F0'
                }}
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <button
            onClick={() => onViewDetails(product)}
            className="btn-secondary"
            style={{ padding: '0.6rem 0.5rem', fontSize: '0.8125rem' }}
          >
            <Eye size={14} />
            <span>View Specs</span>
          </button>

          <button
            onClick={() => onEnquire(product)}
            className="btn-primary"
            style={{ padding: '0.6rem 0.5rem', fontSize: '0.8125rem' }}
          >
            <Send size={14} />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </div>
  );
}
