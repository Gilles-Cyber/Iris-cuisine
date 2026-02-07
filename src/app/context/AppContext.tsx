import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, menuItems as initialMenuItems } from '../data/menuItems';
import { TableData, tablesData as initialTablesData } from '../data/tables';

type Language = 'fr' | 'en';
type Theme = 'light' | 'dark';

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
    bookNow: 'Réservez votre table dès maintenant et laissez-vous transporter',
    reserveNow: 'Réserver Maintenant',
    address: 'Adresse',
    phone: 'Téléphone',
    hours: 'Horaires',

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
    addDish: 'Ajouter un plat',
    addTable: 'Ajouter une table',
    dishName: 'Nom du plat',
    description: 'Description',
    category: 'Catégorie',
    image: 'Image (URL)',
    editDish: 'Modifier le plat',
    deleteDish: 'Supprimer le plat',
    confirmDelete: 'Êtes-vous sûr de vouloir supprimer cet élément ?',

    // Footer
    gastronomicExcellence: "L'excellence gastronomique à portée de clic",
    navigation: 'Navigation',
    information: 'Informations',
    allRightsReserved: 'Tous droits réservés. Fait avec passion pour l\'excellence culinaire.',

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
    bookNow: 'Book your table now and let yourself be transported',
    reserveNow: 'Reserve Now',
    address: 'Address',
    phone: 'Phone',
    hours: 'Hours',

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
    addDish: 'Add Dish',
    addTable: 'Add Table',
    dishName: 'Dish Name',
    description: 'Description',
    category: 'Category',
    image: 'Image (URL)',
    editDish: 'Edit Dish',
    deleteDish: 'Delete Dish',
    confirmDelete: 'Are you sure you want to delete this item?',

    // Footer
    gastronomicExcellence: 'Gastronomic excellence at your fingertips',
    navigation: 'Navigation',
    information: 'Information',
    allRightsReserved: 'All rights reserved. Made with passion for culinary excellence.',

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
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('irisfood_language');
    return (saved as Language) || 'fr';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('irisfood_theme');
    return (saved as Theme) || 'light';
  });

  // Menu Data State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('irisfood_menu');
    return saved ? JSON.parse(saved) : initialMenuItems;
  });

  // Table Data State
  const [tables, setTables] = useState<TableData[]>(() => {
    const saved = localStorage.getItem('irisfood_tables');
    return saved ? JSON.parse(saved) : initialTablesData;
  });

  useEffect(() => {
    localStorage.setItem('irisfood_language', language);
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
  const [footerInfo, setFooterInfo] = useState<FooterInfo>(() => {
    const saved = localStorage.getItem('irisfood_footer');
    return saved ? JSON.parse(saved) : initialFooterInfo;
  });

  // Persist Footer Data
  useEffect(() => {
    localStorage.setItem('irisfood_footer', JSON.stringify(footerInfo));
  }, [footerInfo]);

  // Category Data State
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('irisfood_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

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
