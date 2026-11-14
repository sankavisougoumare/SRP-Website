import React from 'react';
import { 
  Sparkles, 
  Send, 
  MessageSquare, 
  ArrowRight, 
  Factory, 
  PhoneCall,
  Layers,
  Utensils,
  Shirt,
  Wind,
  ShieldCheck,
  ShowerHead,
  Sun,
  Droplets,
  Box
} from 'lucide-react';
import { PRODUCT_CATEGORIES, COMPANY_INFO } from '../data/products';
import InteractiveProductFinder from '../components/InteractiveProductFinder';
import TestimonialCarousel from '../components/TestimonialCarousel';
import NewsProductTicker from '../components/NewsProductTicker';

// Icon Map for Category Buttons
const CATEGORY_ICONS = {
  floor: Layers,
  dishwash: Utensils,
  detergent: Shirt,
  conditioner: Wind,
  toilet: ShieldCheck,
  bathroom: ShowerHead,
  glass: Sun,
  soapoil: Droplets,
  multipurpose: Box,
  other: Factory
};

export default function HomePage({ setActivePage, onViewDetails, onEnquire, onOpenGeneralEnquiry }) {

  const whatsappHeroUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Hi, I am interested in your household cleaning products.")}`;

  return (
    <div>
      
      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #FFFFFF 0%, #ECFEFF 50%, #EFF6FF 100%)',
        paddingTop: 'clamp(2.5rem, 6vw, 4.5rem)',
        paddingBottom: 'clamp(2.5rem, 6vw, 4.5rem)',
        overflow: 'hidden'
      }}>
        {/* Soft Background Blur Orbs */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '380px', height: '380px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', filter: 'blur(60px)', pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(30, 58, 138, 0.08)', filter: 'blur(50px)', pointerEvents: 'none' }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(2rem, 5vw, 3.5rem)',
            alignItems: 'center'
          }}>
            
            {/* Left Content */}
            <div>
              <div className="badge-tag badge-aqua" style={{ marginBottom: '1rem' }}>
                <Sparkles size={14} />
                <span>Puducherry Trusted Cleaning Manufacturer Since 1995</span>
              </div>

              <h1 style={{
                fontSize: 'clamp(2rem, 5.2vw, 3.4rem)',
                fontFamily: 'Outfit',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '1.25rem'
              }}>
                Household Cleaning Products. <br />
                <span className="gradient-text-aqua">Freshness for Every Home.</span>
              </h1>

              <p style={{
                fontSize: 'clamp(0.925rem, 2.5vw, 1.05rem)',
                color: '#334155',
                lineHeight: 1.65,
                marginBottom: '1.75rem',
                maxWidth: '580px'
              }}>
                <strong>Raghavendra Products</strong>, established in <strong>1995</strong>, is a proprietorship concern and trusted cleaning products manufacturer and supplier in <strong>Puducherry</strong>. We manufacture and supply high-quality household cleaning solutions, including floor cleaners, dish wash liquids, detergents, fabric conditioners, and more. With a focus on <strong>quality, affordability, and reliable supply</strong>, we serve homes, businesses, retailers, and bulk customers.
              </p>

              {/* Action Buttons with Mobile-First Responsive Stacking */}
              <div className="btn-responsive-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <button
                  onClick={() => {
                    setActivePage('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-primary"
                  style={{ padding: '0.85rem 1.65rem' }}
                >
                  <span>Explore Products</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={onOpenGeneralEnquiry}
                  className="btn-secondary"
                  style={{ padding: '0.85rem 1.5rem' }}
                >
                  <Send size={18} />
                  <span>Enquire Now</span>
                </button>

                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                  style={{ padding: '0.85rem 1.5rem' }}
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp Us</span>
                </a>
              </div>

            </div>

            {/* Right Visual Frame - Featuring User's Authentic Real Product Lineup Photo */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '540px', margin: '0 auto' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 50px -10px rgba(6, 182, 212, 0.28)',
                border: '3px solid #FFFFFF',
                background: '#FFFFFF',
                width: '100%',
                aspectRatio: '16/10',
                maxHeight: '440px',
                position: 'relative'
              }}>
                <img
                  src="/images/home_hero_lineup_real.jpg"
                  alt="Sri Raghavendra Products ESSAR & Supreme Cleaning Lineup in Puducherry"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Quality Badge */}
              <div className="animate-float" style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                borderRadius: '14px',
                padding: '0.65rem 0.95rem',
                boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                border: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                zIndex: 10,
                maxWidth: 'calc(100% - 24px)'
              }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Sparkles size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0F172A', lineHeight: 1.2 }}>Sri Raghavendra Products</div>
                  <div style={{ fontSize: '0.725rem', color: '#1E3A8A' }}>Est. 1995 • Puducherry</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 1. NEWS-STYLE CONTINUOUS PRODUCT TICKER (AT TOP OF HOME PAGE RIGHT UNDER HERO) */}
      <NewsProductTicker onViewDetails={onViewDetails} onEnquire={onEnquire} />

      {/* 2. PRODUCT CATEGORIES BAR WITH DISTINCT RELEVANT ICONS */}
      <section style={{ background: '#FFFFFF', padding: 'clamp(2rem, 4vw, 3rem) 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#06B6D4', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Household Cleaning Solutions
            </span>
            <h3 style={{ fontSize: 'clamp(1.3rem, 3.5vw, 1.6rem)', fontFamily: 'Outfit', color: '#0F172A', marginTop: '0.25rem' }}>
              Our Home Cleaning Products Range
            </h3>
          </div>

          {/* Responsive Category Grid: 3-5 columns on mobile, fluid on desktop */}
          <div className="category-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))',
            gap: '0.75rem'
          }}>
            {PRODUCT_CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.id] || Sparkles;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActivePage('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '14px',
                    padding: '0.9rem 0.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.45rem',
                    transition: 'all 0.25s ease'
                  }}
                  className="category-btn"
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconComp size={18} />
                  </div>
                  <span style={{ fontSize: '0.785rem', fontWeight: 700, color: '#0F172A', textAlign: 'center', lineHeight: 1.2 }}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <style>{`
          .category-btn:hover {
            background: #ECFEFF !important;
            border-color: #06B6D4 !important;
            transform: translateY(-2px);
          }
        `}</style>
      </section>

      {/* 3. INTERACTIVE PRODUCT FINDER (MOBILE FIRST SURFACE PICKER & RECOMMENDATION) */}
      <InteractiveProductFinder onViewDetails={onViewDetails} onEnquire={onEnquire} />

      {/* 4. ABOUT COMPANY SECTION */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(2rem, 5vw, 3.5rem)',
            alignItems: 'center'
          }}>
            
            <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', width: '100%', aspectRatio: '16/10', maxHeight: '380px' }}>
              <img
                src="/images/home_hero_lineup_real.jpg"
                alt="Cleaning products manufacturer in Puducherry"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
                <Factory size={13} />
                Established in 1995 • Puducherry
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.1rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.85rem' }}>
                Sri Raghavendra Products
              </h2>
              <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.7, marginBottom: '1.25rem', background: '#ECFEFF', padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid #06B6D4' }}>
                {COMPANY_INFO.about}
              </p>

              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary"
                style={{ padding: '0.8rem 1.6rem' }}
              >
                <span>Read Full Company Story</span>
                <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 5. WHOLESALE BANNER CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)',
        color: '#FFFFFF',
        padding: 'clamp(2.5rem, 5vw, 4rem) 0'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}>
            <div style={{ maxWidth: '640px' }}>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
                Wholesale Cleaning Products in Puducherry
              </span>
              <h2 style={{ fontSize: 'clamp(1.65rem, 4vw, 2.25rem)', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                Wholesale Cleaning Products Supplier
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#ECFEFF', lineHeight: 1.5 }}>
                We supply bulk 5L and 20L household cleaning solutions for homes, offices, hotels, hostels, and retailers across Puducherry.
              </p>
            </div>

            <div className="btn-responsive-group" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setActivePage('wholesale');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary"
                style={{ padding: '0.85rem 1.65rem' }}
              >
                <span>Submit Wholesale Form</span>
              </button>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ padding: '0.85rem 1.5rem' }}
              >
                <MessageSquare size={18} />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <TestimonialCarousel />

      {/* 7. CONTACT CTA SECTION */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, #ECFEFF 0%, #EFF6FF 100%)',
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem)',
            textAlign: 'center',
            border: '1px solid #A5F3FC',
            boxShadow: 'var(--shadow-md)'
          }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 4.5vw, 2.25rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.65rem' }}>
              Get Household Cleaning Products in Puducherry
            </h2>
            <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', color: '#334155', maxWidth: '640px', margin: '0 auto 1.75rem auto' }}>
              Contact your trusted cleaning products supplier today for direct factory rates.
            </p>

            <div className="btn-responsive-group" style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenGeneralEnquiry}
                className="btn-primary"
                style={{ padding: '0.85rem 1.85rem' }}
              >
                <Send size={18} />
                <span>Send Enquiry</span>
              </button>

              <a
                href="tel:8668007485"
                className="btn-secondary"
                style={{ padding: '0.85rem 1.75rem' }}
              >
                <PhoneCall size={18} />
                <span>Call Us (8668007485)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
