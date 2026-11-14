import React from 'react';
import { Sparkles, ShieldCheck, Factory, Award, HeartHandshake, CheckCircle2, Target, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function AboutPage({ onOpenGeneralEnquiry }) {
  return (
    <div style={{ background: '#F8FAFC', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #06B6D4 100%)', color: '#FFFFFF', padding: 'clamp(2.5rem, 5vw, 4rem) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Company Overview
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 5vw, 2.5rem)', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.65rem' }}>
            About Sri Raghavendra Products
          </h1>
          <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', color: '#ECFEFF', maxWidth: '640px', margin: '0 auto' }}>
            Trusted Cleaning Products Manufacturer & Supplier in Puducherry since 1995.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4rem) 0', background: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(2rem, 5vw, 3.5rem)',
            alignItems: 'center'
          }}>
            
            <div>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
                <Sparkles size={13} />
                Established in 1995
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1rem' }}>
                Sri Raghavendra Products
              </h2>
              
              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.7, marginBottom: '1.25rem', background: '#ECFEFF', padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid #06B6D4' }}>
                <strong>Raghavendra Products</strong>, established in <strong>1995</strong>, is a proprietorship concern and trusted cleaning products manufacturer and supplier in <strong>Puducherry</strong>. We manufacture and supply high-quality household cleaning solutions, including floor cleaners, dish wash liquids, detergents, fabric conditioners, and more. With a focus on <strong>quality, affordability, and reliable supply</strong>, we serve homes, businesses, retailers, and bulk customers.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.85rem', marginTop: '1.25rem' }}>
                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <Target size={20} style={{ color: '#06B6D4', marginBottom: '0.35rem' }} />
                  <h4 style={{ fontSize: '0.95rem', fontFamily: 'Outfit', color: '#0F172A' }}>Our Focus</h4>
                  <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>Quality, affordability & reliable supply.</p>
                </div>

                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <HeartHandshake size={20} style={{ color: '#1E3A8A', marginBottom: '0.35rem' }} />
                  <h4 style={{ fontSize: '0.95rem', fontFamily: 'Outfit', color: '#0F172A' }}>Our Value</h4>
                  <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '0.2rem' }}>Effective home cleaning solutions at direct factory prices.</p>
                </div>
              </div>
            </div>

            <div style={{ position: 'relative', width: '100%', maxWidth: '520px', margin: '0 auto' }}>
              <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', width: '100%', aspectRatio: '16/10', maxHeight: '420px', border: '3px solid #FFFFFF' }}>
                <img
                  src="/images/home_hero_lineup_real.jpg"
                  alt="Sri Raghavendra Products Home Cleaning Products Manufacturer Puducherry"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'linear-gradient(135deg, #1E3A8A, #0F172A)',
                color: '#FFFFFF',
                borderRadius: '14px',
                padding: '0.75rem 1rem',
                boxShadow: 'var(--shadow-lg)',
                maxWidth: 'calc(100% - 24px)'
              }}>
                <div style={{ fontSize: '1.25rem', fontFamily: 'Outfit', fontWeight: 800 }}>Puducherry</div>
                <div style={{ fontSize: '0.75rem', color: '#ECFEFF' }}>Est. 1995 • Proprietorship Concern</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4rem) 0', background: '#F8FAFC' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge-tag badge-deepblue" style={{ marginBottom: '0.75rem' }}>
              <Award size={13} />
              Manufacturing Excellence
            </span>
            <h2>Our Production & Quality Standards</h2>
            <p>How we ensure every bottle of floor cleaner, dish wash, soap oil, and liquid detergent delivers fresh cleaning power.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}>
            <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <CheckCircle2 size={26} style={{ color: '#06B6D4', marginBottom: '0.65rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.35rem' }}>Formulation Efficacy</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.55 }}>Formulated with active cleaning agents for rapid grease breakdown, 99.9% germ elimination, and streak-free surfaces.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <Factory size={26} style={{ color: '#1E3A8A', marginBottom: '0.65rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.35rem' }}>Consistent Manufacturing</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.55 }}>Liquid batching reactors ensure consistent viscosity, fragrance burst, and color clarity across every batch.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <ShieldCheck size={26} style={{ color: '#06B6D4', marginBottom: '0.65rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.35rem' }}>Safety & Skin Friendly</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.55 }}>Skin-safe pH balance for dishwash and detergent formulations, gentle on hands while tough on oil and stains.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <Award size={26} style={{ color: '#1E3A8A', marginBottom: '0.65rem' }} />
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.35rem' }}>Affordable Pricing</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.55 }}>Direct factory pricing with maximum cost-savings for bulk buyers, retail distributors, and everyday homes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ECFEFF 0%, #EFF6FF 100%)',
          borderRadius: '20px',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          textAlign: 'center',
          border: '1.5px solid #A5F3FC'
        }}>
          <h3 style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.5rem' }}>
            Looking for Home Cleaning Products Supplier in Puducherry?
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#334155', marginBottom: '1.25rem' }}>
            We supply 500ml, 1L, 5L, and 20L bulk supplies for homes, businesses, and retail partners.
          </p>

          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.8rem 1.6rem' }}
          >
            <Send size={16} />
            <span>Send Product Enquiry</span>
          </button>
        </div>
      </div>

    </div>
  );
}
