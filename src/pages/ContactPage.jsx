import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Product Enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = `Hi Sri Raghavendra Products, I am contacting you via website.
Name: ${formData.name}
Phone: ${formData.phone}
Subject: ${formData.subject}
Message: ${formData.message}`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div style={{ background: '#F8FAFC', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #06B6D4 0%, #0F172A 100%)', color: '#FFFFFF', padding: 'clamp(2.5rem, 5vw, 4rem) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag badge-aqua" style={{ marginBottom: '0.75rem' }}>
            <Phone size={13} />
            Direct Manufacturer Contact
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 5vw, 2.5rem)', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.65rem' }}>
            Contact Sri Raghavendra Products
          </h1>
          <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', color: '#ECFEFF', maxWidth: '640px', margin: '0 auto' }}>
            Have questions about our household cleaning products or bulk supply in Puducherry? Get in touch with us today.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Cards + Form */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1.5rem, 4vw, 3rem)'
        }}>
          
          {/* Left Column: Direct Info Cards */}
          <div>
            <h2 style={{ fontSize: '1.85rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1.5rem' }}>
              Contact Information
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              
              <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontFamily: 'Outfit', color: '#0F172A' }}>Office & Unit Address</h4>
                  <p style={{ fontSize: '0.875rem', color: '#334155', lineHeight: 1.5, marginTop: '0.2rem' }}>
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#EFF6FF', color: '#1E3A8A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontFamily: 'Outfit', color: '#0F172A' }}>Phone Numbers</h4>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#1E3A8A' }}>
                    <a href="tel:8668007485" style={{ color: '#1E3A8A' }}>8668007485</a> / <a href="tel:9442246890" style={{ color: '#1E3A8A' }}>9442246890</a>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Call anytime for product orders & quotes</div>
                </div>
              </div>

              <div style={{ background: '#FFFFFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #E2E8F0', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FDF4FF', color: '#C026D3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontFamily: 'Outfit', color: '#0F172A' }}>Email Address</h4>
                  <a href={`mailto:${COMPANY_INFO.email}`} style={{ fontSize: '0.925rem', fontWeight: 600, color: '#334155' }}>
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div style={{ background: '#ECFEFF', padding: '1.5rem', borderRadius: '16px', border: '1px solid #A5F3FC', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#25D366', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontFamily: 'Outfit', color: '#0891B2' }}>WhatsApp Enquiries</h4>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.875rem', fontWeight: 700, color: '#06B6D4', textDecoration: 'underline' }}>
                    Chat with us directly on 8668007485
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: '24px',
            border: '1px solid #E2E8F0',
            boxShadow: 'var(--shadow-lg)',
            padding: '2.5rem'
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#ECFEFF', color: '#06B6D4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                  <CheckCircle2 size={36} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.5rem' }}>
                  Enquiry Submitted!
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  Thank you, <strong>{formData.name}</strong>. We will review your message regarding "<strong>{formData.subject}</strong>" and respond shortly.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary"
                  style={{ width: '100%', padding: '0.8rem' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.2rem' }}>
                    Send Us an Enquiry
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
                    Fill in your details and message below.
                  </p>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 8668007485"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>
                    Subject *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem', background: '#FFFFFF' }}
                  >
                    <option value="General Product Enquiry">General Product Enquiry</option>
                    <option value="Wholesale Bulk Quote">Wholesale & Bulk Price Quote</option>
                    <option value="Distributorship Opportunity">Distributorship / Dealership</option>
                    <option value="Floor Cleaner Enquiry">Floor Cleaner Enquiry</option>
                    <option value="Dish Wash Liquid Enquiry">Dish Wash Liquid Enquiry</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.35rem' }}>
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your enquiry message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem', resize: 'vertical' }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.4rem' }}
                >
                  <Send size={18} />
                  <span>Send Enquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Puducherry Location Google Map */}
        <div style={{ marginTop: '5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '1rem' }}>
            Location Map — Puducherry
          </h3>
          <div style={{
            background: '#E2E8F0',
            borderRadius: '24px',
            height: '340px',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid #CBD5E1'
          }}>
            <iframe
              title="Sri Raghavendra Products Puducherry Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.585408356957!2d79.7950!3d11.9365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5363e72808c1b3%3A0x6b77c5efc0765955!2sReddiarpalayam%2C%20Puducherry!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>

    </div>
  );
}
