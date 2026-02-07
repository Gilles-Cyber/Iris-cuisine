import React, { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  ChefHat,
  Clock,
  Star,
  Award,
  MapPin,
  Phone,
  Home,
  Utensils,
  Calendar
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useApp, Page } from '../context/AppContext';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const features = [
    {
      icon: ChefHat,
      title: t('gourmetCuisine'),
      description: t('gourmetDesc'),
    },
    {
      icon: Clock,
      title: t('fastService'),
      description: t('fastServiceDesc'),
    },
    {
      icon: Award,
      title: t('awarded'),
      description: t('awardedDesc'),
    },
  ];

  const stats = [
    { number: '15+', label: t('yearsExperience') },
    { number: '50K+', label: t('satisfiedClients') },
    { number: '200+', label: t('dishesOnMenu') },
    { number: '4.9', label: t('averageRating') },
  ];

  return (
    <div ref={containerRef} className="min-h-screen pb-24 relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070"
            alt="Hero Background"
            className="w-full h-[120%] object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent z-10" />

        <motion.div
          style={{ opacity }}
          className="relative z-20 text-white text-center px-4 max-w-4xl"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl mb-6"
          >
            {t('welcomeTitle')} <span className="text-secondary">IRIS CUISINE</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-white/90"
          >
            {t('welcomeSubtitle')}
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => onNavigate('menu')}
              className="px-8 py-4 bg-secondary text-secondary-foreground rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              {t('discoverMenu')}
            </button>
            <button
              onClick={() => onNavigate('reservation')}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/50 rounded-lg hover:bg-white/20 transition-all"
            >
              {t('bookTable')}
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl mb-2 text-secondary">{stat.number}</div>
                <div className="text-sm md:text-base text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4">{t('whyChoose')}</h2>
            <p className="text-muted-foreground text-lg">
              {t('excellence')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-card p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-border"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-4">{t('culinaryUniverse')}</h2>
            <p className="text-muted-foreground text-lg">
              {t('discoverArt')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative h-80 rounded-xl overflow-hidden shadow-xl group"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1755811248279-1ab13b7d4384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXRpbmclMjBmaW5lJTIwZGluaW5nfGVufDF8fHx8MTc3MDIxNDU3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt={t('culinaryCreations')}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl">{t('culinaryCreations')}</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative h-80 rounded-xl overflow-hidden shadow-xl group"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1512149519538-136d1b8c574a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMHByb2Zlc3Npb25hbCUyMGtpdGNoZW58ZW58MXx8fHwxNzcwMTE4OTc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt={t('passionateChefs')}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl">{t('passionateChefs')}</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary via-accent to-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Star className="w-16 h-16 mx-auto mb-6 text-secondary" />
            <h2 className="text-4xl mb-6">{t('readyForExperience')}</h2>
            <p className="text-xl mb-8 text-white/90">
              {t('bookNowDescription')}
            </p>
            <button
              onClick={() => onNavigate('reservation')}
              className="px-10 py-4 bg-secondary text-secondary-foreground rounded-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              {t('reserveNow')}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <MapPin className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="mb-2">{t('addressLabel')}</h3>
              <p className="text-muted-foreground">{t('addressLine1')}<br />{t('addressLine2')}</p>
            </div>
            <div>
              <Phone className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="mb-2">{t('phoneLabel')}</h3>
              <p className="text-muted-foreground">{useApp().footerInfo.phone}</p>
            </div>
            <div>
              <Clock className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="mb-2">{t('hoursLabel')}</h3>
              <p className="text-muted-foreground">
                {t('monSun')}: {t('lunchHours')}, {t('dinnerHours')}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}