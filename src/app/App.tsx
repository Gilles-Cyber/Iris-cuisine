import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { MenuItem } from './data/menuItems';
import { ReservationPage } from './components/ReservationPage';
import { CartPage } from './components/CartPage';
import { AdminPage } from './components/AdminPage';
import { FloatingControls } from './components/FloatingControls';
import { Toaster } from 'sonner';
import { Footer } from './components/Footer';
import { AppProvider, Page, useApp } from './context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface CartItem extends MenuItem {
  quantity: number;
}

interface Reservation {
  id: string;
  date: string;
  time: string;
  table: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load data from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('irisfood_cart');
    const savedReservations = localStorage.getItem('irisfood_reservations');
    const savedFavorites = localStorage.getItem('irisfood_favorites');

    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }

    if (savedReservations) {
      try {
        setReservations(JSON.parse(savedReservations));
      } catch (e) {
        console.error('Error loading reservations:', e);
      }
    }

    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Error loading favorites:', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('irisfood_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save reservations to localStorage
  useEffect(() => {
    localStorage.setItem('irisfood_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('irisfood_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleMakeReservation = (reservation: Omit<Reservation, 'id'>) => {
    const newReservation: Reservation = {
      ...reservation,
      id: `RES-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setReservations((prev) => [...prev, newReservation]);
  };

  const handleToggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-background pt-16 pb-24">
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          cartItemsCount={totalCartItems}
        />

        <FloatingControls />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}

            {currentPage === 'menu' && (
              <MenuPage
                onAddToCart={handleAddToCart}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {currentPage === 'reservation' && (
              <ReservationPage
                existingReservations={reservations}
                onMakeReservation={handleMakeReservation}
              />
            )}

            {currentPage === 'cart' && (
              <CartPage
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'admin' && (
              <AdminPage reservations={reservations} cartHistory={[]} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Toast notifications */}
        <ThemedToaster />

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </AppProvider>
  );
}
// Toast notifications follow the app's light/dark theme
function ThemedToaster() {
  const { theme } = useApp();
  return <Toaster position="bottom-right" richColors closeButton theme={theme} />;
}
