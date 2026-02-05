import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { MenuItem } from '../data/menuItems';
import { Plus, Search, Filter, Star, Flame, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface MenuPageProps {
  onAddToCart: (item: MenuItem) => void;
}

export function MenuPage({ onAddToCart }: MenuPageProps) {
  const { menuItems, language, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...Array.from(new Set(menuItems.map((item) => item.category[language])))];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category[language] === selectedCategory;
    const matchesSearch = item.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: MenuItem) => {
    onAddToCart(item);
    toast.success(`${item.name[language]} ${t('addedToCart')}`, {
      description: `${t('price')}: ${item.price.toLocaleString()} FCFA`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl mb-4"
          >
            {t('ourMenu')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90"
          >
            {t('exceptionalCreations')}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        {/* Search and Filter */}
        <div className="bg-card rounded-xl shadow-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('searchDish')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? t('allCategories') : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-secondary fill-secondary" />
              <span className="text-muted-foreground">{t('popular')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Flame className="w-4 h-4 text-destructive" />
              <span className="text-muted-foreground">{t('spicy')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Leaf className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">{t('vegetarian')}</span>
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group"
            >
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name[language]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  {item.popular && (
                    <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs flex items-center gap-1 shadow-lg">
                      <Star className="w-3 h-3 fill-current" />
                      {t('popular')}
                    </div>
                  )}
                  {item.spicy && (
                    <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs flex items-center gap-1 shadow-lg">
                      <Flame className="w-3 h-3" />
                    </div>
                  )}
                  {item.vegetarian && (
                    <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs flex items-center gap-1 shadow-lg">
                      <Leaf className="w-3 h-3" />
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5">
                <div className="mb-2">
                  <span className="text-xs text-secondary uppercase tracking-wide">
                    {item.category[language]}
                  </span>
                </div>
                <h3 className="text-xl mb-2">{item.name[language]}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {item.description[language]}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl text-primary">
                    {item.price.toLocaleString()} FCFA
                  </span>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors shadow-md hover:shadow-lg"
                  >
                    <Plus className="w-5 h-5" />
                    {t('add')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              {t('noDishesFound')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
