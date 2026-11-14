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
        className="modal-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          maxWidth: '900px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          padding: 'clamp(1.25rem, 3.5vw, 2rem)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: '#F1F5F9',
            color: '#0F172A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            border: 'none',
            cursor: 'pointer'
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(1.25rem, 3vw, 2rem)' }}>
          
          {/* Left Column: Product Visual */}
          <div>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              height: 'clamp(240px, 45vw, 360px)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.75rem' }}
              />
              <span className="badge-tag badge-aqua" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                <Sparkles size={12} />
                {product.categoryName}
              </span>
            </div>

            {/* Fragrance Variants if applicable */}
            {product.fragrances && (
              <div style={{ marginTop: '1rem' }}>
                <div style={{ fontSize: '0.785rem', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Droplet size={13} style={{ color: '#06B6D4' }} /> Available Fragrance Variants:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {product.fragrances.map((frag, idx) => (
                    <span key={idx} style={{ background: '#ECFEFF', color: '#0891B2', border: '1px solid #A5F3FC', padding: '0.25rem 0.65rem', borderRadius: '20px', fontSize: '0.785rem', fontWeight: 600 }}>
                      🌸 {frag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Product Details & Specs */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.35rem, 3.5vw, 1.85rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.3rem' }}>
              {product.name}
            </h2>
            
            <p style={{ fontSize: '0.9rem', color: '#1E3A8A', fontWeight: 600, marginBottom: '0.75rem' }}>
              {product.subtitle}
            </p>

            <p style={{ fontSize: '0.875rem', color: '#334155', lineHeight: 1.55, marginBottom: '1.25rem' }}>
              {product.description}
            </p>

            {/* Size Selector */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.785rem', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Select Package Size for Enquiry:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: '0.45rem 0.8rem',
                      borderRadius: '8px',
                      border: selectedSize === size ? '2px solid #06B6D4' : '1.5px solid #CBD5E1',
                      background: selectedSize === size ? '#ECFEFF' : '#FFFFFF',
                      color: selectedSize === size ? '#0891B2' : '#334155',
                      fontWeight: selectedSize === size ? 700 : 500,
                      fontSize: '0.825rem',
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
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '0.825rem', fontWeight: 700, color: '#0F172A', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Key Features:
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {product.keyFeatures.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.825rem', color: '#334155' }}>
                      <CheckCircle2 size={15} style={{ color: '#06B6D4', flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Direct Enquiry Buttons - Responsive */}
            <div className="btn-responsive-group" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <button
                onClick={() => {
                  onClose();
                  onEnquireProduct(product, selectedSize);
                }}
                className="btn-primary"
                style={{ flexGrow: 1, padding: '0.75rem 1.15rem', fontSize: '0.875rem' }}
              >
                <Send size={15} />
                <span>Enquire For {selectedSize || 'This Product'}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ padding: '0.75rem 1.15rem', fontSize: '0.875rem' }}
              >
                <MessageSquare size={15} />
                <span>WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Tabs: Usage, Applications, Safety */}
        <div style={{ borderTop: '1px solid #E2E8F0', marginTop: '1.5rem', paddingTop: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          
          {product.usageInstructions && (
            <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <div style={{ fontWeight: 700, fontSize: '0.825rem', color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Info size={15} style={{ color: '#06B6D4' }} /> How to Use
              </div>
              <p style={{ fontSize: '0.785rem', color: '#475569', lineHeight: 1.45 }}>
                {product.usageInstructions}
              </p>
            </div>
          )}

          {product.applications && (
            <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <div style={{ fontWeight: 700, fontSize: '0.825rem', color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Layers size={15} style={{ color: '#1E3A8A' }} /> Ideal Surfaces
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {product.applications.map((app, idx) => (
                  <span key={idx} style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.725rem', color: '#334155' }}>
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.safetyInfo && (
            <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <div style={{ fontWeight: 700, fontSize: '0.825rem', color: '#0F172A', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <ShieldAlert size={15} style={{ color: '#E11D48' }} /> Safety Note
              </div>
              <p style={{ fontSize: '0.785rem', color: '#475569', lineHeight: 1.45 }}>
                {product.safetyInfo}
              </p>
            </div>
          )}

        </div>

        {/* Related Products within Same Category */}
        {relatedProducts.length > 0 && (
          <div style={{ borderTop: '1px solid #E2E8F0', marginTop: '1.25rem', paddingTop: '1.25rem' }}>
            <h4 style={{ fontSize: '0.925rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.75rem' }}>
              More in {product.categoryName}
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              {relatedProducts.map(rel => (
                <div 
                  key={rel.id} 
                  onClick={() => onViewDetails(rel)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.65rem',
                    background: '#F8FAFC',
                    borderRadius: '10px',
                    border: '1px solid #E2E8F0',
                    cursor: 'pointer'
                  }}
                >
                  <img src={rel.image} alt={rel.name} style={{ width: '42px', height: '42px', objectFit: 'contain', borderRadius: '6px', background: '#FFFFFF' }} />
                  <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{rel.name}</div>
                    <div style={{ fontSize: '0.725rem', color: '#06B6D4' }}>View Details</div>
                  </div>
                  <ArrowRight size={13} style={{ color: '#94A3B8' }} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
