import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomBar from './components/MobileBottomBar';
import ProductDetailModal from './components/ProductDetailModal';
import GeneralEnquiryModal from './components/GeneralEnquiryModal';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import WholesalePage from './pages/WholesalePage';
import CleaningGuidePage from './pages/CleaningGuidePage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [detailProduct, setDetailProduct] = useState(null);
  const [enquiryModalState, setEnquiryModalState] = useState({
    isOpen: false,
    product: null,
    size: ''
  });

  const handleOpenDetail = (product) => {
    setDetailProduct(product);
  };

  const handleCloseDetail = () => {
    setDetailProduct(null);
  };

  const handleOpenEnquire = (product = null, size = '') => {
    setEnquiryModalState({
      isOpen: true,
      product,
      size
    });
  };

  const handleCloseEnquire = () => {
    setEnquiryModalState({
      isOpen: false,
      product: null,
      size: ''
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      
      {/* Sticky Header Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenGeneralEnquiry={() => handleOpenEnquire()}
      />

      {/* Main Dynamic View Router */}
      <main style={{ flexGrow: 1 }}>
        {activePage === 'home' && (
          <HomePage
            setActivePage={setActivePage}
            onViewDetails={handleOpenDetail}
            onEnquire={handleOpenEnquire}
            onOpenGeneralEnquiry={() => handleOpenEnquire()}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            onViewDetails={handleOpenDetail}
            onEnquire={handleOpenEnquire}
            onOpenGeneralEnquiry={() => handleOpenEnquire()}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onOpenGeneralEnquiry={() => handleOpenEnquire()}
          />
        )}

        {activePage === 'wholesale' && (
          <WholesalePage />
        )}

        {activePage === 'cleaning-guide' && (
          <CleaningGuidePage
            onOpenGeneralEnquiry={() => handleOpenEnquire()}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenGeneralEnquiry={() => handleOpenEnquire()}
      />

      {/* Floating Widgets */}
      <FloatingWhatsApp selectedProduct={detailProduct || enquiryModalState.product} />
      <MobileBottomBar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onOpenGeneralEnquiry={() => handleOpenEnquire()} 
      />

      {/* Modals */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          onClose={handleCloseDetail}
          onEnquireProduct={handleOpenEnquire}
          onViewDetails={handleOpenDetail}
        />
      )}

      {enquiryModalState.isOpen && (
        <GeneralEnquiryModal
          initialProduct={enquiryModalState.product}
          initialSize={enquiryModalState.size}
          onClose={handleCloseEnquire}
        />
      )}

    </div>
  );
}
