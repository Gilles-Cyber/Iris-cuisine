import React, { useState } from 'react';
import { MenuItem } from '../data/menuItems';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Minus, Plus, Trash2, ShoppingBag, CreditCard, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { euroToFCFA } from '../utils/currency';

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartPage({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }: CartPageProps) {
  const { language, t } = useApp();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
    deliveryType: 'delivery' as 'delivery' | 'pickup',
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = customerInfo.deliveryType === 'delivery' ? euroToFCFA(4.90) : 0;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error('Votre panier est vide');
      return;
    }

    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (customerInfo.deliveryType === 'delivery' && !customerInfo.address) {
      toast.error('Veuillez entrer votre adresse de livraison');
      return;
    }

    setOrderPlaced(true);
    toast.success('Commande passée avec succès !', {
      description: `Montant total: ${total.toLocaleString()} FCFA`,
      duration: 5000,
    });

    // Simulate order processing
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      setIsOrdering(false);
      setCustomerInfo({
        name: '',
        email: '',
        phone: '',
        address: '',
        notes: '',
        deliveryType: 'delivery',
      });
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card rounded-xl shadow-2xl p-12 text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-12 h-12 text-accent-foreground" />
          </motion.div>
          <h2 className="text-3xl mb-4">Commande Confirmée !</h2>
          <p className="text-muted-foreground mb-2">
            Merci {customerInfo.name} pour votre commande
          </p>
          <p className="text-muted-foreground mb-6">
            Vous recevrez une confirmation par email à {customerInfo.email}
          </p>
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              {customerInfo.deliveryType === 'delivery'
                ? t('deliveryTime')
                : t('pickupTime')
              }
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6 opacity-50" />
          <h2 className="text-3xl mb-4">{t('emptyCart')}</h2>
          <p className="text-muted-foreground mb-8">
            {t('discoverOurMenu')}
          </p>
        </div>
      </div>
    );
  }

  if (isOrdering) {
    return (
      <div className="min-h-screen pb-12">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl mb-4">{t('finalizeOrder')}</h1>
            <p className="text-xl text-white/90">
              {t('oneStepAway')}
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 -mt-8">
          <form onSubmit={handlePlaceOrder} className="bg-card rounded-xl shadow-xl p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Delivery Type */}
              <div className="md:col-span-2">
                <label className="mb-3 block">Type de commande *</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setCustomerInfo({ ...customerInfo, deliveryType: 'delivery' })}
                    className={`p-4 rounded-lg border-2 transition-all ${customerInfo.deliveryType === 'delivery'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary'
                      }`}
                  >
                    <div className="text-center">
                      <div className="text-lg mb-1">🚗 {t('delivery')}</div>
                      <div className="text-sm text-muted-foreground">
                        Frais: {deliveryFee.toLocaleString()} FCFA
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomerInfo({ ...customerInfo, deliveryType: 'pickup' })}
                    className={`p-4 rounded-lg border-2 transition-all ${customerInfo.deliveryType === 'pickup'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary'
                      }`}
                  >
                    <div className="text-center">
                      <div className="text-lg mb-1">🏪 {t('pickup')}</div>
                      <div className="text-sm text-muted-foreground">
                        {t('free')}
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="mb-2 block">Nom complet *</label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  required
                  placeholder="Jean Dupont"
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block">Email *</label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  required
                  placeholder="jean.dupont@example.com"
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block">Téléphone *</label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  required
                  placeholder="+33 6 12 34 56 78"
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Address */}
              {customerInfo.deliveryType === 'delivery' && (
                <div>
                  <label className="mb-2 block">Adresse de livraison *</label>
                  <input
                    type="text"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    required={customerInfo.deliveryType === 'delivery'}
                    placeholder="123 Rue de la Paix, 75001 Paris"
                    className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="mb-2 block">Instructions spéciales (optionnel)</label>
                <textarea
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  rows={3}
                  placeholder="Allergies, préférences, instructions de livraison..."
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-muted/30 rounded-lg p-6 mb-6">
              <h3 className="text-xl mb-4">Récapitulatif</h3>
              <div className="space-y-2 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.name[language]} x{item.quantity}
                    </span>
                    <span>{(item.price * item.quantity).toLocaleString()} FCFA</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>{t('subtotal')}</span>
                  <span>{subtotal.toLocaleString()} FCFA</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span>{t('deliveryFee')}</span>
                    <span>{deliveryFee.toLocaleString()} FCFA</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{t('tax')}</span>
                  <span>{tax.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-xl border-t border-border pt-2 mt-2">
                  <span>{t('total')}</span>
                  <span className="text-primary">{total.toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setIsOrdering(false)}
                className="flex-1 px-6 py-3 border-2 border-border rounded-lg hover:bg-muted transition-colors"
              >
                {t('backToCart')}
              </button>
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors shadow-lg"
              >
                <CreditCard className="w-5 h-5" />
                {t('placeOrder')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl mb-4">{t('yourCart')}</h1>
          <p className="text-xl text-white/90">
            {cartItems.length} {cartItems.length === 1 ? t('item') : t('items')}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8">
        <div className="bg-card rounded-xl shadow-xl overflow-hidden">
          {/* Cart Items */}
          <div className="divide-y divide-border">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 flex gap-4 hover:bg-muted/20 transition-colors"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg mb-1">{item.name[language]}</h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                    {item.description[language]}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-primary">{item.price.toLocaleString()} FCFA</span>
                    <div className="flex items-center gap-2 bg-muted rounded-lg">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-2 hover:bg-muted-foreground/10 rounded-lg transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-muted-foreground/10 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => {
                      onRemoveItem(item.id);
                      toast.success('Article retiré du panier');
                    }}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <span className="text-lg">
                    {(item.price * item.quantity).toLocaleString()} FCFA
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-muted/30 p-6 border-t border-border">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-lg">
                <span>{t('subtotal')}</span>
                <span>{subtotal.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{t('tax')}</span>
                <span>{tax.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-2xl border-t border-border pt-3">
                <span>{t('estimatedTotal')}</span>
                <span className="text-primary">{total.toLocaleString()} FCFA</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  onClearCart();
                  toast.success('Panier vidé');
                }}
                className="px-6 py-3 border-2 border-border rounded-lg hover:bg-muted transition-colors"
              >
                {t('clearCart')}
              </button>
              <button
                onClick={() => setIsOrdering(true)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors shadow-lg"
              >
                <ShoppingBag className="w-5 h-5" />
                {t('order')} ({total.toLocaleString()} FCFA)
              </button>
            </div>

            <p className="text-sm text-muted-foreground mt-4 text-center">
              {t('deliveryFeeCalculated')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
