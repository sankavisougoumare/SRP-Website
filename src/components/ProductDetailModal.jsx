import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Send, 
  MessageSquare, 
  ShieldAlert, 
  Sparkles, 
  Info, 
  Layers, 
  Droplet,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/products';

export default function ProductDetailModal({ product, onClose, onEnquireProduct, onViewDetails }) {
  const [selectedSize, setSelectedSize] = useState(product?.availableSizes[0] || '');

  if (!product) return null;

  const whatsappMessage = `Hi Sri Raghavendra Products, I am interested in ${product.name} (${selectedSize || product.availableSizes[0]}). Please share product specifications and bulk pricing for Puducherry delivery.`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  // Find related products in same category
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 2);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          maxWidth: '900px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: '#f1f5f9',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            border: 'none',
            cursor: 'pointer'
          }}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', padding: '2rem' }} className="modal-grid">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            
            {/* Left Column: Product Visual */}
            <div>
              <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                height: '380px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }}
                />
                <span className="badge-tag badge-aqua" style={{ position: 'absolute', top: '12px', left: '12px' }}>
                  <Sparkles size={12} />
                  {product.categoryName}
                </span>
              </div>

              {/* Fragrance Variants if applicable */}
              {product.fragrances && (
                <div style={{ marginTop: '1.25rem' }}>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Droplet size={14} style={{ color: '#06B6D4' }} /> Available Fragrance Variants:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {product.fragrances.map((frag, idx) => (
                      <span key={idx} style={{ background: '#ECFEFF', color: '#0891B2', border: '1px solid #A5F3FC', padding: '0.3rem 0.75rem', borderRadius: '20px', fontSize: '0.8125rem', fontWeight: 600 }}>
                        🌸 {frag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Product Details & Specs */}
            <div>
              <h2 style={{ fontSize: '1.85rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>
                {product.name}
              </h2>
              
              <p style={{ fontSize: '0.95rem', color: '#1E3A8A', fontWeight: 600, marginBottom: '1rem' }}>
                {product.subtitle}
              </p>

              <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {product.description}
              </p>

              {/* Size Selector */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Select Package Size for Enquiry:
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '0.5rem 0.9rem',
                        borderRadius: '8px',
                        border: selectedSize === size ? '2px solid #06B6D4' : '1.5px solid #CBD5E1',
                        background: selectedSize === size ? '#ECFEFF' : '#FFFFFF',
                        color: selectedSize === size ? '#0891B2' : '#334155',
                        fontWeight: selectedSize === size ? 700 : 500,
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Features List */}
              {product.keyFeatures && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Key Features:
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {product.keyFeatures.map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: '#334155' }}>
                        <CheckCircle2 size={16} style={{ color: '#06B6D4', flexShrink: 0, marginTop: '2px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Direct Enquiry Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                <button
                  onClick={() => {
                    onClose();
                    onEnquireProduct(product, selectedSize);
                  }}
                  className="btn-primary"
                  style={{ flexGrow: 1, padding: '0.85rem 1.25rem' }}
                >
                  <Send size={16} />
                  <span>Enquire For {selectedSize || 'This Product'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                  style={{ padding: '0.85rem 1.25rem' }}
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

          {/* Bottom Tabs: Usage, Applications, Safety */}
          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            
            {product.usageInstructions && (
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0F172A', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Info size={16} style={{ color: '#06B6D4' }} /> How to Use
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.5 }}>
                  {product.usageInstructions}
                </p>
              </div>
            )}

            {product.applications && (
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0F172A', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Layers size={16} style={{ color: '#1E3A8A' }} /> Ideal Surfaces
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {product.applications.map((app, idx) => (
                    <span key={idx} style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', color: '#334155' }}>
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.safetyInfo && (
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0F172A', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldAlert size={16} style={{ color: '#E11D48' }} /> Safety Note
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.5 }}>
                  {product.safetyInfo}
                </p>
              </div>
            )}

          </div>

          {/* Related Products within Same Category */}
          {relatedProducts.length > 0 && (
            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1rem' }}>
                More in {product.categoryName}
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                {relatedProducts.map(rel => (
                  <div 
                    key={rel.id} 
                    onClick={() => onViewDetails(rel)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      background: '#F8FAFC',
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      cursor: 'pointer'
                    }}
                  >
                    <img src={rel.image} alt={rel.name} style={{ width: '48px', height: '48px', objectFit: 'contain', borderRadius: '6px', background: '#FFFFFF' }} />
                    <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{rel.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#06B6D4' }}>View Details</div>
                    </div>
                    <ArrowRight size={14} style={{ color: '#94A3B8' }} />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
