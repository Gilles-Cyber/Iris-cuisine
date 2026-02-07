import React, { useState } from 'react';
import { Logo } from './Logo';
import { ShoppingCart, Calendar, Home, UtensilsCrossed, Settings, Sun, Moon, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartItemsCount: number;
}

export function Navigation({ currentPage, onNavigate, cartItemsCount }: NavigationProps) {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [clickTimer, setClickTimer] = useState<NodeJS.Timeout | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');

  const navItems = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'menu', label: t('menu'), icon: UtensilsCrossed },
    { id: 'reservation', label: t('reservation'), icon: Calendar },
  ];

  const handleLogoClick = () => {
    // Clear existing timer
    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);

    if (newClicks === 7) {
      // Show password prompt
      setShowAuthModal(true);
      setLogoClicks(0);
    } else {
      // Navigate to home on single click
      if (newClicks === 1) {
        onNavigate('home');
      }

      // Reset counter after 2 seconds
      const timer = setTimeout(() => {
        setLogoClicks(0);
      }, 2000);
      setClickTimer(timer);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Gilles1234') {
      onNavigate('admin');
      setShowAuthModal(false);
      setPassword('');
    } else {
      alert('Mot de passe incorrect');
      setPassword('');
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      {/* Auth Modal */}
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
                <h2 className="text-2xl font-bold text-foreground">Accès Administrateur</h2>
                <p className="text-muted-foreground mt-2">Veuillez entrer le mot de passe secret</p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Mot De Passe</label>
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
                    Se connecter
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:gap-4">
          {/* Top Row: Logo and Utilities */}
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={handleLogoClick}
              className="hover:opacity-80 transition-opacity relative"
            >
              <Logo size="md" />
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



            {/* Right side buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="p-3 rounded-lg hover:bg-muted transition-colors relative group"
                title={language === 'fr' ? 'Switch to English' : 'Passer en Français'}
              >
                <Globe className="w-6 h-6 text-foreground" />
                <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-primary text-white rounded-full px-1">
                  {language.toUpperCase()}
                </span>
              </button>

              <button
                onClick={toggleTheme}
                className="p-3 rounded-lg hover:bg-muted transition-colors"
                title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                {theme === 'light' ? (
                  <Sun className="w-6 h-6 text-primary" />
                ) : (
                  <Moon className="w-6 h-6 text-foreground" />
                )}
              </button>

              <button
                onClick={() => onNavigate('cart')}
                className="relative p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-foreground" />
                {cartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </button>

              {/* Settings Button */}
              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <Settings className="w-6 h-6 text-foreground" />
                </button>

                {/* Settings Dropdown */}
                <AnimatePresence>
                  {showSettings && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-64 bg-card rounded-xl shadow-2xl border border-border overflow-hidden"
                    >
                      <div className="p-4 border-b border-border">
                        <h3 className="font-medium mb-1">{t('settings')}</h3>
                        <p className="text-xs text-muted-foreground">
                          {t('language')} & {t('theme')}
                        </p>
                      </div>

                      {/* Theme Toggle */}
                      <div className="p-4 border-b border-border">
                        <label className="text-sm mb-2 block">{t('theme')}</label>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              if (theme === 'dark') toggleTheme();
                            }}
                            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${theme === 'light'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                              }`}
                          >
                            <Sun className="w-4 h-4" />
                            <span className="text-sm">{t('lightMode')}</span>
                          </button>
                          <button
                            onClick={() => {
                              if (theme === 'light') toggleTheme();
                            }}
                            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${theme === 'dark'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                              }`}
                          >
                            <Moon className="w-4 h-4" />
                            <span className="text-sm">{t('darkMode')}</span>
                          </button>
                        </div>
                      </div>

                      {/* Language Toggle */}
                      <div className="p-4">
                        <label className="text-sm mb-2 block">{t('language')}</label>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setLanguage('fr')}
                            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${language === 'fr'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                              }`}
                          >
                            <Globe className="w-4 h-4" />
                            <span className="text-sm">Français</span>
                          </button>
                          <button
                            onClick={() => setLanguage('en')}
                            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${language === 'en'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                              }`}
                          >
                            <Globe className="w-4 h-4" />
                            <span className="text-sm">English</span>
                          </button>
                        </div>
                      </div>

                      {/* Admin hint */}
                      <div className="p-3 bg-muted/30 text-xs text-muted-foreground text-center">
                        💡 {language === 'fr' ? 'Cliquez 7 fois sur le logo pour accéder à l\'admin' : 'Click the logo 7 times to access admin'}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Desktop Navigation (Bottom Row) */}
          <div className="hidden md:flex items-center justify-center gap-8 pb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all ${currentPage === item.id
                  ? 'bg-primary text-primary-foreground shadow-md font-medium'
                  : 'text-foreground hover:bg-muted font-medium'
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center justify-around pb-3 gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all flex-1 ${currentPage === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Click outside to close settings */}
      {showSettings && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowSettings(false)}
        />
      )}
    </nav>
  );
}
