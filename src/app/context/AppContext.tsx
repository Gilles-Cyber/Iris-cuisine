import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, menuItems as initialMenuItems } from '../data/menuItems';
import { TableData, tablesData as initialTablesData } from '../data/tables';

export type Language = 'fr' | 'en';
export type Theme = 'light' | 'dark';
export type Page = 'home' | 'menu' | 'reservation' | 'cart' | 'admin';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
  // Menu Data
  menuItems: MenuItem[];
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  // Table Data
  tables: TableData[];
  addTable: (table: TableData) => void;
  updateTable: (table: TableData) => void;
  deleteTable: (id: string) => void;
  // Footer Data
  footerInfo: FooterInfo;
  updateFooterInfo: (info: FooterInfo) => void;
  // Category Data
  categories: Category[];
  addCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
}

export interface Category {
  id: string;
  name: {
    fr: string;
    en: string;
  };
}

export interface FooterInfo {
  address: string;
  phone: string;
  email: string;
  copyright: string;
}

const initialFooterInfo: FooterInfo = {
  address: '123 Avenue du Restaurant, Yaoundé, Cameroun',
  phone: '+237 6 XX XX XX XX',
  email: 'contact@irisfood.cm',
  copyright: '2026 IRIS CUISINE. Tous droits réservés. Fait avec passion pour l\'excellence culinaire.'
}

const initialCategories: Category[] = [
  { id: '1', name: { fr: 'Viandes', en: 'Meats' } },
  { id: '2', name: { fr: 'Pâtes', en: 'Pasta' } },
  { id: '3', name: { fr: 'Poissons', en: 'Fish' } },
  { id: '4', name: { fr: 'Entrées', en: 'Starters' } },
  { id: '5', name: { fr: 'Fruits de Mer', en: 'Seafood' } },
  { id: '6', name: { fr: 'Desserts', en: 'Desserts' } },
];

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    menu: 'Menu',
    reservation: 'Réservation',
    cart: 'Panier',
    admin: 'Administration',

    // Home Page
    welcomeTitle: 'Bienvenue chez',
    welcomeSubtitle: 'Une expérience culinaire inoubliable où tradition et innovation se rencontrent',
    discoverMenu: 'Découvrir le Menu',
    bookTable: 'Réserver une Table',
    yearsExperience: "Années d'expérience",
    satisfiedClients: 'Clients satisfaits',
    dishesOnMenu: 'Plats au menu',
    averageRating: 'Note moyenne',
    whyChoose: 'Pourquoi choisir IRIS CUISINE ?',
    excellence: "L'excellence à chaque étape de votre expérience",
    gourmetCuisine: 'Cuisine Gastronomique',
    gourmetDesc: 'Des plats préparés par nos chefs étoilés avec des ingrédients de première qualité',
    fastService: 'Service Rapide',
    fastServiceDesc: 'Réservation en ligne facile et service attentionné',
    awarded: 'Récompensé',
    awardedDesc: 'Élu meilleur restaurant de la région 3 années consécutives',
    culinaryUniverse: 'Notre Univers Culinaire',
    discoverArt: "Découvrez l'art de la gastronomie",
    culinaryCreations: 'Créations Culinaires',
    passionateChefs: 'Nos Chefs Passionnés',
    readyForExperience: 'Prêt pour une expérience inoubliable ?',
    bookNowDescription: 'Réservez votre table maintenant et profitez d\'une soirée inoubliable.',
    reserveNow: 'Réserver maintenant',
    addressLabel: 'Adresse',
    addressLine1: '123 Avenue Gourmet',
    addressLine2: 'Yaoundé, Cameroun',

    // Admin
    adminDashboard: 'Tableau de Bord Admin',
    phoneLabel: 'Téléphone',
    hoursLabel: 'Horaires',
    monSun: 'Lundi - Dimanche',
    lunchHours: '12h00 - 14h30',
    dinnerHours: '19h00 - 23h00',
    switchToDark: 'Passer au Mode Sombre',
    switchToLight: 'Passer au Mode Clair',
    switchToEnglish: 'Passer en Anglais',
    switchToFrench: 'Passer en Français',

    // Menu Page
    ourMenu: 'Notre Menu',
    exceptionalCreations: "Des créations culinaires d'exception",
    searchDish: 'Rechercher un plat...',
    allCategories: 'Toutes les catégories',
    popular: 'Populaire',
    spicy: 'Épicé',
    vegetarian: 'Végétarien',
    add: 'Ajouter',
    addedToCart: 'ajouté au panier !',
    price: 'Prix',
    noDishesFound: 'Aucun plat ne correspond à votre recherche',

    // Reservation Page
    tableReservation: 'Réservation de Table',
    guaranteeYourPlace: 'Garantissez votre place dans notre établissement',
    reservationDate: 'Date de réservation',
    time: 'Heure',
    numberOfGuests: 'Nombre de personnes',
    person: 'personne',
    persons: 'personnes',
    table: 'Table',
    selectDateFirst: "Sélectionnez d'abord la date et l'heure",
    chooseTable: 'Choisissez une table',
    fullName: 'Nom complet',
    email: 'Email',
    confirmReservation: 'Confirmer la réservation',
    confirmationEmail: 'Vous recevrez une confirmation par email. En cas de retard ou d\'annulation, veuillez nous contacter au',
    tableAvailability: 'Disponibilité des tables',
    available: 'Disponible',
    reserved: 'Réservée',
    noTablesAvailable: 'Aucune table disponible pour ce créneau et ce nombre de personnes',
    reservationConfirmed: 'Réservation confirmée !',

    // Cart Page
    yourCart: 'Votre Panier',
    items: 'articles',
    item: 'article',
    emptyCart: 'Votre panier est vide',
    discoverOurMenu: 'Découvrez notre menu et ajoutez vos plats préférés',
    finalizeOrder: 'Finaliser la Commande',
    oneStepAway: 'Plus qu\'une étape avant de vous régaler',
    orderType: 'Type de commande',
    delivery: 'Livraison',
    pickup: 'À emporter',
    deliveryFee: 'Frais',
    free: 'Gratuit',
    deliveryAddress: 'Adresse de livraison',
    specialInstructions: 'Instructions spéciales (optionnel)',
    allergiesInstructions: 'Allergies, préférences, instructions de livraison...',
    summary: 'Récapitulatif',
    subtotal: 'Sous-total',
    tax: 'TVA (10%)',
    total: 'Total',
    backToCart: 'Retour au panier',
    placeOrder: 'Passer la commande',
    orderConfirmed: 'Commande Confirmée !',
    thankYou: 'Merci',
    forYourOrder: 'pour votre commande',
    confirmationSent: 'Vous recevrez une confirmation par email à',
    deliveryTime: 'Votre commande sera livrée dans 30-45 minutes',
    pickupTime: 'Votre commande sera prête dans 20-30 minutes',
    clearCart: 'Vider le panier',
    order: 'Commander',
    estimatedTotal: 'Total estimé',
    deliveryFeeCalculated: 'Frais de livraison calculés à l\'étape suivante',
    fillRequiredFields: 'Veuillez remplir tous les champs obligatoires',
    enterDeliveryAddress: 'Veuillez entrer votre adresse de livraison',
    orderSuccess: 'Commande passée avec succès !',
    totalAmount: 'Montant total',
    thankYouOrder: 'Merci pour votre commande',
    emailConfirmationSent: 'Vous recevrez une confirmation par email à',
    selectDateError: 'Veuillez sélectionner une date',
    selectTimeError: 'Veuillez sélectionner une heure',
    selectTableError: 'Veuillez sélectionner une table',
    tableAlreadyReserved: 'Cette table est déjà réservée pour ce créneau',
    enterFullNameError: 'Veuillez entrer votre nom complet',
    enterEmailError: 'Veuillez entrer une adresse email valide',
    enterPhoneError: 'Veuillez entrer un numéro de téléphone valide',
    fixFormErrors: 'Veuillez corriger les erreurs dans le formulaire',
    at: 'à',
    seats: 'places',
    selectTime: 'Sélectionnez une heure',
    orderConfirmedTitle: 'Commande Confirmée !',

    // Admin Page
    adminPanel: "Panneau d'Administration",
    manageRestaurant: 'Gérez votre restaurant en temps réel',
    connectedAs: 'Connecté en tant que',
    administrator: 'Administrateur',
    dashboard: 'Tableau de Bord',
    reservations: 'Réservations',
    orders: 'Commandes',
    todayRevenue: "Chiffre d'affaires (aujourd'hui)",
    todayOrders: "Commandes (aujourd'hui)",
    todayReservations: "Réservations (aujourd'hui)",
    activeCustomers: 'Clients actifs',
    popularDishes: 'Plats Populaires',
    recentActivity: 'Activité Récente',
    upcomingReservations: 'Réservations à venir',
    noReservations: 'Aucune réservation pour le moment',
    orderManagement: 'Gestion des Commandes',
    orderHistory: "L'historique des commandes sera affiché ici",
    ordersInProgress: 'Commandes en cours',
    todaysOrders: "Commandes aujourd'hui",
    dailyRevenue: 'Revenu du jour',
    menuManagement: 'Gestion du Menu',
    tableManagement: 'Gestion des Tables',
    categoryManagement: 'Gestion des Catégories',
    addDish: 'Ajouter un plat',
    addTable: 'Ajouter une table',
    dishName: 'Nom du plat',
    description: 'Description',
    category: 'Catégorie',
    image: 'Image (URL)',
    editDish: 'Modifier le plat',
    deleteDish: 'Supprimer le plat',
    confirmDelete: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
    addCategory: 'Ajouter une catégorie',
    nameFr: 'Nom (FR)',
    nameEn: 'Name (EN)',
    actions: 'Actions',
    displayedDishes: 'plats affichés',
    configuredTables: 'tables configurées',
    editTable: 'Modifier la table',
    saveChanges: 'Enregistrer',
    footerSettings: 'Paramètres du Footer',
    adminAccess: 'Accès Administrateur',
    secretPassword: 'Veuillez entrer le mot de passe secret',
    correctPassword: 'Se connecter',
    wrongPassword: 'Mot de passe incorrect',

    // Footer
    gastronomicExcellence: "L'excellence gastronomique à portée de clic",
    navigation: 'Navigation',
    information: 'Informations',
    allRightsReserved: 'Tous droits réservés. Fait avec passion pour l\'excellence culinaire.',
    hours: 'Horaires',

    // Common
    loading: 'Chargement...',
    close: 'Fermer',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    save: 'Enregistrer',
    delete: 'Supprimer',
    edit: 'Modifier',
    search: 'Rechercher',
    filter: 'Filtrer',
    settings: 'Paramètres',
    language: 'Langue',
    theme: 'Thème',
    lightMode: 'Mode Clair',
    darkMode: 'Mode Sombre',
    appearance: 'Apparence',

    // Search & Filters
    searchPlaceholder: 'Rechercher un plat...',
    filters: 'Filtres',
    sortBy: 'Trier par',
    priceAsc: 'Prix croissant',
    priceDesc: 'Prix décroissant',
    nameAsc: 'Nom A-Z',
    nameDesc: 'Nom Z-A',
    noResults: 'Aucun résultat trouvé',
    tryDifferentSearch: 'Essayez une autre recherche ou modifiez vos filtres',
    all: 'Tout',
    dietary: 'Régime alimentaire',
    vegan: 'Végan',
    glutenFree: 'Sans gluten',
    priceRange: 'Gamme de prix',

    // Favorites
    favorites: 'Favoris',
    addToFavorites: 'Ajouter aux favoris',
    removeFromFavorites: 'Retirer des favoris',
    noFavorites: 'Aucun favori pour le moment',
    addFavoritesHint: 'Ajoutez vos plats préférés en cliquant sur le cœur',
    showFavorites: 'Afficher les favoris',
    favoritesOnly: 'Favoris uniquement',

    // PWA
    installApp: 'Installer l\'application',
    offlineMode: 'Mode hors ligne',
    updateAvailable: 'Mise à jour disponible',
    reload: 'Recharger',
    addToHomeScreen: 'Ajouter à l\'écran d\'accueil',
  },
  en: {
    // Navigation
    home: 'Home',
    menu: 'Menu',
    reservation: 'Reservation',
    cart: 'Cart',
    admin: 'Administration',

    // Home Page
    welcomeTitle: 'Welcome to',
    welcomeSubtitle: 'An unforgettable culinary experience where tradition meets innovation',
    discoverMenu: 'Discover the Menu',
    bookTable: 'Book a Table',
    yearsExperience: 'Years of experience',
    satisfiedClients: 'Satisfied customers',
    dishesOnMenu: 'Dishes on menu',
    averageRating: 'Average rating',
    whyChoose: 'Why choose IRIS CUISINE?',
    excellence: 'Excellence at every step of your experience',
    gourmetCuisine: 'Gourmet Cuisine',
    gourmetDesc: 'Dishes prepared by our Michelin-starred chefs with premium ingredients',
    fastService: 'Fast Service',
    fastServiceDesc: 'Easy online booking and attentive service',
    awarded: 'Award-Winning',
    awardedDesc: 'Voted best restaurant in the region 3 consecutive years',
    culinaryUniverse: 'Our Culinary Universe',
    discoverArt: 'Discover the art of gastronomy',
    culinaryCreations: 'Culinary Creations',
    passionateChefs: 'Our Passionate Chefs',
    readyForExperience: 'Ready for an unforgettable experience?',
    bookNowDescription: 'Book your table now and enjoy an unforgettable evening.',
    reserveNow: 'Reserve Now',
    addressLabel: 'Address',
    addressLine1: '123 Gourmet Avenue',
    addressLine2: 'Yaounde, Cameroon',

    // Admin
    adminDashboard: 'Admin Dashboard',
    phoneLabel: 'Phone',
    hoursLabel: 'Hours',
    monSun: 'Monday - Sunday',
    lunchHours: '12:00 PM - 2:30 PM',
    dinnerHours: '7:00 PM - 11:00 PM',
    switchToDark: 'Switch to Dark Mode',
    switchToLight: 'Switch to Light Mode',
    switchToEnglish: 'Switch to English',
    switchToFrench: 'Passer en Français',

    // Menu Page
    ourMenu: 'Our Menu',
    exceptionalCreations: 'Exceptional culinary creations',
    searchDish: 'Search for a dish...',
    allCategories: 'All categories',
    popular: 'Popular',
    spicy: 'Spicy',
    vegetarian: 'Vegetarian',
    add: 'Add',
    addedToCart: 'added to cart!',
    price: 'Price',
    noDishesFound: 'No dishes match your search',

    // Reservation Page
    tableReservation: 'Table Reservation',
    guaranteeYourPlace: 'Guarantee your place in our establishment',
    reservationDate: 'Reservation date',
    time: 'Time',
    numberOfGuests: 'Number of guests',
    person: 'person',
    persons: 'persons',
    table: 'Table',
    selectDateFirst: 'Select date and time first',
    chooseTable: 'Choose a table',
    fullName: 'Full name',
    email: 'Email',
    confirmReservation: 'Confirm reservation',
    confirmationEmail: 'You will receive a confirmation email. In case of delay or cancellation, please contact us at',
    tableAvailability: 'Table availability',
    available: 'Available',
    reserved: 'Reserved',
    noTablesAvailable: 'No tables available for this time slot and number of guests',
    reservationConfirmed: 'Reservation confirmed!',

    // Cart Page
    yourCart: 'Your Cart',
    items: 'items',
    item: 'item',
    emptyCart: 'Your cart is empty',
    discoverOurMenu: 'Discover our menu and add your favorite dishes',
    finalizeOrder: 'Finalize Order',
    oneStepAway: 'Just one step away from enjoying your meal',
    orderType: 'Order type',
    delivery: 'Delivery',
    pickup: 'Pickup',
    deliveryFee: 'Fee',
    free: 'Free',
    deliveryAddress: 'Delivery address',
    specialInstructions: 'Special instructions (optional)',
    allergiesInstructions: 'Allergies, preferences, delivery instructions...',
    summary: 'Summary',
    subtotal: 'Subtotal',
    tax: 'Tax (10%)',
    total: 'Total',
    backToCart: 'Back to cart',
    placeOrder: 'Place order',
    orderConfirmed: 'Order Confirmed!',
    thankYou: 'Thank you',
    forYourOrder: 'for your order',
    confirmationSent: 'You will receive a confirmation email at',
    deliveryTime: 'Your order will be delivered in 30-45 minutes',
    pickupTime: 'Your order will be ready in 20-30 minutes',
    clearCart: 'Clear cart',
    order: 'Order',
    estimatedTotal: 'Estimated total',
    deliveryFeeCalculated: 'Delivery fee calculated at next step',
    fillRequiredFields: 'Please fill in all required fields',
    enterDeliveryAddress: 'Please enter your delivery address',
    orderSuccess: 'Order placed successfully!',
    totalAmount: 'Total amount',
    thankYouOrder: 'Thank you for your order',
    emailConfirmationSent: 'You will receive a confirmation email at',
    selectDateError: 'Please select a date',
    selectTimeError: 'Please select a time',
    selectTableError: 'Please select a table',
    tableAlreadyReserved: 'This table is already reserved for this slot',
    enterFullNameError: 'Please enter your full name',
    enterEmailError: 'Please enter a valid email address',
    enterPhoneError: 'Please enter a valid phone number',
    fixFormErrors: 'Please fix the errors in the form',
    at: 'at',
    seats: 'seats',
    selectTime: 'Select a time',
    orderConfirmedTitle: 'Order Confirmed!',

    // Admin Page
    adminPanel: 'Administration Panel',
    manageRestaurant: 'Manage your restaurant in real-time',
    connectedAs: 'Connected as',
    administrator: 'Administrator',
    dashboard: 'Dashboard',
    reservations: 'Reservations',
    orders: 'Orders',
    todayRevenue: 'Revenue (today)',
    todayOrders: 'Orders (today)',
    todayReservations: 'Reservations (today)',
    activeCustomers: 'Active customers',
    popularDishes: 'Popular Dishes',
    recentActivity: 'Recent Activity',
    upcomingReservations: 'Upcoming Reservations',
    noReservations: 'No reservations at the moment',
    orderManagement: 'Order Management',
    orderHistory: 'Order history will be displayed here',
    ordersInProgress: 'Orders in progress',
    todaysOrders: "Today's orders",
    dailyRevenue: 'Daily revenue',
    menuManagement: 'Menu Management',
    tableManagement: 'Table Management',
    categoryManagement: 'Category Management',
    addDish: 'Add Dish',
    addTable: 'Add Table',
    dishName: 'Dish Name',
    description: 'Description',
    category: 'Category',
    image: 'Image (URL)',
    editDish: 'Edit Dish',
    deleteDish: 'Delete Dish',
    confirmDelete: 'Are you sure you want to delete this item?',
    addCategory: 'Add category',
    nameFr: 'Name (FR)',
    nameEn: 'Name (EN)',
    actions: 'Actions',
    displayedDishes: 'dishes displayed',
    configuredTables: 'tables configured',
    editTable: 'Edit table',
    saveChanges: 'Save',
    footerSettings: 'Footer Settings',
    adminAccess: 'Admin Access',
    secretPassword: 'Please enter the secret password',
    correctPassword: 'Login',
    wrongPassword: 'Incorrect password',

    // Footer
    gastronomicExcellence: 'Gastronomic excellence at your fingertips',
    navigation: 'Navigation',
    information: 'Information',
    allRightsReserved: 'All rights reserved. Made with passion for culinary excellence.',
    hours: 'Hours',

    // Common
    loading: 'Loading...',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    search: 'Search',
    filter: 'Filter',
    settings: 'Settings',
    language: 'Language',
    theme: 'Theme',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    appearance: 'Appearance',

    // Search & Filters
    searchPlaceholder: 'Search for a dish...',
    filters: 'Filters',
    sortBy: 'Sort by',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    nameAsc: 'Name A-Z',
    nameDesc: 'Name Z-A',
    noResults: 'No results found',
    tryDifferentSearch: 'Try a different search or modify your filters',
    all: 'All',
    dietary: 'Dietary',
    vegan: 'Vegan',
    glutenFree: 'Gluten Free',
    priceRange: 'Price Range',

    // Favorites
    favorites: 'Favorites',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    noFavorites: 'No favorites yet',
    addFavoritesHint: 'Add your favorite dishes by clicking the heart',
    showFavorites: 'Show favorites',
    favoritesOnly: 'Favorites only',

    // PWA
    installApp: 'Install App',
    offlineMode: 'Offline Mode',
    updateAvailable: 'Update Available',
    reload: 'Reload',
    addToHomeScreen: 'Add to Home Screen',
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

// Read a JSON value from localStorage, falling back if it is missing or corrupted
function loadStored<T>(key: string, fallback: T): T {
  const saved = localStorage.getItem(key);
  if (!saved) return fallback;
  try {
    return JSON.parse(saved) as T;
  } catch (e) {
    console.error(`Error loading ${key}:`, e);
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('irisfood_language');
    return (saved as Language) || 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('irisfood_theme');
    return (saved as Theme) || 'light';
  });

  // Menu Data State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => loadStored<MenuItem[]>('irisfood_menu', initialMenuItems));

  // Table Data State
  const [tables, setTables] = useState<TableData[]>(() => loadStored<TableData[]>('irisfood_tables', initialTablesData));

  useEffect(() => {
    localStorage.setItem('irisfood_language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('irisfood_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Persist Menu Data
  useEffect(() => {
    localStorage.setItem('irisfood_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  // Persist Table Data
  useEffect(() => {
    localStorage.setItem('irisfood_tables', JSON.stringify(tables));
  }, [tables]);

  // Footer Data State
  const [footerInfo, setFooterInfo] = useState<FooterInfo>(() => loadStored<FooterInfo>('irisfood_footer', initialFooterInfo));

  // Persist Footer Data
  useEffect(() => {
    localStorage.setItem('irisfood_footer', JSON.stringify(footerInfo));
  }, [footerInfo]);

  // Category Data State
  const [categories, setCategories] = useState<Category[]>(() => loadStored<Category[]>('irisfood_categories', initialCategories));

  // Persist Category Data
  useEffect(() => {
    localStorage.setItem('irisfood_categories', JSON.stringify(categories));
  }, [categories]);

  const addCategory = (category: Category) => {
    setCategories((prev) => [...prev, category]);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const updateFooterInfo = (info: FooterInfo) => {
    setFooterInfo(info);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  // Menu CRUD
  const addMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => [...prev, item]);
  };

  const updateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Table CRUD
  const addTable = (table: TableData) => {
    setTables((prev) => [...prev, table]);
  };

  const updateTable = (updatedTable: TableData) => {
    setTables((prev) => prev.map((table) => (table.id === updatedTable.id ? updatedTable : table)));
  };

  const deleteTable = (id: string) => {
    setTables((prev) => prev.filter((table) => table.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        t,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        tables,
        addTable,
        updateTable,
        deleteTable,
        footerInfo,
        updateFooterInfo,
        categories,
        addCategory,
        deleteCategory
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
