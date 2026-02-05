import React, { useState } from 'react';
import { Calendar, Users, Clock, User, Mail, Phone, Check, AlertCircle, Box, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { Restaurant3DView } from './Restaurant3DView';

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

interface ReservationPageProps {
  existingReservations: Reservation[];
  onMakeReservation: (reservation: Omit<Reservation, 'id'>) => void;
}

export function ReservationPage({ existingReservations, onMakeReservation }: ReservationPageProps) {
  const { tables, t } = useApp();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    table: '',
    guests: 2,
    name: '',
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [viewMode, setViewMode] = useState<'list' | '3d'>('3d');

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  const isTableAvailable = (tableId: string, date: string, time: string): boolean => {
    if (!date || !time) return false;
    return !existingReservations.some(
      (res) => res.table === tableId && res.date === date && res.time === time
    );
  };

  const getAvailableTables = () => {
    if (!formData.date || !formData.time) return tables;

    return tables.filter((table) =>
      table.capacity >= formData.guests &&
      isTableAvailable(table.id, formData.date, formData.time)
    );
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.date) {
      newErrors.date = 'Veuillez sélectionner une date';
    }

    if (!formData.time) {
      newErrors.time = 'Veuillez sélectionner une heure';
    }

    if (!formData.table) {
      newErrors.table = 'Veuillez sélectionner une table';
    } else if (!isTableAvailable(formData.table, formData.date, formData.time)) {
      newErrors.table = 'Cette table est déjà réservée pour ce créneau';
    }

    if (!formData.name || formData.name.length < 2) {
      newErrors.name = 'Veuillez entrer votre nom complet';
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Veuillez entrer une adresse email valide';
    }

    if (!formData.phone || !/^[\d\s+()-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Veuillez entrer un numéro de téléphone valide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    const selectedTable = tables.find(t => t.id === formData.table);

    onMakeReservation({
      date: formData.date,
      time: formData.time,
      table: formData.table,
      guests: formData.guests,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    });

    toast.success('Réservation confirmée !', {
      description: `${selectedTable?.name} - ${formData.date} à ${formData.time}`,
      duration: 4000,
    });

    // Reset form
    setFormData({
      date: '',
      time: '',
      table: '',
      guests: 2,
      name: '',
      email: '',
      phone: '',
    });
    setErrors({});
  };

  const availableTables = getAvailableTables();
  const tablesByZone = availableTables.reduce((acc, table) => {
    if (!acc[table.zone]) acc[table.zone] = [];
    acc[table.zone].push(table);
    return acc;
  }, {} as Record<string, typeof tables>);

  const reservedTableIds = tables
    .filter(t => !isTableAvailable(t.id, formData.date, formData.time))
    .map(t => t.id);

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
            {t('tableReservation')}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90"
          >
            {t('guaranteeYourPlace')}
          </motion.p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8">
        <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Date */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-primary" />
                {t('reservationDate')} *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => {
                  setFormData({ ...formData, date: e.target.value, table: '' });
                  setErrors({ ...errors, date: '' });
                }}
                min={getMinDate()}
                max={getMaxDate()}
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.date ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {errors.date && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.date}
                </p>
              )}
            </div>

            {/* Time */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-primary" />
                {t('time')} *
              </label>
              <select
                value={formData.time}
                onChange={(e) => {
                  setFormData({ ...formData, time: e.target.value, table: '' });
                  setErrors({ ...errors, time: '' });
                }}
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.time ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
              >
                <option value="">Sélectionnez une heure</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.time}
                </p>
              )}
            </div>

            {/* Guests */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-primary" />
                {t('numberOfGuests')} *
              </label>
              <select
                value={formData.guests}
                onChange={(e) => {
                  setFormData({ ...formData, guests: parseInt(e.target.value), table: '' });
                }}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'personne' : 'personnes'}
                  </option>
                ))}
              </select>
            </div>

            {/* Table Selection Dropdown (Fallback/Quick Select) */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-primary" />
                {t('table')} *
              </label>
              <select
                value={formData.table}
                onChange={(e) => {
                  setFormData({ ...formData, table: e.target.value });
                  setErrors({ ...errors, table: '' });
                }}
                disabled={!formData.date || !formData.time}
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.table ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50`}
              >
                <option value="">
                  {!formData.date || !formData.time
                    ? t('selectDateFirst')
                    : t('chooseTable')
                  }
                </option>
                {Object.entries(tablesByZone).map(([zone, zoneTables]) => (
                  <optgroup key={zone} label={zone}>
                    {zoneTables.map((table) => (
                      <option key={table.id} value={table.id}>
                        {table.name} - {table.capacity} places
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.table && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.table}
                </p>
              )}
              {formData.date && formData.time && availableTables.length === 0 && (
                <p className="text-secondary text-sm mt-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {t('noTablesAvailable')}
                </p>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-primary" />
                {t('fullName')} *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  setErrors({ ...errors, name: '' });
                }}
                placeholder="Jean Dupont"
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.name ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {errors.name && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Mail className="w-5 h-5 text-primary" />
                {t('email')} *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  setErrors({ ...errors, email: '' });
                }}
                placeholder="jean.dupont@example.com"
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.email ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {errors.email && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <Phone className="w-5 h-5 text-primary" />
                {t('phone')} *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  setErrors({ ...errors, phone: '' });
                }}
                placeholder="+237 6 XX XX XX XX"
                className={`w-full px-4 py-3 bg-input-background rounded-lg border ${errors.phone ? 'border-destructive' : 'border-border'
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {errors.phone && (
                <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!formData.date || !formData.time || !formData.table}
            >
              <Check className="w-5 h-5" />
              {t('confirmReservation')}
            </button>
          </div>

          {/* Info */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              {t('confirmationEmail')} +237 6 XX XX XX XX
            </p>
          </div>
        </form>

        {/* Table Layout Visualization */}
        {formData.date && formData.time && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-card rounded-xl shadow-xl p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl">{t('tableAvailability')}</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary text-white' : 'hover:bg-muted'}`}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('3d')}
                  className={`p-2 rounded-lg ${viewMode === '3d' ? 'bg-primary text-white' : 'hover:bg-muted'}`}
                >
                  <Box className="w-5 h-5" />
                </button>
              </div>
            </div>

            {viewMode === '3d' ? (
              <Restaurant3DView
                tables={tables}
                reservedTableIds={reservedTableIds}
                selectedTableId={formData.table}
                onSelectTable={(id) => {
                  setFormData({ ...formData, table: id });
                  setErrors({ ...errors, table: '' });
                }}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {tables.map((table) => {
                  const isAvailable = isTableAvailable(table.id, formData.date, formData.time);
                  const meetsCapacity = table.capacity >= formData.guests;
                  const isSelectable = isAvailable && meetsCapacity;
                  const isSelected = formData.table === table.id;

                  return (
                    <button
                      key={table.id}
                      type="button"
                      onClick={() => {
                        if (isSelectable) {
                          setFormData({ ...formData, table: table.id });
                          setErrors({ ...errors, table: '' });
                        }
                      }}
                      disabled={!isSelectable}
                      className={`relative flex flex-col rounded-xl border-2 transition-all overflow-hidden group text-left ${isSelected
                          ? 'border-primary ring-2 ring-primary ring-offset-2'
                          : isSelectable
                            ? 'border-border hover:border-primary hover:shadow-lg'
                            : 'border-border bg-muted/30 opacity-60 cursor-not-allowed'
                        }`}
                    >
                      {/* Image Header */}
                      <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                        <img
                          src={table.image}
                          alt={table.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-2 right-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium shadow-sm backdrop-blur-md ${isAvailable
                              ? 'bg-green-500/90 text-white'
                              : 'bg-red-500/90 text-white'
                            }`}>
                            {isAvailable ? t('available') : t('reserved')}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 bg-card flex-1 w-full">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                              {table.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">{table.zone}</p>
                          </div>
                          <div className="flex items-center gap-1 bg-secondary/10 text-secondary px-2 py-1 rounded-md">
                            <Users className="w-4 h-4" />
                            <span className="font-semibold">{table.capacity}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {table.features.slice(0, 2).map((feat, i) => (
                            <span key={i} className="text-[10px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Selected Overlay */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-primary/10 border-2 border-primary rounded-xl pointer-events-none flex items-center justify-center">
                          <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-xl animate-in zoom-in">
                            <Check className="w-6 h-6" />
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
