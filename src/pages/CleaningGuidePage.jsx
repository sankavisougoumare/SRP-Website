import React, { useState } from 'react';
import { CLEANING_GUIDES } from '../data/products';
import { BookOpen, Sparkles, CheckCircle2, Clock, Send, ChevronDown, ChevronUp } from 'lucide-react';

export default function CleaningGuidePage({ onOpenGeneralEnquiry }) {
  const [expandedId, setExpandedId] = useState(CLEANING_GUIDES[0].id);

  return (
    <div style={{ background: '#f8fafc', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #059669 0%, #0284c7 100%)', color: '#ffffff', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', marginBottom: '0.75rem' }}>
            <BookOpen size={13} />
            Expert Hygiene Tips
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#ffffff', marginBottom: '0.75rem' }}>
            Surface Care & Cleaning Guide
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#e0f2fe', maxWidth: '640px', margin: '0 auto' }}>
            Expert guides on dilution ratios, surface maintenance, stain removal, and commercial housekeeping standard operating procedures (SOP).
          </p>
        </div>
      </section>

      {/* Guide Cards Accordion */}
      <div className="container" style={{ marginTop: '4rem', maxWidth: '900px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {CLEANING_GUIDES.map((guide) => {
            const isExpanded = expandedId === guide.id;
            return (
              <div
                key={guide.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  border: '1px solid #e2e8f0',
                  boxShadow: 'var(--shadow-sm)',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease'
                }}
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : guide.id)}
                  style={{
                    padding: '1.75rem 2rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: isExpanded ? '#ecfdf5' : '#ffffff'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
                      <span className="badge-tag badge-emerald" style={{ fontSize: '0.75rem' }}>
                        {guide.category}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={12} /> {guide.readTime}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'Outfit', color: '#0f172a' }}>
                      {guide.title}
                    </h3>
                  </div>

                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f1f5f9', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ padding: '0 2rem 2rem 2rem', borderTop: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, marginTop: '1.25rem', marginBottom: '1.25rem' }}>
                      {guide.summary}
                    </p>

                    <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                      <h4 style={{ fontSize: '0.95rem', fontFamily: 'Outfit', color: '#059669', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Sparkles size={16} /> Recommended Cleaning SOP Steps:
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#475569' }}>
                        {guide.tips.map((tip, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                            <CheckCircle2 size={16} style={{ color: '#059669', flexShrink: 0, marginTop: '2px' }} />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        onClick={onOpenGeneralEnquiry}
                        className="btn-primary"
                        style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
                      >
                        <Send size={14} />
                        <span>Enquire Recommended Product</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
