import React, { useState } from 'react';
import { 
  Building2, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Factory,
  Award,
  Truck
} from 'lucide-react';
import { PRODUCTS, COMPANY_INFO } from '../data/products';

export default function WholesaleForm() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    location: 'Puducherry',
    businessType: 'Hotels & Hospitality',
    productInterestedIn: 'ESSAR Floor Cleaner (Bulk 5L / 20L)',
    estimatedQuantity: '50 - 200 Litres / Month',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const businessTypes = [
    'Hotels & Hospitality',
    'Restaurants & Food Chains',
    'Corporate Offices & Commercial Premises',
    'Schools & Educational Institutions',
    'Hospitals & Clinics',
    'Hostels & Co-living Spaces',
    'Apartment Communities & RWA',
    'Housekeeping & Cleaning Companies',
    'Retail Stores & Supermarkets',
    'Wholesale Dealers & Distributors'
  ];

  const quantityRanges = [
    'Trial Order (10 - 50 Litres)',
    'Medium Bulk (50 - 200 Litres / Month)',
    'Large Commercial (200 - 1,000 Litres / Month)',
    'Industrial Bulk (1,000+ Litres / Month)'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = `Hi Sri Raghavendra Products, I am submitting a Wholesale Enquiry for ${formData.businessName || 'my business'}.
Contact Person: ${formData.name}
Business Type: ${formData.businessType}
Phone: ${formData.phone}
Location: ${formData.location}
Product: ${formData.productInterestedIn}
Est. Quantity: ${formData.estimatedQuantity}
Message: ${formData.message || 'Please send wholesale catalog.'}`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="section-padding" style={{ background: '#ffffff' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-header">
          <span className="badge-tag badge-blue" style={{ marginBottom: '0.75rem' }}>
            <Building2 size={13} />
            Bulk & Wholesale Supply
          </span>
          <h2>Wholesale & Bulk Enquiries</h2>
          <p>We manufacture ESSAR & SUPREME household cleaning products and supply homes, businesses, retailers, and bulk buyers with affordable pricing and reliable delivery.</p>
        </div>

        {/* Target B2B Sectors Pills */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0.6rem',
          marginBottom: '3.5rem',
          maxWidth: '960px',
          margin: '0 auto 3.5rem auto'
        }}>
          {businessTypes.map((type, idx) => (
            <span
              key={idx}
              style={{
                background: '#f0f9ff',
                color: '#0369a1',
                border: '1px solid #bae6fd',
                padding: '0.45rem 0.9rem',
                borderRadius: '30px',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <CheckCircle2 size={14} style={{ color: '#0284c7' }} />
              {type}
            </span>
          ))}
        </div>

        {/* Main Grid: Benefits + Form */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1.5rem, 4vw, 3rem)',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Why Partner With Us */}
          <div>
            <h3 style={{ fontSize: '1.6rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '1rem' }}>
              Direct Manufacturer Wholesale Supply
            </h3>

            <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6, marginBottom: '2rem' }}>
              Buy directly from the manufacturer. We supply 500ml, 1L, 5L cans, and 20L bulk containers with affordable pricing and quality guarantee.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Factory size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.2rem' }}>Direct Factory Supply</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manufactured in Reddiarpalayam, Puducherry with strict quality control.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f0f9ff', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Award size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.2rem' }}>Effective & Affordable</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Attractive bulk pricing discounts for commercial orders and store distributors.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fdf4ff', color: '#c026d3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Truck size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.2rem' }}>Reliable Delivery</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Prompt local doorstep delivery across Puducherry and nearby areas.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Wholesale Form */}
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: 'var(--shadow-lg)',
            padding: '2.25rem'
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                  <CheckCircle2 size={36} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.5rem' }}>
                  Wholesale Enquiry Received!
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  Thank you, <strong>{formData.name}</strong> ({formData.businessName}). We will review your details and call you at <strong>{formData.phone}</strong> with wholesale price details.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp"
                    style={{ width: '100%', padding: '0.85rem' }}
                  >
                    <MessageSquare size={18} />
                    <span>Instant Chat on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                    style={{ width: '100%', padding: '0.75rem' }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'Outfit', color: '#0f172a', marginBottom: '0.2rem' }}>
                  Request Wholesale Quotation
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Company / Business Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Hotel / Store Name"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 8668007485"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Location / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Reddiarpalayam, Puducherry"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Business Type
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#ffffff' }}
                    >
                      {businessTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Product Interested In
                    </label>
                    <select
                      value={formData.productInterestedIn}
                      onChange={(e) => setFormData({ ...formData, productInterestedIn: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#ffffff' }}
                    >
                      {PRODUCTS.map(p => (
                        <option key={p.id} value={`${p.name} (${p.brand})`}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Complete ESSAR & SUPREME Range">Complete Cleaning Range</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                      Estimated Quantity
                    </label>
                    <select
                      value={formData.estimatedQuantity}
                      onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: '#ffffff' }}
                    >
                      {quantityRanges.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.35rem' }}>
                    Specific Requirements / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mention required pack sizes (500ml, 1L, 5L, 20L) or delivery details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.85rem', marginTop: '0.5rem', fontSize: '1rem' }}
                >
                  <Send size={18} />
                  <span>Submit Wholesale Enquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
