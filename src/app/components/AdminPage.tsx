import React, { useState } from 'react';
import { MenuItem } from '../data/menuItems';
import { ImagePicker } from './ImagePicker';
import { TableData } from '../data/tables';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  Users,
  ShoppingBag,
  Calendar,
  DollarSign,
  Clock,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Edit2,
  Utensils,
  MapPin,
  X,
  Save,
  LayoutList,
  Check,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { euroToFCFA } from '../utils/currency';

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

interface AdminPageProps {
  reservations: Reservation[];
  cartHistory: any[];
}

export function AdminPage({ reservations, cartHistory }: AdminPageProps) {
  const {
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    categories,
    addCategory,
    deleteCategory,
    tables,
    addTable,
    updateTable,
    deleteTable,
    t,
    footerInfo,
    updateFooterInfo,
    language
  } = useApp();

  const [selectedTab, setSelectedTab] = useState<'dashboard' | 'reservations' | 'orders' | 'menu' | 'categories' | 'tables' | 'settings'>('dashboard');
  const [footerForm, setFooterForm] = useState(footerInfo);

  // Sync footer form when info changes (initial load)
  React.useEffect(() => {
    setFooterForm(footerInfo);
  }, [footerInfo]);

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFooterInfo(footerForm);
  };
  const [expandedReservation, setExpandedReservation] = useState<string | null>(null);

  // Menu Management State
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);

  // Category Management State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategory, setNewCategory] = useState({ fr: '', en: '' });

  // Table Management State
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableData | null>(null);

  // Mock data for statistics
  const stats = {
    todayRevenue: 12450.50,
    todayOrders: 48,
    todayReservations: reservations.length,
    activeCustomers: 156,
    revenueChange: +12.5,
    ordersChange: -3.2,
    reservationsChange: +8.1,
    customersChange: +15.3,
  };

  const popularItems = menuItems.filter(item => item.popular).slice(0, 5);

  const recentActivity = [
    { type: 'order', message: language === 'fr' ? 'Nouvelle commande - Table 5' : 'New order - Table 5', time: '5 min', amount: 125.50 },
    { type: 'reservation', message: language === 'fr' ? 'Réservation confirmée - 4 personnes' : 'Reservation confirmed - 4 guests', time: '12 min', amount: null },
    { type: 'order', message: language === 'fr' ? 'Commande livrée - Jean Dupont' : 'Order delivered - John Doe', time: '23 min', amount: 78.90 },
    { type: 'reservation', message: language === 'fr' ? 'Réservation - Table VIP 6' : 'Reservation - VIP Table 6', time: '35 min', amount: null },
    { type: 'order', message: language === 'fr' ? 'Nouvelle commande - Marie Martin' : 'New order - Jane Smith', time: '1h 2min', amount: 234.20 },
  ];

  const upcomingReservations = reservations
    .sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateA.getTime() - dateB.getTime();
    })
    .slice(0, 10);

  const StatCard = ({
    icon: Icon,
    title,
    value,
    change,
    prefix = '',
    suffix = ''
  }: {
    icon: any;
    title: string;
    value: string | number;
    change: number;
    prefix?: string;
    suffix?: string;
  }) => {
    const isPositive = change >= 0;
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl shadow-lg p-6 border border-border"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-accent' : 'text-destructive'
            }`}>
            {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        </div>
        <div className="text-2xl mb-1">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </div>
        <div className="text-sm text-muted-foreground">{title}</div>
      </motion.div>
    );
  };

  const CategoryModal = () => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addCategory({
        id: Date.now().toString(),
        name: newCategory
      });
      setNewCategory({ fr: '', en: '' });
      setIsCategoryModalOpen(false);
    };

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-xl font-bold">{t('addCategory')}</h3>
            <button onClick={() => setIsCategoryModalOpen(false)}><X /></button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">{t('nameFr')}</label>
              <input required className="w-full p-2 border rounded" value={newCategory.fr} onChange={e => setNewCategory({ ...newCategory, fr: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('nameEn')}</label>
              <input required className="w-full p-2 border rounded" value={newCategory.en} onChange={e => setNewCategory({ ...newCategory, en: e.target.value })} />
            </div>
            <div className="pt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setIsCategoryModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">{t('cancel')}</button>
              <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">{t('add')}</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const MenuModal = () => {
    const [formData, setFormData] = useState<Partial<MenuItem>>(editingMenuItem || {
      name: { fr: '', en: '' },
      description: { fr: '', en: '' },
      price: 0,
      category: { fr: categories[0]?.name.fr || '', en: categories[0]?.name.en || '' },
      image: '',
      popular: false,
      spicy: false,
      vegetarian: false
    });

    const handleCategoryChange = (catId: string) => {
      const selectedCat = categories.find(c => c.id === catId);
      if (selectedCat) {
        setFormData({ ...formData, category: selectedCat.name });
      }
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingMenuItem) {
        updateMenuItem({ ...editingMenuItem, ...formData } as MenuItem);
      } else {
        addMenuItem({ ...formData, id: Date.now().toString() } as MenuItem);
      }
      setIsMenuModalOpen(false);
      setEditingMenuItem(null);
    };

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-xl font-bold">{editingMenuItem ? t('editDish') : t('addDish')}</h3>
            <button onClick={() => setIsMenuModalOpen(false)}><X /></button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('nameFr')}</label>
                <input required className="w-full p-2 border rounded" value={formData.name?.fr} onChange={e => setFormData({ ...formData, name: { ...formData.name!, fr: e.target.value } })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('nameEn')}</label>
                <input required className="w-full p-2 border rounded" value={formData.name?.en} onChange={e => setFormData({ ...formData, name: { ...formData.name!, en: e.target.value } })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('description')} (FR)</label>
                <textarea required className="w-full p-2 border rounded" value={formData.description?.fr} onChange={e => setFormData({ ...formData, description: { ...formData.description!, fr: e.target.value } })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('description')} (EN)</label>
                <textarea required className="w-full p-2 border rounded" value={formData.description?.en} onChange={e => setFormData({ ...formData, description: { ...formData.description!, en: e.target.value } })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('price')} (FCFA)</label>
                <input type="number" required className="w-full p-2 border rounded" value={formData.price} onChange={e => setFormData({ ...formData, price: parseInt(e.target.value) })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('category')}</label>
                <select
                  className="w-full p-2 border rounded"
                  value={categories.find(c => c.name.fr === formData.category?.fr && c.name.en === formData.category?.en)?.id}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name[language]}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-span-2">
              <ImagePicker
                label={t('image')}
                value={formData.image || ''}
                onChange={(base64) => setFormData({ ...formData, image: base64 })}
              />
            </div>

            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={formData.popular} onChange={e => setFormData({ ...formData, popular: e.target.checked })} />
                {t('popular')}
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={formData.spicy} onChange={e => setFormData({ ...formData, spicy: e.target.checked })} />
                {t('spicy')}
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={formData.vegetarian} onChange={e => setFormData({ ...formData, vegetarian: e.target.checked })} />
                {t('vegetarian')}
              </label>
            </div>

            <div className="pt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setIsMenuModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">{t('cancel')}</button>
              <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">{t('save')}</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const TableModal = () => {
    const [formData, setFormData] = useState<Partial<TableData>>(editingTable || {
      id: `T${tables.length + 1}`,
      name: `Table ${tables.length + 1}`,
      capacity: 2,
      zone: '',
      image: '',
      features: [],
      description: { fr: '', en: '' }
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingTable) {
        updateTable({ ...editingTable, ...formData } as TableData);
      } else {
        addTable(formData as TableData);
      }
      setIsTableModalOpen(false);
      setEditingTable(null);
    };

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-xl font-bold">{editingTable ? t('editTable') : t('addTable')}</h3>
            <button onClick={() => setIsTableModalOpen(false)}><X /></button>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">ID</label>
              <input required className="w-full p-2 border rounded" value={formData.id} onChange={e => setFormData({ ...formData, id: e.target.value })} disabled={!!editingTable} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('fullName')}</label>
                <input required className="w-full p-2 border rounded" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('numberOfGuests')}</label>
                <input type="number" required className="w-full p-2 border rounded" value={formData.capacity} onChange={e => setFormData({ ...formData, capacity: parseInt(e.target.value) })} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Zone</label>
              <input required className="w-full p-2 border rounded" value={formData.zone} onChange={e => setFormData({ ...formData, zone: e.target.value })} />
            </div>
            <div>
              <ImagePicker
                label={t('image')}
                value={formData.image || ''}
                onChange={(base64) => setFormData({ ...formData, image: base64 })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('description')} (FR)</label>
              <textarea required className="w-full p-2 border rounded" value={formData.description?.fr} onChange={e => setFormData({ ...formData, description: { ...formData.description!, fr: e.target.value } })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('description')} (EN)</label>
              <textarea required className="w-full p-2 border rounded" value={formData.description?.en} onChange={e => setFormData({ ...formData, description: { ...formData.description!, en: e.target.value } })} />
            </div>

            <div className="pt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setIsTableModalOpen(false)} className="px-4 py-2 border rounded hover:bg-gray-50">{t('cancel')}</button>
              <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90">{t('save')}</button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-12">
      {isMenuModalOpen && <MenuModal />}
      {isTableModalOpen && <TableModal />}
      {isCategoryModalOpen && <CategoryModal />}

      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl mb-4">{t('adminPanel')}</h1>
              <p className="text-xl text-white/90">
                {t('manageRestaurant')}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/70">{t('connectedAs')}</div>
              <div className="text-lg">{t('administrator')}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8">
        {/* Tabs */}
        <div className="bg-card rounded-xl shadow-xl mb-8 p-2 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedTab('dashboard')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'dashboard'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('dashboard')}
          </button>
          <button
            onClick={() => setSelectedTab('reservations')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'reservations'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('reservations')} ({reservations.length})
          </button>
          <button
            onClick={() => setSelectedTab('orders')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'orders'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('orders')}
          </button>
          <button
            onClick={() => setSelectedTab('menu')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'menu'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('menuManagement')}
          </button>
          <button
            onClick={() => setSelectedTab('categories')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'categories'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('categoryManagement')}
          </button>
          <button
            onClick={() => setSelectedTab('tables')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'tables'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('tableManagement')}
          </button>
          <button
            onClick={() => setSelectedTab('settings')}
            className={`flex-1 min-w-[150px] px-6 py-3 rounded-lg transition-all ${selectedTab === 'settings'
              ? 'bg-primary text-primary-foreground shadow-md'
              : 'hover:bg-muted'
              }`}
          >
            {t('settings')}
          </button>
        </div>

        {/* Dashboard Tab */}
        {selectedTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={DollarSign}
                title={t('todayRevenue')}
                value={stats.todayRevenue}
                change={stats.revenueChange}
                suffix=" FCFA"
              />
              <StatCard
                icon={ShoppingBag}
                title={t('todayOrders')}
                value={stats.todayOrders}
                change={stats.ordersChange}
              />
              <StatCard
                icon={Calendar}
                title={t('todayReservations')}
                value={stats.todayReservations}
                change={stats.reservationsChange}
              />
              <StatCard
                icon={Users}
                title={t('activeCustomers')}
                value={stats.activeCustomers}
                change={stats.customersChange}
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Popular Items */}
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="flex items-center gap-2 mb-6">
                  <Star className="w-6 h-6 text-secondary" />
                  <h2 className="text-2xl">{t('popularDishes')}</h2>
                </div>
                <div className="space-y-4">
                  {popularItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{item.name[language]}</div>
                          <div className="text-sm text-muted-foreground">
                            {item.category[language]}
                          </div>
                        </div>
                      </div>
                      <div className="text-primary">{item.price.toLocaleString()} FCFA</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl">{t('recentActivity')}</h2>
                </div>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-3 hover:bg-muted/20 rounded-lg transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${activity.type === 'order' ? 'bg-accent' : 'bg-secondary'
                        }`} />
                      <div className="flex-1">
                        <div className="text-sm">{activity.message}</div>
                        <div className="text-xs text-muted-foreground">{language === 'fr' ? 'Il y a' : 'Ago'} {activity.time}</div>
                      </div>
                      {activity.amount && (
                        <div className="text-sm text-primary">{activity.amount.toLocaleString()} FCFA</div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'categories' && (
          <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl">{t('categoryManagement')}</h2>
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-md"
              >
                <Plus className="w-5 h-5" />
                {t('addCategory')}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4">{t('nameFr')}</th>
                    <th className="text-left py-4 px-4">{t('nameEn')}</th>
                    <th className="text-right py-4 px-4">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-4 font-medium">{cat.name.fr}</td>
                      <td className="py-4 px-4">{cat.name.en}</td>
                      <td className="py-4 px-4 flex justify-end gap-2">
                        <button
                          onClick={() => {
                            if (window.confirm(t('confirmDelete'))) {
                              deleteCategory(cat.id);
                            }
                          }}
                          className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reservations Tab */}
        {selectedTab === 'reservations' && (
          <div className="bg-card rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl">{t('upcomingReservations')}</h2>
              <p className="text-muted-foreground mt-1">
                {upcomingReservations.length} {upcomingReservations.length === 1 ? t('reservation') : t('reservations')}
              </p>
            </div>
            <div className="divide-y divide-border">
              {upcomingReservations.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>{t('noReservations')}</p>
                </div>
              ) : (
                upcomingReservations.map((reservation, index) => (
                  <motion.div
                    key={reservation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-6"
                  >
                    <div
                      className="flex items-start justify-between cursor-pointer"
                      onClick={() => setExpandedReservation(
                        expandedReservation === reservation.id ? null : reservation.id
                      )}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg">{reservation.name}</h3>
                          <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                            {reservation.table}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(reservation.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {reservation.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {reservation.guests} {reservation.guests === 1 ? t('person') : t('persons')}
                          </span>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                        {expandedReservation === reservation.id ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {expandedReservation === reservation.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-border grid sm:grid-cols-2 gap-4"
                      >
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">{t('email')}</div>
                          <div className="text-sm">{reservation.email}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">{t('phone')}</div>
                          <div className="text-sm">{reservation.phone}</div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {selectedTab === 'orders' && (
          <div className="bg-card rounded-xl shadow-lg p-8 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h2 className="text-2xl mb-2">{t('orderManagement')}</h2>
            <p className="text-muted-foreground">
              {t('orderHistory')}
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              <div className="p-6 bg-muted/30 rounded-lg">
                <div className="text-3xl mb-2 text-accent">24</div>
                <div className="text-sm text-muted-foreground">{t('ordersInProgress')}</div>
              </div>
              <div className="p-6 bg-muted/30 rounded-lg">
                <div className="text-3xl mb-2 text-primary">142</div>
                <div className="text-sm text-muted-foreground">{t('todaysOrders')}</div>
              </div>
              <div className="p-6 bg-muted/30 rounded-lg">
                <div className="text-3xl mb-2 text-secondary">345 600 FCFA</div>
                <div className="text-sm text-muted-foreground">{t('dailyRevenue')}</div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Management Tab */}
        {selectedTab === 'menu' && (
          <div className="bg-card rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold mb-1">{t('menuManagement')}</h2>
                <p className="text-muted-foreground">{menuItems.length} {t('displayedDishes')}</p>
              </div>
              <button
                onClick={() => { setEditingMenuItem(null); setIsMenuModalOpen(true); }}
                className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" /> {t('addDish')}
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {menuItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col"
                  >
                    <div className="h-40 overflow-hidden relative group">
                      <img src={item.image} alt={item.name[language]} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <button onClick={() => { setEditingMenuItem(item); setIsMenuModalOpen(true); }} className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                          <Edit2 className="w-4 h-4 text-blue-600" />
                        </button>
                        <button onClick={() => deleteMenuItem(item.id)} className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{item.name[language]}</h3>
                          <p className="text-sm text-muted-foreground">{item.category[language]}</p>
                        </div>
                        <span className="font-bold text-primary">{item.price} XAF</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description[language]}</p>
                      <div className="mt-auto flex gap-2">
                        {item.popular && <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">{t('popular')}</span>}
                        {item.spicy && <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">{t('spicy')}</span>}
                        {item.vegetarian && <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">{t('vegetarian')}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Table Management Tab */}
        {selectedTab === 'tables' && (
          <div className="bg-card rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold mb-1">{t('tableManagement')}</h2>
                <p className="text-muted-foreground">{tables.length} {t('configuredTables')}</p>
              </div>
              <button
                onClick={() => { setEditingTable(null); setIsTableModalOpen(true); }}
                className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" /> {t('addTable')}
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <AnimatePresence>
                {tables.map((table) => (
                  <motion.div
                    key={table.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="h-32 overflow-hidden relative">
                      <img src={table.image} alt={table.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <button onClick={() => { setEditingTable(table); setIsTableModalOpen(true); }} className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                          <Edit2 className="w-4 h-4 text-blue-600" />
                        </button>
                        <button onClick={() => deleteTable(table.id)} className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                        ID: {table.id}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold">{table.name}</h3>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full flex items-center gap-1">
                          <Users className="w-3 h-3" /> {table.capacity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{table.zone}</p>
                      <div className="flex flex-wrap gap-1">
                        {table.features.map((feature, i) => (
                          <span key={i} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{feature}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

      </div>

      {/* Settings Tab */}
      {selectedTab === 'settings' && (
        <div className="bg-card rounded-xl shadow-lg p-6 max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-semibold">{t('footerSettings')}</h2>
          </div>

          <form onSubmit={handleFooterSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">{t('addressLabel')}</label>
              <input
                type="text"
                required
                className="w-full p-3 border rounded-lg bg-background"
                value={footerForm.address}
                onChange={(e) => setFooterForm({ ...footerForm, address: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('phoneLabel')}</label>
              <input
                type="text"
                required
                className="w-full p-3 border rounded-lg bg-background"
                value={footerForm.phone}
                onChange={(e) => setFooterForm({ ...footerForm, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('email')}</label>
              <input
                type="email"
                required
                className="w-full p-3 border rounded-lg bg-background"
                value={footerForm.email}
                onChange={(e) => setFooterForm({ ...footerForm, email: e.target.value })}
              />
            </div>

            <div className="pt-4 border-t border-border">
              <label className="block text-sm font-medium mb-1">Copyright</label>
              <input
                type="text"
                required
                className="w-full p-3 border rounded-lg bg-background"
                value={footerForm.copyright}
                onChange={(e) => setFooterForm({ ...footerForm, copyright: e.target.value })}
              />
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors shadow-md"
              >
                <Save className="w-5 h-5" />
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
