import React, { useState } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Sparkles, Search, Filter, Layers, Send } from 'lucide-react';

export default function ProductsPage({ onViewDetails, onEnquire, onOpenGeneralEnquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ background: '#F8FAFC', paddingBottom: '5rem' }}>
      
      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #06B6D4 100%)', color: '#FFFFFF', padding: 'clamp(2.5rem, 5vw, 4rem) 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Cleaning Products Catalogue
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 5vw, 2.5rem)', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.65rem' }}>
            Household Cleaning Products in Puducherry
          </h1>
          <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', color: '#ECFEFF', maxWidth: '680px', margin: '0 auto' }}>
            Explore home cleaning products from Sri Raghavendra Products—your premier floor cleaner supplier and detergent liquid supplier in Puducherry.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="container" style={{ marginTop: '-1.75rem', position: 'relative', zIndex: 10 }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '18px',
          padding: 'clamp(1rem, 3vw, 1.5rem)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid #E2E8F0',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          
          {/* Search Bar */}
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input
              type="text"
              placeholder="Search products (e.g. Floor Cleaner, Dish Wash, Detergent)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 2.6rem',
                borderRadius: '10px',
                border: '1.5px solid #CBD5E1',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Category Tabs: Smooth Horizontal Swipe on Mobile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
            <span className="desktop-only" style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginRight: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem', flexShrink: 0 }}>
              <Filter size={13} /> Categories:
            </span>
            
            <div className="mobile-scroll-x" style={{ flexGrow: 1, paddingBottom: '0.25rem' }}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: '0.45rem 0.95rem',
                    borderRadius: '20px',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    background: selectedCategory === cat.id ? '#06B6D4' : '#F1F5F9',
                    color: selectedCategory === cat.id ? '#FFFFFF' : '#0F172A',
                    border: selectedCategory === cat.id ? '1px solid #06B6D4' : '1px solid #E2E8F0',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Product Grid */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: 'clamp(1.15rem, 3vw, 1.35rem)', fontFamily: 'Outfit', color: '#0F172A' }}>
            Showing {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
          </h3>
          <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
            Direct factory rates & Puducherry delivery
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div style={{ background: '#FFFFFF', borderRadius: '20px', padding: '3.5rem 1.5rem', textAlign: 'center', border: '1px solid #E2E8F0' }}>
            <Layers size={44} style={{ color: '#CBD5E1', marginBottom: '0.75rem' }} />
            <h4 style={{ fontSize: '1.2rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.4rem' }}>No matching products found</h4>
            <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '1.25rem' }}>Try adjusting your search query or view all categories.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="btn-primary"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onEnquire={onEnquire}
              />
            ))}
          </div>
        )}

      </div>

      {/* Bulk Order Mini Banner */}
      <div className="container" style={{ marginTop: '3.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ECFEFF 0%, #EFF6FF 100%)',
          borderRadius: '20px',
          border: '1.5px solid #A5F3FC',
          padding: 'clamp(1.25rem, 4vw, 2rem)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}>
          <div>
            <h4 style={{ fontSize: 'clamp(1.05rem, 3vw, 1.25rem)', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.25rem' }}>
              Wholesale Cleaning Products Supplier in Puducherry
            </h4>
            <p style={{ fontSize: '0.875rem', color: '#1E3A8A' }}>
              Sri Raghavendra Products offers 500ml, 1L, 5L, and 20L bulk supplies for homes, businesses, and retailers.
            </p>
          </div>

          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.75rem 1.4rem' }}
          >
            <Send size={16} />
            <span>Enquire Wholesale Supply</span>
          </button>
        </div>
      </div>

    </div>
  );
}
