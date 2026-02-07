import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChefHat, Clock, Star, Award, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: ChefHat,
      title: 'Cuisine Gastronomique',
      description: 'Des plats préparés par nos chefs étoilés avec des ingrédients de première qualité',
    },
    {
      icon: Clock,
      title: 'Service Rapide',
      description: 'Réservation en ligne facile et service attentionné',
    },
    {
      icon: Award,
      title: 'Récompensé',
      description: 'Élu meilleur restaurant de la région 3 années consécutives',
    },
  ];

  const stats = [
    { number: '15+', label: 'Années d\'expérience' },
    { number: '50K+', label: 'Clients satisfaits' },
    { number: '200+', label: 'Plats au menu' },
    { number: '4.9', label: 'Note moyenne' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1768697358705-c1b60333da35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc3MDEzNDA2OXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Restaurant intérieur"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-20 text-white text-center px-4 max-w-4xl">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl mb-6"
          >
            Bienvenue chez <span className="text-secondary">IRIS CUISINE</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-white/90"
          >
            Une expérience culinaire inoubliable où tradition et innovation se rencontrent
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
              Découvrir le Menu
            </button>
            <button
              onClick={() => onNavigate('reservation')}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/50 rounded-lg hover:bg-white/20 transition-all"
            >
              Réserver une Table
            </button>
          </motion.div>
        </div>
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
            <h2 className="text-4xl mb-4">Pourquoi choisir IRIS CUISINE ?</h2>
            <p className="text-muted-foreground text-lg">
              L'excellence à chaque étape de votre expérience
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
            <h2 className="text-4xl mb-4">Notre Univers Culinaire</h2>
            <p className="text-muted-foreground text-lg">
              Découvrez l'art de la gastronomie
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
                alt="Plat gastronomique"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl">Créations Culinaires</h3>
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
                alt="Chef en cuisine"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl">Nos Chefs Passionnés</h3>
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
            <h2 className="text-4xl mb-6">Prêt pour une expérience inoubliable ?</h2>
            <p className="text-xl mb-8 text-white/90">
              Réservez votre table dès maintenant et laissez-vous transporter
            </p>
            <button
              onClick={() => onNavigate('reservation')}
              className="px-10 py-4 bg-secondary text-secondary-foreground rounded-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Réserver Maintenant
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
              <h3 className="mb-2">Adresse</h3>
              <p className="text-muted-foreground">123 Avenue Gourmet<br />75008 Paris, France</p>
            </div>
            <div>
              <Phone className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="mb-2">Téléphone</h3>
              <p className="text-muted-foreground">+33 1 23 45 67 89</p>
            </div>
            <div>
              <Clock className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="mb-2">Horaires</h3>
              <p className="text-muted-foreground">Lun-Dim: 12h-14h30, 19h-23h</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
