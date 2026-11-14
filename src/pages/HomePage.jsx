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
import { PRODUCTS, PRODUCT_CATEGORIES, COMPANY_INFO } from '../data/products';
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
        paddingTop: '4.5rem',
        paddingBottom: '4.5rem',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '450px', height: '450px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', filter: 'blur(60px)', pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(30, 58, 138, 0.08)', filter: 'blur(50px)', pointerEvents: 'none' }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center'
          }}>
            
            {/* Left Content */}
            <div>
              <h1 style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
                fontFamily: 'Outfit',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                marginBottom: '1.25rem'
              }}>
                Household Cleaning Products. <br />
                <span className="gradient-text-aqua">Freshness for Every Home.</span>
              </h1>

              <p style={{
                fontSize: '1.05rem',
                color: '#334155',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '580px'
              }}>
                <strong>Raghavendra Products</strong>, established in <strong>1995</strong>, is a proprietorship concern and trusted cleaning products manufacturer and supplier in <strong>Puducherry</strong>. We manufacture and supply high-quality household cleaning solutions, including floor cleaners, dish wash liquids, detergents, fabric conditioners, and more. With a focus on <strong>quality, affordability, and reliable supply</strong>, we serve homes, businesses, retailers, and bulk customers.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <button
                  onClick={() => {
                    setActivePage('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-primary"
                  style={{ padding: '0.9rem 1.85rem' }}
                >
                  <span>Explore Products</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={onOpenGeneralEnquiry}
                  className="btn-secondary"
                  style={{ padding: '0.9rem 1.75rem' }}
                >
                  <Send size={18} />
                  <span>Enquire Now</span>
                </button>

                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                  style={{ padding: '0.9rem 1.75rem' }}
                >
                  <MessageSquare size={18} />
                  <span>WhatsApp Us</span>
                </a>
              </div>

            </div>

            {/* Right Visual Frame */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px -15px rgba(6, 182, 212, 0.25)',
                border: '4px solid #FFFFFF',
                background: '#FFFFFF',
                height: '460px'
              }}>
                <img
                  src="/images/hero_cleaning_lineup_1786594799510.jpg"
                  alt="Household cleaning products in Puducherry"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div className="animate-float" style={{
                position: 'absolute',
                bottom: '-24px',
                left: '-20px',
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '1rem 1.25rem',
                boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
                border: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                zIndex: 10
              }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0F172A' }}>Sri Raghavendra Products</div>
                  <div style={{ fontSize: '0.8rem', color: '#1E3A8A' }}>Est. 1995 • Puducherry</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 1. NEWS-STYLE CONTINUOUS PRODUCT TICKER (AT TOP OF HOME PAGE RIGHT UNDER HERO) */}
      <NewsProductTicker onViewDetails={onViewDetails} onEnquire={onEnquire} />

      {/* 2. PRODUCT CATEGORIES BAR WITH DISTINCT RELEVANT ICONS */}
      <section style={{ background: '#FFFFFF', padding: '3rem 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#06B6D4', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Household Cleaning Solutions
            </span>
            <h3 style={{ fontSize: '1.5rem', fontFamily: 'Outfit', color: '#0F172A', marginTop: '0.25rem' }}>
              Our Home Cleaning Products Range
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '1rem'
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
                    borderRadius: '16px',
                    padding: '1.25rem 0.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.6rem',
                    transition: 'all 0.25s ease'
                  }}
                  className="category-btn"
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconComp size={20} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', textAlign: 'center' }}>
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
            transform: translateY(-3px);
          }
        `}</style>
      </section>

      {/* 3. INTERACTIVE PRODUCT FINDER (ALL 10 PRODUCTS VISIBLE AND SELECTABLE) */}
      <InteractiveProductFinder onViewDetails={onViewDetails} onEnquire={onEnquire} />

      {/* 4. ABOUT COMPANY SECTION */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center'
          }}>
            
            <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', height: '380px' }}>
              <img
                src="/images/hero_cleaning_lineup_1786594799510.jpg"
                alt="Cleaning products manufacturer in Puducherry"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
                <Factory size={13} />
                Established in 1995 • Puducherry
              </span>
              <h2 style={{ fontSize: '2.1rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1rem' }}>
                Sri Raghavendra Products
              </h2>
              <p style={{ fontSize: '0.975rem', color: '#334155', lineHeight: 1.75, marginBottom: '1.5rem', background: '#ECFEFF', padding: '1.5rem', borderRadius: '16px', borderLeft: '4px solid #06B6D4' }}>
                {COMPANY_INFO.about}
              </p>

              <button
                onClick={() => {
                  setActivePage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary"
                style={{ padding: '0.85rem 1.75rem' }}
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
        padding: '4rem 0'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div style={{ maxWidth: '640px' }}>
              <span className="badge-tag badge-aqua" style={{ marginBottom: '0.85rem' }}>
                Wholesale Cleaning Products in Puducherry
              </span>
              <h2 style={{ fontSize: '2.25rem', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.75rem' }}>
                Wholesale Cleaning Products Supplier
              </h2>
              <p style={{ fontSize: '1rem', color: '#ECFEFF', lineHeight: 1.6 }}>
                We supply bulk 5L and 20L household cleaning solutions for homes, offices, hotels, hostels, and retailers across Puducherry.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setActivePage('wholesale');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary"
                style={{ padding: '0.9rem 1.85rem' }}
              >
                <span>Submit Wholesale Form</span>
              </button>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ padding: '0.9rem 1.75rem' }}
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
            borderRadius: '28px',
            padding: '3.5rem 2.5rem',
            textAlign: 'center',
            border: '1px solid #A5F3FC',
            boxShadow: 'var(--shadow-md)'
          }}>
            <h2 style={{ fontSize: '2.25rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.75rem' }}>
              Get Household Cleaning Products in Puducherry
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#334155', maxWidth: '640px', margin: '0 auto 2rem auto' }}>
              Contact your trusted cleaning products supplier today for direct factory rates.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenGeneralEnquiry}
                className="btn-primary"
                style={{ padding: '0.9rem 2rem' }}
              >
                <Send size={18} />
                <span>Send Enquiry</span>
              </button>

              <a
                href="tel:8668007485"
                className="btn-secondary"
                style={{ padding: '0.9rem 1.85rem' }}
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
