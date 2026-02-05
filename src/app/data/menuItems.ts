import { euroToFCFA } from '../utils/currency';

export interface MenuItem {
  id: string;
  name: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  price: number; // Prix en FCFA
  category: {
    fr: string;
    en: string;
  };
  image: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  allergens?: string[];
}

// Fonction helper pour convertir les prix EUR en FCFA
const e2f = euroToFCFA;

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: {
      fr: 'Filet Mignon Rossini',
      en: 'Rossini Beef Tenderloin'
    },
    description: {
      fr: 'Filet de bœuf tendre avec foie gras, sauce truffe et légumes de saison',
      en: 'Tender beef fillet with foie gras, truffle sauce and seasonal vegetables'
    },
    price: e2f(42.90),
    category: { fr: 'Viandes', en: 'Meats' },
    image: 'https://images.unsplash.com/photo-1676471912422-defa79bd178c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: '2',
    name: {
      fr: 'Linguine aux Fruits de Mer',
      en: 'Seafood Linguine'
    },
    description: {
      fr: 'Pâtes fraîches aux langoustines, palourdes et moules, bisque de homard',
      en: 'Fresh pasta with langoustines, clams and mussels, lobster bisque'
    },
    price: e2f(28.90),
    category: { fr: 'Pâtes', en: 'Pasta' },
    image: 'https://images.unsplash.com/photo-1691689115767-1532d12c119f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGdvdXJtZXQlMjBpdGFsaWFufGVufDF8fHx8MTc3MDIxNDYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: '3',
    name: {
      fr: 'Saumon Gravlax',
      en: 'Gravlax Salmon'
    },
    description: {
      fr: 'Saumon mariné maison, aneth, citron confit et crème aigre',
      en: 'Homemade marinated salmon, dill, candied lemon and sour cream'
    },
    price: e2f(26.50),
    category: { fr: 'Poissons', en: 'Fish' },
    image: 'https://images.unsplash.com/photo-1624286487109-0d42dad998bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwcGxhdGV8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    name: {
      fr: 'Salade Composée du Chef',
      en: "Chef's Composed Salad"
    },
    description: {
      fr: 'Mesclun bio, chèvre chaud, noix caramélisées, vinaigrette balsamique',
      en: 'Organic mesclun, warm goat cheese, caramelized walnuts, balsamic dressing'
    },
    price: e2f(16.90),
    category: { fr: 'Entrées', en: 'Starters' },
    image: 'https://images.unsplash.com/photo-1677653805080-59c57727c84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGZyZXNoJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzAxMjY4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    vegetarian: true,
  },
  {
    id: '5',
    name: {
      fr: 'Homard Thermidor',
      en: 'Lobster Thermidor'
    },
    description: {
      fr: 'Homard breton gratiné, sauce moutarde et champagne, riz pilaf',
      en: 'Gratin Brittany lobster, mustard and champagne sauce, pilaf rice'
    },
    price: e2f(56.00),
    category: { fr: 'Fruits de Mer', en: 'Seafood' },
    image: 'https://images.unsplash.com/photo-1695606452818-f22013a5c2de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwbG9ic3RlciUyMGx1eHVyeXxlbnwxfHx8fDE3NzAyMTQ2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: '6',
    name: {
      fr: 'Fondant au Chocolat',
      en: 'Chocolate Lava Cake'
    },
    description: {
      fr: 'Cœur coulant au chocolat noir 70%, glace vanille bourbon',
      en: '70% dark chocolate lava cake, bourbon vanilla ice cream'
    },
    price: e2f(12.90),
    category: { fr: 'Desserts', en: 'Desserts' },
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2hvY29sYXRlJTIwY2FrZXxlbnwxfHx8fDE3NzAxNjU3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: '7',
    name: {
      fr: 'Risotto aux Champignons',
      en: 'Mushroom Risotto'
    },
    description: {
      fr: 'Risotto crémeux aux cèpes et morilles, parmesan 24 mois',
      en: 'Creamy risotto with porcini and morels, 24-month parmesan'
    },
    price: e2f(24.90),
    category: { fr: 'Pâtes', en: 'Pasta' },
    image: 'https://images.unsplash.com/photo-1691689115767-1532d12c119f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGdvdXJtZXQlMjBpdGFsaWFufGVufDF8fHx8MTc3MDIxNDYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    vegetarian: true,
  },
  {
    id: '8',
    name: {
      fr: 'Magret de Canard',
      en: 'Duck Breast'
    },
    description: {
      fr: 'Magret de canard rôti, sauce aux figues, purée de patates douces',
      en: 'Roasted duck breast, fig sauce, sweet potato puree'
    },
    price: e2f(32.50),
    category: { fr: 'Viandes', en: 'Meats' },
    image: 'https://images.unsplash.com/photo-1676471912422-defa79bd178c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '9',
    name: {
      fr: 'Bar en Croûte de Sel',
      en: 'Sea Bass in Salt Crust'
    },
    description: {
      fr: 'Bar de ligne cuit en croûte de sel, légumes vapeur et beurre blanc',
      en: 'Line-caught sea bass cooked in salt crust, steamed vegetables and white butter'
    },
    price: e2f(38.00),
    category: { fr: 'Poissons', en: 'Fish' },
    image: 'https://images.unsplash.com/photo-1624286487109-0d42dad998bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwcGxhdGV8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '10',
    name: {
      fr: 'Carpaccio de Bœuf',
      en: 'Beef Carpaccio'
    },
    description: {
      fr: 'Fines tranches de bœuf, roquette, copeaux de parmesan, huile de truffe',
      en: 'Thin beef slices, arugula, parmesan shavings, truffle oil'
    },
    price: e2f(18.90),
    category: { fr: 'Entrées', en: 'Starters' },
    image: 'https://images.unsplash.com/photo-1676471912422-defa79bd178c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '11',
    name: {
      fr: 'Côte de Veau Milanaise',
      en: 'Veal Milanese'
    },
    description: {
      fr: 'Côte de veau panée, spaghetti à la tomate fraîche et basilic',
      en: 'Breaded veal chop, spaghetti with fresh tomato and basil'
    },
    price: e2f(36.90),
    category: { fr: 'Viandes', en: 'Meats' },
    image: 'https://images.unsplash.com/photo-1676471912422-defa79bd178c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '12',
    name: {
      fr: 'Saint-Jacques Snackées',
      en: 'Seared Scallops'
    },
    description: {
      fr: 'Noix de Saint-Jacques poêlées, purée de céleri, jus de veau réduit',
      en: 'Pan-seared scallops, celery puree, reduced veal jus'
    },
    price: e2f(42.00),
    category: { fr: 'Fruits de Mer', en: 'Seafood' },
    image: 'https://images.unsplash.com/photo-1695606452818-f22013a5c2de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwbG9ic3RlciUyMGx1eHVyeXxlbnwxfHx8fDE3NzAyMTQ2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: '13',
    name: {
      fr: 'Tiramisu Maison',
      en: 'Homemade Tiramisu'
    },
    description: {
      fr: 'Le grand classique italien revisité par notre chef pâtissier',
      en: 'The great Italian classic revisited by our pastry chef'
    },
    price: e2f(11.50),
    category: { fr: 'Desserts', en: 'Desserts' },
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2hvY29sYXRlJTIwY2FrZXxlbnwxfHx8fDE3NzAxNjU3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '14',
    name: {
      fr: 'Tarte Tatin',
      en: 'Tatin Tart'
    },
    description: {
      fr: 'Tarte aux pommes caramélisées, glace caramel beurre salé',
      en: 'Caramelized apple tart, salted butter caramel ice cream'
    },
    price: e2f(10.90),
    category: { fr: 'Desserts', en: 'Desserts' },
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2hvY29sYXRlJTIwY2FrZXxlbnwxfHx8fDE3NzAxNjU3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '15',
    name: {
      fr: 'Velouté de Homard',
      en: 'Lobster Bisque'
    },
    description: {
      fr: 'Soupe onctueuse au homard, crème fouettée et estragon',
      en: 'Smooth lobster soup, whipped cream and tarragon'
    },
    price: e2f(22.00),
    category: { fr: 'Entrées', en: 'Starters' },
    image: 'https://images.unsplash.com/photo-1695606452818-f22013a5c2de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwbG9ic3RlciUyMGx1eHVyeXxlbnwxfHx8fDE3NzAyMTQ2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '16',
    name: {
      fr: 'Tartare de Thon',
      en: 'Tuna Tartare'
    },
    description: {
      fr: 'Thon rouge de Méditerranée, avocat, mangue, sésame et soja',
      en: 'Mediterranean bluefin tuna, avocado, mango, sesame and soy'
    },
    price: e2f(24.90),
    category: { fr: 'Poissons', en: 'Fish' },
    image: 'https://images.unsplash.com/photo-1624286487109-0d42dad998bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwcGxhdGV8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    spicy: true,
  },
  {
    id: '17',
    name: {
      fr: 'Agneau Confit',
      en: 'Lamb Confit'
    },
    description: {
      fr: 'Épaule d\'agneau confite 7 heures, légumes du jardin, jus corsé',
      en: '7-hour lamb shoulder confit, garden vegetables, strong jus'
    },
    price: e2f(34.90),
    category: { fr: 'Viandes', en: 'Meats' },
    image: 'https://images.unsplash.com/photo-1676471912422-defa79bd178c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzcwMjE0NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '18',
    name: {
      fr: 'Assiette de Fromages',
      en: 'Cheese Plate'
    },
    description: {
      fr: 'Sélection de 5 fromages affinés, confiture maison, pain aux noix',
      en: 'Selection of 5 aged cheeses, homemade jam, walnut bread'
    },
    price: e2f(14.50),
    category: { fr: 'Desserts', en: 'Desserts' },
    image: 'https://images.unsplash.com/photo-1677653805080-59c57727c84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxhZCUyMGZyZXNoJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzAxMjY4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    vegetarian: true,
  },
];
