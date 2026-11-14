import React from 'react';
import { MessageSquare, PhoneCall, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function MobileBottomBar({ onOpenGeneralEnquiry }) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Hi, I would like to inquire about your ESSAR & SUPREME household cleaning products.")}`;

  return (
    <div className="mobile-bottom-bar" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '62px',
      background: '#ffffff',
      borderTop: '1px solid #e2e8f0',
      display: 'none',
      gridTemplateColumns: '1fr 1fr 1fr',
      zIndex: 950,
      boxShadow: '0 -4px 16px rgba(0,0,0,0.08)'
    }}>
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
          fontSize: '0.75rem',
          fontWeight: 600,
          borderRight: '1px solid #f1f5f9'
        }}
      >
        <MessageSquare size={18} />
        <span>WhatsApp</span>
      </a>

      <a
        href="tel:8668007485"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: '#0284c7',
          fontSize: '0.75rem',
          fontWeight: 600,
          borderRight: '1px solid #f1f5f9'
        }}
      >
        <PhoneCall size={18} />
        <span>Call Now</span>
      </a>

      <button
        onClick={onOpenGeneralEnquiry}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
          color: '#059669',
          fontSize: '0.75rem',
          fontWeight: 700,
          background: '#ecfdf5'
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
          body {
            padding-bottom: 62px;
          }
        }
      `}</style>
    </div>
  );
}
