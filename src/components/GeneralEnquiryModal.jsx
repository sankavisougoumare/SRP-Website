import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/products';

export default function GeneralEnquiryModal({ initialProduct, initialSize, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: initialProduct ? initialProduct.name : 'ESSAR & SUPREME Range',
    size: initialSize || (initialProduct ? initialProduct.availableSizes[0] : 'Standard Pack'),
    message: initialProduct ? `I am interested in getting details and price quote for ${initialProduct.name}.` : ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = `Hi Sri Raghavendra Products, I am interested in ${formData.product} (${formData.size}).
Name: ${formData.name}
Phone: ${formData.phone}
Message: ${formData.message}`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-card"
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          maxWidth: '540px',
          width: '100%',
          padding: 'clamp(1.25rem, 4vw, 2.25rem)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          maxHeight: '92vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: '#F1F5F9',
            color: '#0F172A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer'
          }}
          aria-label="Close modal"
        >
          <X size={17} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
              <CheckCircle2 size={30} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>
              Enquiry Sent Successfully!
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              Thank you, <strong>{formData.name}</strong>. We will contact you at <strong>{formData.phone}</strong> shortly with pricing and delivery terms in Puducherry.
            </p>

            <div className="btn-responsive-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ width: '100%', padding: '0.8rem' }}
              >
                <MessageSquare size={17} />
                <span>Chat on WhatsApp Instantly</span>
              </a>

              <button
                onClick={onClose}
                className="btn-secondary"
                style={{ width: '100%', padding: '0.75rem' }}
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <span className="badge-tag badge-aqua">
                <Sparkles size={12} /> Direct Factory Enquiry
              </span>
            </div>

            <h3 style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.35rem' }}>
              Product Enquiry & Quotation
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.25rem' }}>
              Fill in your details below. We deliver across Puducherry for homes, retailers, and bulk buyers.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.785rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.3rem' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 0.9rem',
                    borderRadius: '8px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.785rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.3rem' }}>
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 94422 46890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.785rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.3rem' }}>
                    Product Interested In
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '0.875rem',
                      outline: 'none',
                      background: '#FFFFFF'
                    }}
                  >
                    <option value="All Products / Complete Lineup">All Products / General Enquiry</option>
                    {PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.785rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.3rem' }}>
                  Requirement / Quantity / Location in Puducherry
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us what quantities (e.g. 5L cans, 20L cans, monthly delivery) you need..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 0.9rem',
                    borderRadius: '8px',
                    border: '1.5px solid #CBD5E1',
                    fontSize: '0.875rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div className="btn-responsive-group" style={{ display: 'flex', gap: '0.65rem', marginTop: '0.5rem' }}>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ flexGrow: 1, padding: '0.8rem' }}
                >
                  <Send size={15} />
                  <span>Submit Enquiry</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                  style={{ padding: '0.8rem 1.15rem' }}
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
