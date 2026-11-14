import React, { useState } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  PhoneCall, 
  MessageSquare, 
  Send
} from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function Navbar({ activePage, setActivePage, onOpenGeneralEnquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About Us' },
    { id: 'cleaning-guide', label: 'Cleaning Guide' },
    { id: 'wholesale', label: 'Wholesale & Bulk' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Hi, I would like to know more about your home cleaning products.")}`;

  return (
    <header className="glass-nav" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Top Ribbon */}
      <div style={{ background: 'linear-gradient(90deg, #1E3A8A, #06B6D4)', color: '#FFFFFF', fontSize: '0.8rem', padding: '0.4rem 0', fontWeight: 500 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.35rem' }}>
          
          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={13} />
            <span>Sri Raghavendra Products | Home Cleaning Products Manufacturer in Puducherry</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '100%' }} className="mobile-top-bar">
            <a href="tel:8668007485" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#FFFFFF', fontWeight: 600 }}>
              <PhoneCall size={12} /> 8668007485 / 9442246890
            </a>
            <span style={{ color: '#ECFEFF', fontSize: '0.75rem', fontWeight: 600 }}>Puducherry</span>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
        >
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '10px', 
            background: 'linear-gradient(135deg, #06B6D4, #1E3A8A)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(6, 182, 212, 0.35)',
            flexShrink: 0
          }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 'clamp(1rem, 3.5vw, 1.25rem)', color: '#0F172A', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Sri Raghavendra <span style={{ color: '#06B6D4' }}>Products</span>
            </div>
            <div style={{ fontSize: '0.675rem', color: '#1E3A8A', fontWeight: 700, letterSpacing: '0.02em' }}>
              Home Cleaning Products • Puducherry
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none', gap: '1.25rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                fontSize: '0.925rem',
                fontWeight: activePage === link.id ? 700 : 500,
                color: activePage === link.id ? '#06B6D4' : '#0F172A',
                padding: '0.5rem 0.6rem',
                borderBottom: activePage === link.id ? '2.5px solid #06B6D4' : '2.5px solid transparent',
                transition: 'all 0.2s ease'
              }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.825rem' }}
          >
            <Send size={14} />
            <span className="btn-text-enquire">Enquire</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle-btn"
            style={{
              padding: '0.45rem',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              color: '#0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#FFFFFF'
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: '#FFFFFF',
          borderBottom: '2px solid #06B6D4',
          padding: '1.25rem 1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
          boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                textAlign: 'left',
                fontSize: '1rem',
                fontWeight: activePage === link.id ? 700 : 500,
                color: activePage === link.id ? '#06B6D4' : '#0F172A',
                padding: '0.65rem 0.75rem',
                borderRadius: '8px',
                background: activePage === link.id ? '#ECFEFF' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <span>{link.label}</span>
              {activePage === link.id && <Sparkles size={14} style={{ color: '#06B6D4' }} />}
            </button>
          ))}

          <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="btn-whatsapp"
              style={{ width: '100%', padding: '0.75rem', fontSize: '0.9rem' }}
            >
              <MessageSquare size={17} />
              <span>WhatsApp Us (8668007485)</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1023px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: flex !important;
          }
        }
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
          .mobile-top-bar {
            width: auto !important;
            justify-content: flex-end !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 639px) {
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
