import React from 'react';
import WholesaleForm from '../components/WholesaleForm';
import { Building2, ShieldCheck, Factory, Award } from 'lucide-react';

export default function WholesalePage() {
  return (
    <div>
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #059669 100%)', color: '#ffffff', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag badge-emerald" style={{ marginBottom: '0.75rem' }}>
            <Building2 size={13} />
            Commercial & Bulk Procurement
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#ffffff', marginBottom: '0.75rem' }}>
            Wholesale & Bulk Enquiries
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#d1fae5', maxWidth: '680px', margin: '0 auto' }}>
            We manufacture and supply commercial-grade liquid cleaning solutions for hotels, hospitals, schools, offices, apartment complexes, retailers, and cleaning agencies.
          </p>
        </div>
      </section>

      {/* Embedded Wholesale Form & Details */}
      <WholesaleForm />
    </div>
  );
}
