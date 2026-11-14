import React from 'react';
import { Sparkles, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES } from '../data/products';

export default function Footer({ setActivePage, onOpenGeneralEnquiry }) {
  const handleNav = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0F172A', color: '#94A3B8', paddingTop: '4.5rem', paddingBottom: '3rem', borderTop: '1px solid #1E293B' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem'
        }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #06B6D4, #1E3A8A)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <Sparkles size={24} />
              </div>
              <div>
                <div style={{ fontFamily: 'Outfit', fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF' }}>
                  Sri Raghavendra <span style={{ color: '#06B6D4' }}>Products</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#ECFEFF', fontWeight: 600 }}>
                  Home Cleaning Products Manufacturer
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem', color: '#CBD5E1' }}>
              "{COMPANY_INFO.tagline}" — Trusted manufacturer and supplier of quality household cleaning products offering effective and affordable solutions for everyday cleaning needs.
            </p>

            <div style={{ fontSize: '0.85rem', color: '#06B6D4', fontWeight: 600 }}>
              Puducherry Manufacturing & Supply Unit
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '1.25rem', fontFamily: 'Outfit' }}>Quick Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.925rem' }}>
              <li><button onClick={() => handleNav('home')} style={{ color: '#CBD5E1' }}>Home</button></li>
              <li><button onClick={() => handleNav('products')} style={{ color: '#CBD5E1' }}>Product Catalogue</button></li>
              <li><button onClick={() => handleNav('about')} style={{ color: '#CBD5E1' }}>About Us</button></li>
              <li><button onClick={() => handleNav('wholesale')} style={{ color: '#CBD5E1' }}>Wholesale & Bulk Enquiries</button></li>
              <li><button onClick={() => handleNav('cleaning-guide')} style={{ color: '#CBD5E1' }}>Cleaning Guide & Tips</button></li>
              <li><button onClick={() => handleNav('contact')} style={{ color: '#CBD5E1' }}>Contact Us</button></li>
            </ul>
          </div>

          {/* Cleaning Categories */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '1.25rem', fontFamily: 'Outfit' }}>Our Products</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.925rem' }}>
              {PRODUCT_CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleNav('products')}
                    style={{ color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <ArrowRight size={13} style={{ color: '#06B6D4' }} />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '1.25rem', fontFamily: 'Outfit' }}>Contact Details</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={20} style={{ color: '#06B6D4', flexShrink: 0, marginTop: '3px' }} />
                <span style={{ color: '#CBD5E1' }}>{COMPANY_INFO.address}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} style={{ color: '#06B6D4', flexShrink: 0 }} />
                <div>
                  <a href="tel:8668007485" style={{ color: '#FFFFFF', fontWeight: 600 }}>8668007485</a> / <a href="tel:9442246890" style={{ color: '#FFFFFF', fontWeight: 600 }}>9442246890</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} style={{ color: '#06B6D4', flexShrink: 0 }} />
                <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#CBD5E1' }}>{COMPANY_INFO.email}</a>
              </div>
              
              <div style={{ marginTop: '0.75rem' }}>
                <button
                  onClick={onOpenGeneralEnquiry}
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.65rem' }}
                >
                  Send Business Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #1E293B',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem'
        }}>
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Puducherry, India.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', color: '#64748B' }}>
            <span style={{ color: '#06B6D4' }}>Freshness for Every Home</span>
            <span>Product Showcase & Bulk Lead Generation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
