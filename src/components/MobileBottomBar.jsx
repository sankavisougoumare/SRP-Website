import React from 'react';
import { Home, Grid, MessageSquare, PhoneCall, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function MobileBottomBar({ activePage, setActivePage, onOpenGeneralEnquiry }) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Hi Sri Raghavendra Products, I would like to inquire about your household cleaning products.")}`;

  const handleNav = (pageId) => {
    if (setActivePage) {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="mobile-bottom-bar" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '64px',
      background: '#FFFFFF',
      borderTop: '1px solid #E2E8F0',
      display: 'none',
      gridTemplateColumns: 'repeat(5, 1fr)',
      zIndex: 950,
      boxShadow: '0 -4px 16px rgba(15, 23, 42, 0.08)'
    }}>
      {/* 1. Home Tab */}
      <button
        onClick={() => handleNav('home')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: activePage === 'home' ? '#06B6D4' : '#64748B',
          fontSize: '0.7rem',
          fontWeight: activePage === 'home' ? 700 : 500,
          background: 'none',
          padding: '0.2rem 0'
        }}
      >
        <Home size={19} />
        <span>Home</span>
      </button>

      {/* 2. Products Tab */}
      <button
        onClick={() => handleNav('products')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: activePage === 'products' ? '#06B6D4' : '#64748B',
          fontSize: '0.7rem',
          fontWeight: activePage === 'products' ? 700 : 500,
          background: 'none',
          padding: '0.2rem 0'
        }}
      >
        <Grid size={19} />
        <span>Products</span>
      </button>

      {/* 3. WhatsApp Direct Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: '#25D366',
          fontSize: '0.7rem',
          fontWeight: 600,
          padding: '0.2rem 0'
        }}
      >
        <MessageSquare size={19} />
        <span>WhatsApp</span>
      </a>

      {/* 4. Direct Call Button */}
      <a
        href="tel:8668007485"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: '#1E3A8A',
          fontSize: '0.7rem',
          fontWeight: 600,
          padding: '0.2rem 0'
        }}
      >
        <PhoneCall size={19} />
        <span>Call</span>
      </a>

      {/* 5. Enquire Modal Action */}
      <button
        onClick={onOpenGeneralEnquiry}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: '#0891B2',
          fontSize: '0.7rem',
          fontWeight: 700,
          background: '#ECFEFF',
          padding: '0.2rem 0'
        }}
      >
        <Send size={18} />
        <span>Enquire</span>
      </button>

      <style>{`
        @media (max-width: 768px) {
          .mobile-bottom-bar {
            display: grid !important;
          }
        }
      `}</style>
    </nav>
  );
}
