import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { MenuPage, MenuItem } from './components/MenuPage';
import { ReservationPage } from './components/ReservationPage';
import { CartPage } from './components/CartPage';
import { AdminPage } from './components/AdminPage';
import { Footer } from './components/Footer';
import { Toaster } from 'sonner';
import { AppProvider } from './context/AppContext';

type Page = 'home' | 'menu' | 'reservation' | 'cart' | 'admin';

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

  // Load data from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('irisfood_cart');
    const savedReservations = localStorage.getItem('irisfood_reservations');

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
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('irisfood_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save reservations to localStorage
  useEffect(() => {
    localStorage.setItem('irisfood_reservations', JSON.stringify(reservations));
  }, [reservations]);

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
      <div className="min-h-screen bg-background">
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          cartItemsCount={totalCartItems}
        />

        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}

        {currentPage === 'menu' && <MenuPage onAddToCart={handleAddToCart} />}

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
          />
        )}

        {currentPage === 'admin' && (
          <AdminPage
            reservations={reservations}
            cartHistory={[]}
          />
        )}

        {/* Toast notifications */}
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          theme="light"
        />

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </AppProvider>
  );
}