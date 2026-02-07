import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { MenuItem } from '../data/menuItems';
import { Plus, Search, Filter, Star, Flame, Leaf, Heart, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface MenuPageProps {
  onAddToCart: (item: MenuItem) => void;
  favorites: string[];
  onToggleFavorite: (itemId: string) => void;
}

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export function MenuPage({ onAddToCart, favorites, onToggleFavorite }: MenuPageProps) {
  const { menuItems, language, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [dietaryFilters, setDietaryFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['all', ...Array.from(new Set(menuItems.map((item) => item.category[language])))];

  const toggleDietaryFilter = (filter: string) => {
    setDietaryFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  // Filter and sort items
  const filteredItems = menuItems
    .filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category[language] === selectedCategory;
      const matchesSearch =
        item.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description[language].toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFavorites = !showFavoritesOnly || favorites.includes(item.id);
      
      // Dietary filters
      const matchesDietary =
        dietaryFilters.length === 0 ||
        (dietaryFilters.includes('vegetarian') && item.vegetarian) ||
        (dietaryFilters.includes('vegan') && item.vegan) ||
        (dietaryFilters.includes('spicy') && item.spicy);

      return matchesCategory && matchesSearch && matchesFavorites && matchesDietary;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-desc':
          return b.name[language].localeCompare(a.name[language]);
        case 'name-asc':
        default:
          return a.name[language].localeCompare(b.name[language]);
      }
    });

  const handleAddToCart = (item: MenuItem) => {
    onAddToCart(item);
    toast.success(`${item.name[language]} ${t('addedToCart')}`, {
      description: `${t('price')}: ${item.price.toLocaleString()} FCFA`,
      duration: 2000,
    });
  };

  const handleToggleFavorite = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(itemId);
    const isFavorite = favorites.includes(itemId);
    toast.success(
      isFavorite ? t('removeFromFavorites') : t('addToFavorites'),
      { duration: 1500 }
    );
  };

  const activeFiltersCount = dietaryFilters.length + (showFavoritesOnly ? 1 : 0);

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl mb-4 font-bold"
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
        {/* Search and Filter Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-card rounded-xl shadow-xl p-6 mb-8"
        >
          {/* Search Input */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="name-asc">{t('nameAsc')}</option>
              <option value="name-desc">{t('nameDesc')}</option>
              <option value="price-asc">{t('priceAsc')}</option>
              <option value="price-desc">{t('priceDesc')}</option>
            </select>

            {/* Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`relative flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                showFilters || activeFiltersCount > 0
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-input-background border-border hover:bg-muted'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">{t('filters')}</span>
              {activeFiltersCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {category === 'all' ? t('all') : category}
              </button>
            ))}
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-border space-y-4">
                  {/* Favorites Filter */}
                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showFavoritesOnly}
                        onChange={(e) => setShowFavoritesOnly(e.target.checked)}
                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-red-500 text-red-500' : ''}`} />
                      <span className="text-sm font-medium">{t('favoritesOnly')}</span>
                      <span className="text-xs text-muted-foreground">({favorites.length})</span>
                    </label>
                  </div>

                  {/* Dietary Filters */}
                  <div>
                    <p className="text-sm font-medium mb-2">{t('dietary')}</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => toggleDietaryFilter('vegetarian')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                          dietaryFilters.includes('vegetarian')
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        <Leaf className="w-3.5 h-3.5" />
                        {t('vegetarian')}
                      </button>
                      <button
                        onClick={() => toggleDietaryFilter('vegan')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                          dietaryFilters.includes('vegan')
                            ? 'bg-green-500 text-white'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        <Leaf className="w-3.5 h-3.5" />
                        {t('vegan')}
                      </button>
                      <button
                        onClick={() => toggleDietaryFilter('spicy')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                          dietaryFilters.includes('spicy')
                            ? 'bg-destructive text-destructive-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        {t('spicy')}
                      </button>
                    </div>
                  </div>

                  {/* Clear Filters */}
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={() => {
                        setShowFavoritesOnly(false);
                        setDietaryFilters([]);
                      }}
                      className="flex items-center gap-2 text-sm text-destructive hover:underline"
                    >
                      <X className="w-4 h-4" />
                      Clear all filters
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
        </motion.div>

        {/* Results Count */}
        {searchQuery || activeFiltersCount > 0 ? (
          <div className="mb-4 text-sm text-muted-foreground">
            {filteredItems.length} {filteredItems.length === 1 ? t('item') : t('items')}
          </div>
        ) : null}

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const isFavorite = favorites.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
                >
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name[language]}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Favorite Button */}
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handleToggleFavorite(item.id, e)}
                      className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors z-10"
                    >
                      <Heart
                        className={`w-5 h-5 transition-all ${
                          isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                        }`}
                      />
                    </motion.button>

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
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
                      <span className="text-xs text-secondary uppercase tracking-wide font-semibold">
                        {item.category[language]}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.name[language]}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {item.description[language]}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        {item.price.toLocaleString()} FCFA
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddToCart(item)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors shadow-md hover:shadow-lg"
                      >
                        <Plus className="w-5 h-5" />
                        {t('add')}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="mb-4">
              <Search className="w-16 h-16 mx-auto text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground text-lg mb-2">{t('noResults')}</p>
            <p className="text-muted-foreground text-sm">{t('tryDifferentSearch')}</p>
            {(searchQuery || activeFiltersCount > 0) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setShowFavoritesOnly(false);
                  setDietaryFilters([]);
                }}
                className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
