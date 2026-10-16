import React, { useState, useEffect, useCallback } from 'react';
// Force HMR update for Navigation Layout
import { Logo } from './Logo';
import { ShoppingCart, Calendar, Home, UtensilsCrossed, Settings, Sun, Moon, Globe, MoreHorizontal } from 'lucide-react';
import { useApp, Page } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

// SHA-256 hash of the admin password, set in .env (see .env.example)
const ADMIN_PASSWORD_HASH = import.meta.env.VITE_ADMIN_PASSWORD_HASH as string | undefined;

async function isAdminPassword(password: string): Promise<boolean> {
  if (!ADMIN_PASSWORD_HASH) {
    console.error('VITE_ADMIN_PASSWORD_HASH is not set: admin access is disabled.');
    return false;
  }
  if (!crypto?.subtle) {
    // crypto.subtle only exists over HTTPS or on localhost
    console.error('Admin login requires HTTPS (or localhost).');
    return false;
  }
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
  const hash = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return hash === ADMIN_PASSWORD_HASH.trim().toLowerCase();
}

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  cartItemsCount: number;
}

export function Navigation({ currentPage, onNavigate, cartItemsCount }: NavigationProps) {
  const { language, setLanguage, theme, setTheme, toggleTheme, t } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [clickTimer, setClickTimer] = useState<NodeJS.Timeout | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');

  const navItems: { id: Page; label: string; icon: any }[] = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'menu', label: t('menu'), icon: UtensilsCrossed },
    { id: 'reservation', label: t('reservation'), icon: Calendar },
  ];

  const handleLogoClick = () => {
    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);

    if (newClicks === 7) {
      setShowAuthModal(true);
      setLogoClicks(0);
    } else {
      const timer = setTimeout(() => {
        setLogoClicks(0);
      }, 2000);
      setClickTimer(timer);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await isAdminPassword(password)) {
      onNavigate('admin');
      setShowAuthModal(false);
      setPassword('');
    } else {
      alert(t('wrongPassword'));
      setPassword('');
    }
  };

  return (
    <>
      {/* Top Branding Bar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-md border-b border-border py-3 px-4 flex justify-between items-center md:px-8">
        <button
          onClick={handleLogoClick}
          className="hover:opacity-80 transition-opacity relative group"
        >
          <Logo size="sm" />
          {logoClicks > 0 && logoClicks < 7 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs"
            >
              {logoClicks}
            </motion.div>
          )}
        </button>

        {/* Contact/Info could go here for desktop */}
        {/* Top Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('cart')}
            className={`relative p-2 rounded-full transition-colors ${currentPage === 'cart'
              ? 'bg-primary/10 text-primary'
              : 'hover:bg-muted text-muted-foreground'
              }`}
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemsCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg border-2 border-card"
              >
                {cartItemsCount}
              </motion.span>
            )}
          </button>

          <div className="relative">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-full transition-colors ${showSettings
                ? 'bg-primary/10 text-primary'
                : 'hover:bg-muted text-muted-foreground'
                }`}
            >
              <Settings className={`w-6 h-6 transition-transform ${showSettings ? 'rotate-90' : ''}`} />
            </button>

            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 w-72 bg-card rounded-2xl shadow-2xl border border-border overflow-hidden z-[60] p-4"
                >
                  <div className="mb-4">
                    <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-widest mb-3 px-1">{t('appearance')}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setTheme('light')}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2 ${theme === 'light' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
                          }`}
                      >
                        <Sun className="w-5 h-5" />
                        <span className="text-xs font-medium">{t('lightMode')}</span>
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2 ${theme === 'dark' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
                          }`}
                      >
                        <Moon className="w-5 h-5" />
                        <span className="text-xs font-medium">{t('darkMode')}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-widest mb-3 px-1">{t('language')}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setLanguage('fr')}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2 ${language === 'fr' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
                          }`}
                      >
                        <Globe className="w-5 h-5" />
                        <span className="text-xs font-medium">Français</span>
                      </button>
                      <button
                        onClick={() => setLanguage('en')}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2 ${language === 'en' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'
                          }`}
                      >
                        <Globe className="w-5 h-5" />
                        <span className="text-xs font-medium">English</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border text-[10px] text-muted-foreground text-center">
                    IRIS CUISINE v2.0 • {language === 'fr' ? 'Version Premium' : 'Premium Version'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-card w-full max-w-md rounded-2xl shadow-2xl border border-white/20 p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-primary animate-spin-slow" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">{t('adminAccess')}</h2>
                <p className="text-muted-foreground mt-2">{t('secretPassword')}</p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">{t('passwordLabel')}</label>
                  <input
                    autoFocus
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-center text-xl tracking-widest"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthModal(false);
                      setPassword('');
                    }}
                    className="flex-1 py-4 px-6 border border-border rounded-xl hover:bg-muted transition-colors font-medium"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 px-6 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 font-bold"
                  >
                    {t('correctPassword')}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Main Navigation Bar */}
      {/* Bottom Main Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border shadow-[0_-5px_20px_-10px_rgba(0,0,0,0.1)] pb-safe">
        <div className="max-w-4xl mx-auto px-2">
          <div className="flex items-center justify-around h-16 md:h-20 gap-1 pb-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center flex-1 py-2 rounded-xl transition-all relative ${currentPage === item.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${currentPage === item.id ? 'bg-primary/10' : ''
                  }`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] md:text-xs font-medium mt-1 uppercase tracking-wider">{item.label}</span>
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 w-8 h-1 bg-primary rounded-t-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {showSettings && (
        <div
          className="fixed inset-0 z-40 bg-black/5 md:bg-transparent"
          onClick={() => setShowSettings(false)}
        />
      )
      }

      {/* Spacer for content */}
      <div className="h-16 w-full" />
    </>
  );
}
