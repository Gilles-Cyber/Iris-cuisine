# IRISFOOD - Application de Gestion de Restaurant

## 🎨 Couleurs
- **Vert Émeraude**: #059669 (Primaire) / #10b981 (Accent)
- **Champagne**: #F7E7CE (Secondaire)
- Mode Dark/Light complet

## 💰 Devise
- **FCFA** (Franc CFA) - Cameroun
- Taux de conversion: 1 EUR ≈ 655.957 FCFA
- Téléphone: Format +237 (Cameroun)

## 🔐 Accès Administration
**Méthode secrète**: Cliquez 7 fois sur le logo IRISFOOD dans la barre de navigation
- Un compteur apparaît après le premier clic
- Au 7ème clic, vous accédez au panneau d'administration
- Le compteur se réinitialise après 2 secondes d'inactivité

## 🌍 Langues
- Français (par défaut)
- English
- Basculement via le menu Paramètres (icône Settings)

## 🎨 Thèmes
- Mode Clair (Light)
- Mode Sombre (Dark)
- Basculement via le menu Paramètres

## 🍽️ Fonctionnalités

### 1. Splash Screen Animé
- Animation du logo avec effets
- Barre de progression
- Éléments décoratifs animés
- Durée: ~3 secondes

### 2. Page d'Accueil
- Section hero avec images
- Statistiques du restaurant
- Fonctionnalités principales
- Galerie photo
- Call-to-action
- Informations de contact

### 3. Menu (18+ plats)
- Recherche de plats
- Filtres par catégorie
- Badges: Populaire, Épicé, Végétarien
- Images de qualité
- Ajout au panier avec toast
- Prix en FCFA

### 4. Système de Réservation Avancé
- **10 tables** avec images réelles
- **Vue 3D/Images** de chaque table
- Zones: Terrasse, Salle principale, VIP, Jardin, Salle privée
- Caractéristiques pour chaque table:
  - Capacité
  - Emplacement (près fenêtre, terrasse, etc.)
  - Ambiance
  - Description complète
- **Validation des conflits**
  - Impossible de réserver une table déjà prise
  - Vérification en temps réel
  - Visualisation disponibilité
- Calendrier avec limites
- Créneaux horaires multiples
- Formulaire complet avec validation

### 5. Panier et Commandes
- Gestion des quantités
- Calcul automatique (sous-total, TVA 10%, livraison)
- Prix en FCFA
- Livraison / À emporter
- Frais de livraison: 3 220 FCFA (4.90 EUR)
- Formulaire client
- Confirmation animée

### 6. Panneau Admin (Dashboard)
- **Tableau de bord**
  - Chiffre d'affaires
  - Commandes du jour
  - Réservations
  - Clients actifs
  - Plats populaires
  - Activité récente
- **Gestion des réservations**
  - Liste détaillée
  - Informations client
  - Tri chronologique
- **Gestion des commandes**
  - Statistiques
  - Revenus

## 🎯 Fonctionnalités Bonus

### Expérience Utilisateur
- Animations Motion/React fluides
- Notifications toast élégantes
- Navigation sticky responsive
- Transitions de page
- Hover effects
- Loading states

### Persistance
- localStorage pour le panier
- localStorage pour les réservations
- localStorage pour langue/thème
- Sauvegarde automatique

### Accessibilité
- Navigation au clavier
- Labels ARIA
- Contraste respecté
- Responsive mobile-first

## 📱 Responsive Design
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
- Navigation adaptative
- Grilles flexibles

## 🔒 Sécurité & Validation
- Validation formulaires côté client
- Protection contre doublons réservation
- Vérification disponibilité tables
- Validation email/téléphone
- Contraintes dates (max 3 mois)

## 🎨 Design System
- Tailwind CSS v4
- Variables CSS custom
- Composants réutilisables
- Cohérence visuelle
- Tokens de couleur

## 📊 État de l'Application
- React Hooks (useState, useEffect, useContext)
- Context API pour langue/thème
- Props drilling minimisé
- Performance optimisée

## 🚀 Technologies
- React 18.3.1
- TypeScript
- Tailwind CSS v4
- Motion/React (animations)
- Sonner (toasts)
- Lucide React (icônes)
- Date-fns
- Unsplash API (images)

## 📈 Améliorations Futures Possibles
- [ ] Backend réel (Supabase)
- [ ] Paiement en ligne (Mobile Money)
- [ ] Programme de fidélité
- [ ] Avis clients
- [ ] QR Code menu
- [ ] Split bill
- [ ] Live chat support
- [ ] Push notifications
- [ ] Analytics avancées
- [ ] Multi-restaurants
