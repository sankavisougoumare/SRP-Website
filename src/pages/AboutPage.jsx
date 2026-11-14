import React from 'react';
import { Sparkles, ShieldCheck, Factory, Award, HeartHandshake, CheckCircle2, Target, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function AboutPage({ onOpenGeneralEnquiry }) {
  return (
    <div style={{ background: '#F8FAFC', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #06B6D4 100%)', color: '#FFFFFF', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Company Overview
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            About Sri Raghavendra Products
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#ECFEFF', maxWidth: '640px', margin: '0 auto' }}>
            Trusted Cleaning Products Manufacturer & Supplier in Puducherry since 1995.
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section style={{ padding: '4rem 0', background: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center'
          }}>
            
            <div>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
                <Sparkles size={13} />
                Established in 1995
              </span>
              <h2 style={{ fontSize: '2.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1.25rem' }}>
                Sri Raghavendra Products
              </h2>
              
              <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.75, marginBottom: '1.5rem', background: '#ECFEFF', padding: '1.5rem', borderRadius: '16px', borderLeft: '4px solid #06B6D4' }}>
                <strong>Raghavendra Products</strong>, established in <strong>1995</strong>, is a proprietorship concern and trusted cleaning products manufacturer and supplier in <strong>Puducherry</strong>. We manufacture and supply high-quality household cleaning solutions, including floor cleaners, dish wash liquids, detergents, fabric conditioners, and more. With a focus on <strong>quality, affordability, and reliable supply</strong>, we serve homes, businesses, retailers, and bulk customers.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <Target size={22} style={{ color: '#06B6D4', marginBottom: '0.4rem' }} />
                  <h4 style={{ fontSize: '1rem', fontFamily: 'Outfit', color: '#0F172A' }}>Our Focus</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.2rem' }}>Quality, affordability & reliable supply.</p>
                </div>

                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <HeartHandshake size={22} style={{ color: '#1E3A8A', marginBottom: '0.4rem' }} />
                  <h4 style={{ fontSize: '1rem', fontFamily: 'Outfit', color: '#0F172A' }}>Our Value</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.2rem' }}>Effective home cleaning solutions at direct factory prices.</p>
                </div>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', height: '440px', border: '4px solid #FFFFFF' }}>
                <img
                  src="/images/hero_cleaning_lineup_1786594799510.jpg"
                  alt="Sri Raghavendra Products Home Cleaning Products Manufacturer Puducherry"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                background: 'linear-gradient(135deg, #1E3A8A, #0F172A)',
                color: '#FFFFFF',
                borderRadius: '18px',
                padding: '1.25rem 1.5rem',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <div style={{ fontSize: '1.5rem', fontFamily: 'Outfit', fontWeight: 800 }}>Puducherry</div>
                <div style={{ fontSize: '0.8rem', color: '#ECFEFF' }}>Est. 1995 • Proprietorship Concern</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section style={{ padding: '4rem 0', background: '#F8FAFC' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge-tag badge-deepblue" style={{ marginBottom: '0.75rem' }}>
              <Award size={13} />
              Manufacturing Excellence
            </span>
            <h2 style={{ color: '#0F172A' }}>Our Production & Quality Standards</h2>
            <p>How we ensure every bottle of floor cleaner, dish wash, soap oil, and liquid detergent delivers fresh cleaning power.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <CheckCircle2 size={28} style={{ color: '#06B6D4', marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>Formulation Efficacy</h4>
              <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6 }}>Formulated with active cleaning agents for rapid grease breakdown, 99.9% germ elimination, and streak-free surfaces.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <Factory size={28} style={{ color: '#1E3A8A', marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>Consistent Manufacturing</h4>
              <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6 }}>Liquid batching reactors ensure consistent viscosity, fragrance burst, and color clarity across every batch.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <ShieldCheck size={28} style={{ color: '#06B6D4', marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>Safety & Skin Friendly</h4>
              <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6 }}>Skin-safe pH balance for dishwash and detergent formulations, gentle on hands while tough on oil and stains.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <Award size={28} style={{ color: '#1E3A8A', marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '1.15rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>Affordable Pricing</h4>
              <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6 }}>Direct factory pricing with maximum cost-savings for bulk buyers, retail distributors, and everyday homes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container" style={{ marginTop: '3.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ECFEFF 0%, #EFF6FF 100%)',
          borderRadius: '24px',
          padding: '2.5rem',
          textAlign: 'center',
          border: '1.5px solid #A5F3FC'
        }}>
          <h3 style={{ fontSize: '1.75rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.5rem' }}>
            Looking for Home Cleaning Products Supplier in Puducherry?
          </h3>
          <p style={{ fontSize: '0.95rem', color: '#334155', marginBottom: '1.5rem' }}>
            We supply 500ml, 1L, 5L, and 20L bulk supplies for homes, businesses, and retail partners.
          </p>

          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.85rem 1.85rem' }}
          >
            <Send size={16} />
            <span>Send Product Enquiry</span>
          </button>
        </div>
      </div>

    </div>
  );
}
