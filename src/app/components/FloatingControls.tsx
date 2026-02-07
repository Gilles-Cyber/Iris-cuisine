import React, { useState, useEffect, useCallback } from 'react';
import { Sun, Moon, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export function FloatingControls() {
    const { language, setLanguage, theme, toggleTheme, t } = useApp();
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null);

    const handleScroll = useCallback(() => {
        // Hide when scrolling
        setIsVisible(false);

        // Clear previous timeout
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }

        // Show after scrolling stops (800ms idle)
        const timeout = setTimeout(() => {
            setIsVisible(true);
        }, 800);

        setScrollTimeout(timeout);
        setLastScrollY(window.scrollY);
    }, [scrollTimeout, lastScrollY]);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (scrollTimeout) clearTimeout(scrollTimeout);
        };
    }, [handleScroll, scrollTimeout]);

    return (
        <div className="fixed right-6 bottom-24 z-50 flex flex-col gap-4 pointer-events-none">
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className="flex flex-col gap-3 pointer-events-auto"
                    >
                        {/* Theme Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleTheme}
                            className="w-12 h-12 rounded-full bg-card/40 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-center group relative overflow-hidden"
                            title={theme === 'light' ? t('switchToDark') : t('switchToLight')}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            {theme === 'light' ? (
                                <Sun className="w-5 h-5 text-primary animate-pulse" />
                            ) : (
                                <Moon className="w-5 h-5 text-primary" />
                            )}
                        </motion.button>

                        {/* Language Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                            className="w-12 h-12 rounded-full bg-card/40 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-center group relative"
                            title={language === 'fr' ? t('switchToEnglish') : t('switchToFrench')}
                        >
                            <Globe className="w-5 h-5 text-primary" />
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-card shadow-lg">
                                {language.toUpperCase()}
                            </span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
