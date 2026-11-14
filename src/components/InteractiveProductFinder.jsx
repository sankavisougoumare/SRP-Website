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
  Box, 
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
    { id: 'floor', label: 'Herbal Floor Wash', icon: Layers, description: 'Marble, vitrified tiles & granite', productId: 'srp-herbal-floor-cleaner-white' },
    { id: 'blackfloor', label: 'Black Floor Cleaner', icon: ShieldCheck, description: 'Heavy duty drain & outdoor floor disinfection', productId: 'srp-black-floor-cleaner' },
    { id: 'glass', label: 'Glass & Mirrors', icon: Sun, description: 'Windows, mirrors & screens', productId: 'srp-glass-cleaner' },
    { id: 'dishes', label: 'Dishes & Utensils', icon: Utensils, description: 'Cookware, steel & glassware', productId: 'srp-lemon-dishwash' },
    { id: 'clothes', label: 'Clothes & Laundry', icon: Shirt, description: 'Liquid detergent for washing', productId: 'srp-detergent-liquid' },
    { id: 'conditioner', label: 'Fabric Softener', icon: Wind, description: 'Towels, bedsheets & apparel', productId: 'srp-fabric-conditioner' },
    { id: 'soapoil', label: 'Soap Oil', icon: Droplets, description: 'Heavy duty multi-surface gel', productId: 'srp-soap-oil' },
    { id: 'kitchen', label: 'Kitchen & Multi', icon: Flame, description: 'Counters, stovetops & tables', productId: 'srp-multipurpose-cleaner' },
    { id: 'freshner', label: 'Room Freshener', icon: Sparkles, description: 'Living room & office fragrance', productId: 'srp-room-freshner' },
    { id: 'rosewater', label: 'Puja Rose Water', icon: Sparkles, description: 'Special puja rose water (பன்னீர்)', productId: 'srp-rose-water' },
    { id: 'toilet', label: 'Toilet & Restroom', icon: ShieldCheck, description: 'Porcelain scale & odor care', productId: 'srp-toilet-cleaner' },
    { id: 'bathroom', label: 'Bathroom & Taps', icon: ShowerHead, description: 'Chrome taps, tiles & soap scum', productId: 'srp-bathroom-cleaner' }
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
          <h2 style={{ color: '#0F172A' }}>Find the Right Cleaning Product</h2>
          <p>Select any category or surface below to view the recommended product and full specifications.</p>
        </div>

        {/* Step 1: Surface Selection Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: '1rem',
          marginBottom: '3rem'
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
                  borderRadius: '16px',
                  padding: '1.25rem 0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 10px 25px rgba(6, 182, 212, 0.3)' : 'var(--shadow-sm)',
                  transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: isSelected ? 'rgba(255, 255, 255, 0.2)' : '#ECFEFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isSelected ? '#FFFFFF' : '#06B6D4'
                }}>
                  <IconComponent size={22} />
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, textAlign: 'center' }}>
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
            borderRadius: '24px',
            border: '2px solid #A5F3FC',
            boxShadow: '0 20px 40px -15px rgba(6, 182, 212, 0.2)',
            padding: '2.5rem',
            maxWidth: '920px',
            margin: '0 auto',
            animation: 'fadeIn 0.4s ease-out'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center'
            }}>
              
              {/* Left Image */}
              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '300px', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
                <span style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: '#06B6D4',
                  color: '#FFFFFF',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.35rem 0.85rem',
                  borderRadius: '20px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}>
                  Recommended Product
                </span>
              </div>

              {/* Right Content */}
              <div>
                <span style={{ fontSize: '0.8rem', color: '#06B6D4', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Ideal Solution for {selectedOpt.label}
                </span>

                <h3 style={{ fontSize: '1.75rem', fontFamily: 'Outfit', color: '#0F172A', margin: '0.35rem 0' }}>
                  {recommendedProduct.name}
                </h3>

                <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {recommendedProduct.description}
                </p>

                {/* Key Reason Box */}
                <div style={{
                  background: '#ECFEFF',
                  padding: '0.85rem 1rem',
                  borderRadius: '10px',
                  marginBottom: '1.5rem',
                  fontSize: '0.85rem',
                  color: '#0891B2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <CheckCircle2 size={16} style={{ color: '#06B6D4', flexShrink: 0 }} />
                  <span><strong>Why it works:</strong> Formulated for everyday cleaning needs, offering freshness and powerful cleaning action.</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <button
                    onClick={() => onViewDetails(recommendedProduct)}
                    className="btn-secondary"
                    style={{ padding: '0.75rem 1.35rem' }}
                  >
                    <Eye size={16} />
                    <span>View Product Specs</span>
                  </button>

                  <button
                    onClick={() => onEnquire(recommendedProduct)}
                    className="btn-primary"
                    style={{ padding: '0.75rem 1.35rem' }}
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
