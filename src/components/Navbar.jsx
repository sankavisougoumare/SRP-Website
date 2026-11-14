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
      <div style={{ background: 'linear-gradient(90deg, #1E3A8A, #06B6D4)', color: '#FFFFFF', fontSize: '0.8125rem', padding: '0.45rem 0', fontWeight: 500 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={14} />
            <span>Sri Raghavendra Products | Home Cleaning Products Manufacturer & Supplier in Puducherry</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="tel:8668007485" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#FFFFFF' }}>
              <PhoneCall size={13} /> 8668007485 / 9442246890
            </a>
            <span style={{ opacity: 0.6 }}>|</span>
            <span style={{ color: '#ECFEFF' }}>Puducherry</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <div style={{ 
            width: '46px', 
            height: '46px', 
            borderRadius: '12px', 
            background: 'linear-gradient(135deg, #06B6D4, #1E3A8A)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 14px rgba(6, 182, 212, 0.35)'
          }}>
            <Sparkles size={26} />
          </div>
          <div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.25rem', color: '#0F172A', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Sri Raghavendra <span style={{ color: '#06B6D4' }}>Products</span>
            </div>
            <div style={{ fontSize: '0.725rem', color: '#1E3A8A', fontWeight: 700, letterSpacing: '0.04em' }}>
              Home Cleaning Products Manufacturer • Puducherry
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.875rem' }}
          >
            <Send size={15} />
            <span>Enquire Now</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle-btn"
            style={{
              padding: '0.5rem',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              color: '#0F172A'
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                textAlign: 'left',
                fontSize: '1.05rem',
                fontWeight: activePage === link.id ? 700 : 500,
                color: activePage === link.id ? '#06B6D4' : '#0F172A',
                padding: '0.6rem 0.5rem',
                borderRadius: '8px',
                background: activePage === link.id ? '#ECFEFF' : 'transparent'
              }}
            >
              {link.label}
            </button>
          ))}

          <div style={{ paddingTop: '0.5rem', borderTop: '1px solid #F1F5F9', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="btn-whatsapp"
              style={{ width: '100%', padding: '0.75rem' }}
            >
              <MessageSquare size={18} />
              <span>WhatsApp Us (8668007485)</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
