import React, { useState } from 'react';
import { 
  Layers, 
  Utensils, 
  Shirt, 
  Wind,
  ShieldCheck, 
  ShowerHead, 
  Sun, 
  Droplets, 
  Sparkles,
  Flame,
  CheckCircle2, 
  Eye, 
  Send
} from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function InteractiveProductFinder({ onViewDetails, onEnquire }) {
  const [selectedOptionId, setSelectedOptionId] = useState('floor');

  // Surface options corresponding directly to authentic SRP products
  const options = [
    { id: 'floor', label: 'Herbal Floor', icon: Layers, description: 'Marble, vitrified tiles & granite', productId: 'srp-herbal-floor-cleaner-white' },
    { id: 'blackfloor', label: 'Black Disinfectant', icon: ShieldCheck, description: 'Heavy duty drain & outdoor floor disinfection', productId: 'srp-black-floor-cleaner' },
    { id: 'glass', label: 'Glass & Mirrors', icon: Sun, description: 'Windows, mirrors & screens', productId: 'srp-glass-cleaner' },
    { id: 'dishes', label: 'Dish Wash', icon: Utensils, description: 'Cookware, steel & glassware', productId: 'srp-lemon-dishwash' },
    { id: 'clothes', label: 'Laundry Detergent', icon: Shirt, description: 'Liquid detergent for washing', productId: 'srp-detergent-liquid' },
    { id: 'conditioner', label: 'Fabric Softener', icon: Wind, description: 'Towels, bedsheets & apparel', productId: 'srp-fabric-conditioner' },
    { id: 'soapoil', label: 'Soap Oil', icon: Droplets, description: 'Heavy duty multi-surface gel', productId: 'srp-soap-oil' },
    { id: 'kitchen', label: 'Kitchen & Multi', icon: Flame, description: 'Counters, stovetops & tables', productId: 'srp-multipurpose-cleaner' },
    { id: 'freshner', label: 'Room Freshener', icon: Sparkles, description: 'Living room & office fragrance', productId: 'srp-room-freshner' },
    { id: 'rosewater', label: 'Puja Rose Water', icon: Sparkles, description: 'Special puja rose water (பன்னீர்)', productId: 'srp-rose-water' },
    { id: 'toilet', label: 'Toilet Cleaner', icon: ShieldCheck, description: 'Porcelain scale & odor care', productId: 'srp-toilet-cleaner' },
    { id: 'bathroom', label: 'Bathroom Cleaner', icon: ShowerHead, description: 'Chrome taps, tiles & soap scum', productId: 'srp-bathroom-cleaner' }
  ];

  const selectedOpt = options.find(o => o.id === selectedOptionId) || options[0];
  const recommendedProduct = PRODUCTS.find(p => p.id === selectedOpt.productId) || PRODUCTS[0];

  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #ECFEFF 0%, #FFFFFF 100%)' }}>
      <div className="container">
        <div className="section-header">
          <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Smart Product Finder
          </span>
          <h2>Find the Right Cleaning Product</h2>
          <p>Tap any surface or product type below to instantly see the recommended solution and full specifications.</p>
        </div>

        {/* Step 1: Surface Selection Grid (Mobile-First Touch Grid) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(95px, 1fr))',
          gap: 'clamp(0.5rem, 2vw, 0.85rem)',
          marginBottom: '2.5rem'
        }}>
          {options.map((item) => {
            const IconComponent = item.icon;
            const isSelected = selectedOptionId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedOptionId(item.id)}
                style={{
                  background: isSelected ? 'linear-gradient(135deg, #06B6D4, #1E3A8A)' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#0F172A',
                  border: isSelected ? '2px solid #06B6D4' : '1px solid #E2E8F0',
                  borderRadius: '14px',
                  padding: '0.85rem 0.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 8px 20px rgba(6, 182, 212, 0.28)' : 'var(--shadow-sm)',
                  transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isSelected ? 'scale(1.03)' : 'scale(1)'
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: isSelected ? 'rgba(255, 255, 255, 0.2)' : '#ECFEFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isSelected ? '#FFFFFF' : '#06B6D4'
                }}>
                  <IconComponent size={18} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textAlign: 'center', lineHeight: 1.15 }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Step 2: Dynamic Recommendation Display */}
        {recommendedProduct && (
          <div style={{
            background: '#FFFFFF',
            borderRadius: '20px',
            border: '2px solid #A5F3FC',
            boxShadow: '0 16px 36px -10px rgba(6, 182, 212, 0.2)',
            padding: 'clamp(1.25rem, 4vw, 2.25rem)',
            maxWidth: '920px',
            margin: '0 auto',
            animation: 'fadeIn 0.35s ease-out'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'clamp(1.5rem, 4vw, 2.5rem)',
              alignItems: 'center'
            }}>
              
              {/* Left Image: Full Bottle View */}
              <div style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                height: 'clamp(220px, 40vw, 280px)',
                background: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #E2E8F0'
              }}>
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.75rem' }}
                />
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  background: '#06B6D4',
                  color: '#FFFFFF',
                  fontSize: '0.725rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.75rem',
                  borderRadius: '20px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
                }}>
                  Recommended Product
                </span>
              </div>

              {/* Right Content */}
              <div>
                <span style={{ fontSize: '0.75rem', color: '#06B6D4', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Ideal Solution for {selectedOpt.label}
                </span>

                <h3 style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.65rem)', fontFamily: 'Outfit', color: '#0F172A', margin: '0.35rem 0' }}>
                  {recommendedProduct.name}
                </h3>

                <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.55, marginBottom: '1rem' }}>
                  {recommendedProduct.description}
                </p>

                {/* Key Reason Box */}
                <div style={{
                  background: '#ECFEFF',
                  padding: '0.75rem 0.95rem',
                  borderRadius: '10px',
                  marginBottom: '1.25rem',
                  fontSize: '0.825rem',
                  color: '#0891B2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}>
                  <CheckCircle2 size={16} style={{ color: '#06B6D4', flexShrink: 0 }} />
                  <span><strong>Why it works:</strong> Formulated for everyday cleaning needs, offering freshness and powerful action.</span>
                </div>

                <div className="btn-responsive-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button
                    onClick={() => onViewDetails(recommendedProduct)}
                    className="btn-secondary"
                    style={{ padding: '0.75rem 1.25rem', fontSize: '0.875rem' }}
                  >
                    <Eye size={16} />
                    <span>View Product Specs</span>
                  </button>

                  <button
                    onClick={() => onEnquire(recommendedProduct)}
                    className="btn-primary"
                    style={{ padding: '0.75rem 1.25rem', fontSize: '0.875rem' }}
                  >
                    <Send size={16} />
                    <span>Enquire Now</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
