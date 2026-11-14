import React from 'react';
import GalleryLightbox from '../components/GalleryLightbox';
import { Image as ImageIcon } from 'lucide-react';

export default function GalleryPage() {
  return (
    <div>
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0284c7 100%)', color: '#ffffff', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag badge-blue" style={{ marginBottom: '0.75rem' }}>
            <ImageIcon size={13} />
            Photo Showcase
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#ffffff', marginBottom: '0.75rem' }}>
            Facility & Product Gallery
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#e0f2fe', maxWidth: '640px', margin: '0 auto' }}>
            Take a visual tour of our automated chemical formulation plant, packaging carousels, quality lab, and product lineups.
          </p>
        </div>
      </section>

      {/* Embedded Lightbox */}
      <GalleryLightbox />
    </div>
  );
}
