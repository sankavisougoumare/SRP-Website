import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/products';
import { X, ZoomIn, Sparkles, Image as ImageIcon } from 'lucide-react';

export default function GalleryLightbox() {
  const [filter, setFilter] = useState('all');
  const [activeImage, setActiveImage] = useState(null);

  const filteredItems = filter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <section className="section-padding" style={{ background: '#f8fafc' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge-tag badge-emerald" style={{ marginBottom: '0.75rem' }}>
            <ImageIcon size={13} />
            Visual Tour
          </span>
          <h2>Manufacturing & Product Gallery</h2>
          <p>Explore our high-tech liquid bottling facility, automated mixing reactors, quality assurance labs, and premium product lineups.</p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'products', label: 'Product Packaging' },
            { id: 'facility', label: 'Plant & Bottling Facility' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: '30px',
                fontSize: '0.875rem',
                fontWeight: 600,
                background: filter === btn.id ? '#059669' : '#ffffff',
                color: filter === btn.id ? '#ffffff' : '#334155',
                border: filter === btn.id ? '1px solid #059669' : '1px solid #e2e8f0',
                boxShadow: filter === btn.id ? '0 4px 12px rgba(5, 150, 105, 0.2)' : 'var(--shadow-sm)',
                transition: 'all 0.2s ease'
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                height: '240px',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid #e2e8f0'
              }}
              className="gallery-item-card"
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                className="gallery-img"
              />
              <div 
                className="gallery-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,23,42,0) 40%, rgba(15,23,42,0.85) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem',
                  color: '#ffffff',
                  transition: 'opacity 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontFamily: 'Outfit', color: '#ffffff' }}>{item.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#a7f3d0' }}>Click to Expand</span>
                  </div>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ZoomIn size={16} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div className="modal-overlay" onClick={() => setActiveImage(null)}>
            <div
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                maxWidth: '850px',
                width: '100%',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(15, 23, 42, 0.7)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              <div style={{ maxHeight: '520px', overflow: 'hidden', background: '#000000' }}>
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  style={{ width: '100%', maxHeight: '520px', objectFit: 'contain', margin: '0 auto' }}
                />
              </div>

              <div style={{ padding: '1.5rem 2rem', background: '#ffffff' }}>
                <h3 style={{ fontSize: '1.35rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.35rem' }}>
                  {activeImage.title}
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#475569', lineHeight: 1.5 }}>
                  {activeImage.description}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .gallery-item-card:hover .gallery-img {
          transform: scale(1.08);
        }
      `}</style>
    </section>
  );
}
