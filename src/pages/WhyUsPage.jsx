import React from 'react';
import { WHY_US_FEATURES } from '../data/products';
import { ShieldCheck, Factory, Send, CheckCircle2, Award, Truck, DollarSign, Layers } from 'lucide-react';

export default function WhyUsPage({ onOpenGeneralEnquiry }) {
  return (
    <div style={{ background: '#f8fafc', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)', color: '#ffffff', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', marginBottom: '0.75rem' }}>
            <ShieldCheck size={13} />
            Why Choose SRP PureShield
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#ffffff', marginBottom: '0.75rem' }}>
            The Direct Manufacturer Advantage
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#e0f2fe', maxWidth: '640px', margin: '0 auto' }}>
            Discover why thousands of households, hotels, corporate offices, and cleaning contractors choose SRP PureShield over retail market brands.
          </p>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.25rem'
        }}>
          {WHY_US_FEATURES.map((feat, idx) => (
            <div
              key={idx}
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                padding: '2.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                transition: 'all 0.3s ease'
              }}
              className="why-page-card"
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #059669, #0284c7)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(5, 150, 105, 0.2)'
              }}>
                <Factory size={28} />
              </div>

              <h3 style={{ fontSize: '1.35rem', fontFamily: 'Outfit', color: '#0f172a' }}>
                {feat.title}
              </h3>

              <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6 }}>
                {feat.description}
              </p>

              <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#059669', fontSize: '0.85rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} /> Guaranteed Standard
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table: Retail Brands vs SRP PureShield */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '3rem 2rem', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-md)' }}>
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <h2>Comparison Matrix</h2>
            <p>How SRP PureShield compares against commercial retail market brands.</p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.925rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', background: '#f8fafc' }}>
                  <th style={{ padding: '1rem', color: '#0f172a', fontFamily: 'Outfit', fontSize: '1rem' }}>Feature / Benefit</th>
                  <th style={{ padding: '1rem', color: '#64748b', fontFamily: 'Outfit', fontSize: '1rem' }}>Generic Market Brands</th>
                  <th style={{ padding: '1rem', color: '#059669', fontFamily: 'Outfit', fontSize: '1.05rem', fontWeight: 800 }}>SRP PureShield Direct</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>Pricing Structure</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>High distributor & retail margin markup</td>
                  <td style={{ padding: '1rem', color: '#059669', fontWeight: 700 }}>Direct factory prices (Up to 30% savings)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>Active Ingredient Concentration</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>Diluted commercial grade</td>
                  <td style={{ padding: '1rem', color: '#059669', fontWeight: 700 }}>High active surfactant % for fast breakdown</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>Pack Size Flexibility</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>Only 250ml or 500ml retail bottles</td>
                  <td style={{ padding: '1rem', color: '#059669', fontWeight: 700 }}>500ml, 1L, 5L cans, 20L cans & 200L barrels</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>OEM / Private Labeling</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>Not Available</td>
                  <td style={{ padding: '1rem', color: '#059669', fontWeight: 700 }}>Available for B2B distributors & brands</td>
                </tr>
                <tr>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>Fragrance Longevity</td>
                  <td style={{ padding: '1rem', color: '#64748b' }}>Fades in 1-2 hours</td>
                  <td style={{ padding: '1rem', color: '#059669', fontWeight: 700 }}>24-hour freshness with natural lemon/mint oils</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
        <button onClick={onOpenGeneralEnquiry} className="btn-primary" style={{ padding: '0.9rem 2.25rem', fontSize: '1rem' }}>
          <Send size={18} />
          <span>Enquire Direct Factory Pricing</span>
        </button>
      </div>

      <style>{`
        .why-page-card:hover {
          transform: translateY(-6px);
          border-color: #059669 !important;
          box-shadow: var(--shadow-xl) !important;
        }
      `}</style>

    </div>
  );
}
