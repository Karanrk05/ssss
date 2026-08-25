/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { MenuItem, CartItem } from './types';
import { DIGITAL_MENU_ITEMS } from './data/cafeData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickHighlights } from './components/QuickHighlights';
import { MenuSection } from './components/MenuSection';
import { MenuCardLightbox } from './components/MenuCardLightbox';
import { AboutAndAmbience } from './components/AboutAndAmbience';
import { GallerySection } from './components/GallerySection';
import { TableReservation } from './components/TableReservationModal';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationAndContact } from './components/LocationAndContact';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { OrderCartDrawer } from './components/OrderCartDrawer';
import { MobileQuickBar } from './components/MobileQuickBar';
import { BackgroundEffects } from './components/BackgroundEffects';
import { OwnerPortalModal } from './components/OwnerPortalModal';

const MENU_STORAGE_KEY = 'glitters_cafe_menu_items_v1';
const OWNER_AUTH_STORAGE_KEY = 'glitters_cafe_owner_auth_session';

export default function App() {
  // Dynamic editable Menu Items state (persisted to localStorage)
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(MENU_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not parse saved menu items, using defaults', e);
    }
    return DIGITAL_MENU_ITEMS;
  });

  // Owner authentication session state
  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(OWNER_AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [isOwnerPortalOpen, setIsOwnerPortalOpen] = useState(false);

  // Sync menu items to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems));
    } catch (e) {
      console.error('Failed to save menu items', e);
    }
  }, [menuItems]);

  // Sync owner auth state to sessionStorage
  const handleSetOwnerAuthenticated = (authenticated: boolean) => {
    setIsOwnerAuthenticated(authenticated);
    try {
      if (authenticated) {
        sessionStorage.setItem(OWNER_AUTH_STORAGE_KEY, 'true');
      } else {
        sessionStorage.removeItem(OWNER_AUTH_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to update session storage for owner auth', e);
    }
  };

  // Cart state persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('glitters_cafe_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [isMenuCardsLightboxOpen, setIsMenuCardsLightboxOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('glitters_cafe_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart]);

  // Owner Portal Menu Update Handlers
  const handleUpdateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );

    // Also update any matching item in cart with updated price/name
    setCart((prevCart) =>
      prevCart.map((cartEntry) =>
        cartEntry.item.id === updatedItem.id
          ? { ...cartEntry, item: updatedItem }
          : cartEntry
      )
    );
  };

  const handleAddMenuItem = (newItem: MenuItem) => {
    setMenuItems((prev) => [newItem, ...prev]);
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
    setCart((prevCart) => prevCart.filter((cartEntry) => cartEntry.item.id !== id));
  };

  const handleBulkUpdatePrices = ({
    type,
    value,
  }: {
    type: 'percent' | 'fixed';
    value: number;
  }) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        let newPrice = item.price;
        if (type === 'percent') {
          newPrice = Math.max(10, Math.round(item.price * (1 + value / 100)));
        } else {
          newPrice = Math.max(10, item.price + value);
        }
        return { ...item, price: newPrice };
      })
    );

    // Sync updated prices to cart
    setCart((prevCart) =>
      prevCart.map((cartEntry) => {
        let newPrice = cartEntry.item.price;
        if (type === 'percent') {
          newPrice = Math.max(10, Math.round(cartEntry.item.price * (1 + value / 100)));
        } else {
          newPrice = Math.max(10, cartEntry.item.price + value);
        }
        return {
          ...cartEntry,
          item: { ...cartEntry.item, price: newPrice },
        };
      })
    );
  };

  const handleResetMenuToDefault = () => {
    setMenuItems(DIGITAL_MENU_ITEMS);
    try {
      localStorage.removeItem(MENU_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    if (item.isAvailable === false) return;
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.item.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    setCart((prevCart) => {
      if (newQty <= 0) {
        return prevCart.filter((c) => c.item.id !== itemId);
      }
      return prevCart.map((c) =>
        c.item.id === itemId ? { ...c, quantity: newQty } : c
      );
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const cartItemsMap = useMemo(() => {
    const map: Record<string, number> = {};
    cart.forEach((c) => {
      map[c.item.id] = c.quantity;
    });
    return map;
  }, [cart]);

  return (
    <div className="min-h-screen bg-[#0c0906] text-[#f7f3ed] selection:bg-[#d4af37] selection:text-black font-sans relative overflow-x-hidden">
      {/* Dynamic Ambient Background Effects */}
      <BackgroundEffects />

      {/* Top Navigation */}
      <div className="relative z-40">
        <Navbar
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenReservation={() => setIsReservationModalOpen(true)}
          onOpenMenuCards={() => setIsMenuCardsLightboxOpen(true)}
          onOpenOwnerPortal={() => setIsOwnerPortalOpen(true)}
          isOwnerAuthenticated={isOwnerAuthenticated}
        />
      </div>

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* 1. Hero Overview */}
        <Hero
          onOpenReservation={() => setIsReservationModalOpen(true)}
          onOpenMenuCards={() => setIsMenuCardsLightboxOpen(true)}
        />

        {/* 2. Key Highlights Strip */}
        <div className="gold-divider-glow" />
        <QuickHighlights />
        <div className="gold-divider-glow" />

        {/* 3. Interactive Digital Menu with Dishes, Filter & Real-Time Price Edits */}
        <MenuSection
          menuItems={menuItems}
          onAddToCart={handleAddToCart}
          cartItemsMap={cartItemsMap}
          onOpenMenuCards={() => setIsMenuCardsLightboxOpen(true)}
          onOpenOwnerPortal={() => setIsOwnerPortalOpen(true)}
          isOwnerAuthenticated={isOwnerAuthenticated}
        />

        <div className="gold-divider-glow" />

        {/* 4. About & Ambience Story */}
        <AboutAndAmbience />

        <div className="gold-divider-glow" />

        {/* 5. Visual Photo Gallery */}
        <GallerySection
          onOpenMenuCards={() => setIsMenuCardsLightboxOpen(true)}
        />

        <div className="gold-divider-glow" />

        {/* 6. In-page Table Reservation Module */}
        <TableReservation />

        <div className="gold-divider-glow" />

        {/* 7. Google Verified Reviews & Ratings */}
        <ReviewsSection />

        <div className="gold-divider-glow" />

        {/* 8. Location, Directions, Map & Contact Details */}
        <LocationAndContact />

        <div className="gold-divider-glow" />

        {/* 9. FAQs */}
        <FAQSection />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer
          onOpenMenuCards={() => setIsMenuCardsLightboxOpen(true)}
          onOpenReservation={() => setIsReservationModalOpen(true)}
          onOpenOwnerPortal={() => setIsOwnerPortalOpen(true)}
        />
      </div>

      {/* Floating & Mobile Bar */}
      <MobileQuickBar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationModalOpen(true)}
      />

      {/* Slide-over Order Cart Drawer */}
      <OrderCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* Modal: Official Printed Menu Cards Lightbox (8 HD pages) */}
      <MenuCardLightbox
        isOpen={isMenuCardsLightboxOpen}
        onClose={() => setIsMenuCardsLightboxOpen(false)}
      />

      {/* Modal: Table Reservation Dialog */}
      <TableReservation
        isModal={true}
        isOpen={isReservationModalOpen}
        onClose={() => setIsReservationModalOpen(false)}
      />

      {/* Modal: Cafe Owner Management Portal (Password Protected) */}
      <OwnerPortalModal
        isOpen={isOwnerPortalOpen}
        onClose={() => setIsOwnerPortalOpen(false)}
        menuItems={menuItems}
        onUpdateMenuItem={handleUpdateMenuItem}
        onAddMenuItem={handleAddMenuItem}
        onDeleteMenuItem={handleDeleteMenuItem}
        onBulkUpdatePrices={handleBulkUpdatePrices}
        onResetMenuToDefault={handleResetMenuToDefault}
        isOwnerAuthenticated={isOwnerAuthenticated}
        setIsOwnerAuthenticated={handleSetOwnerAuthenticated}
      />
    </div>
  );
}
