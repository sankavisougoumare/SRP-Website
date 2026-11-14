import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function FloatingWhatsApp({ selectedProduct }) {
  const [tooltipOpen, setTooltipOpen] = useState(true);

  const defaultText = `Hi, I am interested in your ESSAR & SUPREME household cleaning products. Please share product details and pricing.`;
  const productText = selectedProduct 
    ? `Hi, I am interested in your ${selectedProduct.name}. Please share the product details, available sizes and pricing.`
    : defaultText;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(productText)}`;

  return (
    <div style={{
      position: 'fixed',
      bottom: '90px',
      right: '24px',
      zIndex: 900,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '0.5rem'
    }} className="floating-whatsapp-container">
      
      {tooltipOpen && (
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '0.85rem 1.15rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          border: '1px solid #e2e8f0',
          maxWidth: '260px',
          fontSize: '0.85rem',
          color: '#0f172a',
          position: 'relative',
          animation: 'floatAnim 3s ease-in-out infinite'
        }}>
          <button 
            onClick={() => setTooltipOpen(false)}
            style={{ position: 'absolute', top: '6px', right: '6px', color: '#94a3b8' }}
          >
            <X size={14} />
          </button>
          <div style={{ fontWeight: 700, color: '#059669', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#25D366', display: 'inline-block' }}></span>
            ESSAR & SUPREME Sales Support
          </div>
          <div>Need product details or bulk quotation? Chat with us on WhatsApp!</div>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="pulse-whatsapp"
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#25D366',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 20px rgba(37, 211, 102, 0.4)',
          transition: 'transform 0.25s ease'
        }}
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={30} />
      </a>

      <style>{`
        @media (max-width: 768px) {
          .floating-whatsapp-container {
            bottom: 75px !important;
            right: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
