import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/products';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge-tag badge-emerald" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Trust & Reviews
          </span>
          <h2>What Our Clients & Customers Say</h2>
          <p>Trusted by premier hotel chains, facilities management companies, apartment associations, and thousands of households.</p>
        </div>

        <div style={{
          maxWidth: '840px',
          margin: '0 auto',
          background: '#ffffff',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
          boxShadow: '0 20px 40px -10px rgba(5, 150, 105, 0.1)',
          border: '1px solid #a7f3d0',
          position: 'relative'
        }}>
          
          <Quote size={48} style={{ color: '#d1fae5', position: 'absolute', top: '24px', left: '24px', opacity: 0.8 }} />

          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            
            {/* Stars */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', color: '#f59e0b', marginBottom: '1.25rem' }}>
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} size={20} fill="#f59e0b" />
              ))}
            </div>

            {/* Review text */}
            <p style={{
              fontSize: '1.15rem',
              color: '#1e293b',
              lineHeight: 1.7,
              fontStyle: 'italic',
              marginBottom: '2rem'
            }}>
              "{current.review}"
            </p>

            {/* User Details */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <img
                src={current.avatar}
                alt={current.name}
                style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #059669' }}
              />
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ fontSize: '1.05rem', fontFamily: 'Outfit', color: '#0f172a' }}>{current.name}</h4>
                <div style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 600 }}>{current.role}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{current.company}</div>
              </div>
            </div>

          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            style={{
              position: 'absolute',
              top: '50%',
              left: '-20px',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer'
            }}
            aria-label="Previous review"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={nextTestimonial}
            style={{
              position: 'absolute',
              top: '50%',
              right: '-20px',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer'
            }}
            aria-label="Next review"
          >
            <ChevronRight size={22} />
          </button>

        </div>

        {/* Carousel Indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.75rem' }}>
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '28px' : '10px',
                height: '10px',
                borderRadius: '5px',
                background: idx === currentIndex ? '#059669' : '#cbd5e1',
                transition: 'all 0.3s ease'
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
