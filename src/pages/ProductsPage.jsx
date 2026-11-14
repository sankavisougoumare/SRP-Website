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
      <section style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #06B6D4 100%)', color: '#FFFFFF', padding: '3.5rem 0 4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            Cleaning Products Catalogue
          </span>
          <h1 style={{ fontSize: '2.5rem', fontFamily: 'Outfit', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            Household Cleaning Products in Puducherry
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#ECFEFF', maxWidth: '680px', margin: '0 auto' }}>
            Explore home cleaning products from Sri Raghavendra Products—your premier floor cleaner supplier and detergent liquid supplier in Puducherry.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid #E2E8F0',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          
          {/* Search Bar */}
          <div style={{ position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input
              type="text"
              placeholder="Search home cleaning products (e.g. Floor Cleaner, Dish Wash, Detergent Liquid, Toilet Cleaner)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 3rem',
                borderRadius: '12px',
                border: '1.5px solid #CBD5E1',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginRight: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Filter size={14} /> Categories:
            </span>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '0.5rem 1.15rem',
                  borderRadius: '25px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  background: selectedCategory === cat.id ? '#06B6D4' : '#F1F5F9',
                  color: selectedCategory === cat.id ? '#FFFFFF' : '#0F172A',
                  border: selectedCategory === cat.id ? '1px solid #06B6D4' : '1px solid #E2E8F0',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Product Grid */}
      <div className="container" style={{ marginTop: '3rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.35rem', fontFamily: 'Outfit', color: '#0F172A' }}>
            Showing {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
          </h3>
          <span style={{ fontSize: '0.875rem', color: '#64748B' }}>
            Click "Enquire Now" or "WhatsApp" for pricing & bulk availability
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div style={{ background: '#FFFFFF', borderRadius: '20px', padding: '4rem 2rem', textAlign: 'center', border: '1px solid #E2E8F0' }}>
            <Layers size={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1.25rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.5rem' }}>No matching products found</h4>
            <p style={{ fontSize: '0.9rem', color: '#64748B', marginBottom: '1.5rem' }}>Try adjusting your search query or view all categories.</p>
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
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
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

      {/* Floating Catalogue Help Banner */}
      <div className="container" style={{ marginTop: '4rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ECFEFF 0%, #EFF6FF 100%)',
          borderRadius: '20px',
          border: '1.5px solid #A5F3FC',
          padding: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.2rem', fontFamily: 'Outfit', color: '#0F172A', marginBottom: '0.25rem' }}>
              Wholesale Cleaning Products Supplier in Puducherry
            </h4>
            <p style={{ fontSize: '0.9rem', color: '#1E3A8A' }}>
              Sri Raghavendra Products offers 500ml, 1L, 5L, and 20L bulk supplies for homes, businesses, and retailers.
            </p>
          </div>

          <button
            onClick={onOpenGeneralEnquiry}
            className="btn-primary"
            style={{ padding: '0.75rem 1.5rem' }}
          >
            <Send size={16} />
            <span>Enquire Wholesale Supply</span>
          </button>
        </div>
      </div>

    </div>
  );
}
