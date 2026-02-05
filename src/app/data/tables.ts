export interface TableData {
  id: string;
  name: string;
  capacity: number;
  zone: string;
  image: string;
  features: string[];
  description: {
    fr: string;
    en: string;
  };
}

export const tablesData: TableData[] = [
  {
    id: 'T1',
    name: 'Table 1',
    capacity: 2,
    zone: 'Terrasse',
    image: 'https://images.unsplash.com/photo-1763301331567-21c465b66e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGVycmFjZSUyMG91dGRvb3IlMjBzZWF0aW5nfGVufDF8fHx8MTc3MDIxNjEwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Vue extérieure', 'Air frais', 'Romantique'],
    description: {
      fr: 'Table intime sur la terrasse avec vue dégagée, parfaite pour un dîner romantique',
      en: 'Intimate terrace table with open views, perfect for a romantic dinner'
    }
  },
  {
    id: 'T2',
    name: 'Table 2',
    capacity: 2,
    zone: 'Terrasse',
    image: 'https://images.unsplash.com/photo-1763301331567-21c465b66e02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGVycmFjZSUyMG91dGRvb3IlMjBzZWF0aW5nfGVufDF8fHx8MTc3MDIxNjEwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Terrasse couverte', 'Calme', 'Romantique'],
    description: {
      fr: 'Table pour deux sur notre terrasse couverte, ambiance intime garantie',
      en: 'Table for two on our covered terrace, intimate atmosphere guaranteed'
    }
  },
  {
    id: 'T3',
    name: 'Table 3',
    capacity: 4,
    zone: 'Salle principale',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Vue sur fenêtre', 'Lumière naturelle', 'Centrale'],
    description: {
      fr: 'Table près de la fenêtre avec lumière naturelle, idéale pour petits groupes',
      en: 'Window-side table with natural light, ideal for small groups'
    }
  },
  {
    id: 'T4',
    name: 'Table 4',
    capacity: 4,
    zone: 'Salle principale',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Salle principale', 'Ambiance animée', 'Vue panoramique'],
    description: {
      fr: 'Au cœur de notre salle principale, vivez l\'ambiance du restaurant',
      en: 'In the heart of our main dining room, experience the restaurant atmosphere'
    }
  },
  {
    id: 'T5',
    name: 'Table 5',
    capacity: 6,
    zone: 'Salle principale',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Table familiale', 'Spacieuse', 'Conviviale'],
    description: {
      fr: 'Grande table pour réunions familiales ou entre amis, très spacieuse',
      en: 'Large table for family gatherings or friends, very spacious'
    }
  },
  {
    id: 'T6',
    name: 'Table 6',
    capacity: 6,
    zone: 'Salle VIP',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Salle VIP', 'Privée', 'Luxe'],
    description: {
      fr: 'Table VIP dans notre salle privée, pour une expérience exclusive',
      en: 'VIP table in our private room, for an exclusive experience'
    }
  },
  {
    id: 'T7',
    name: 'Table 7',
    capacity: 8,
    zone: 'Salle VIP',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Grande table VIP', 'Événements', 'Service premium'],
    description: {
      fr: 'Notre plus grande table VIP, parfaite pour célébrations et événements',
      en: 'Our largest VIP table, perfect for celebrations and events'
    }
  },
  {
    id: 'T8',
    name: 'Table 8',
    capacity: 4,
    zone: 'Jardin',
    image: 'https://images.unsplash.com/photo-1760217460894-76dac2f9e7ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZ2FyZGVuJTIwcGF0aW98ZW58MXx8fHwxNzcwMjE2MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Jardin', 'Nature', 'Tranquille'],
    description: {
      fr: 'Table dans notre jardin verdoyant, entourée de nature',
      en: 'Table in our lush garden, surrounded by nature'
    }
  },
  {
    id: 'T9',
    name: 'Table 9',
    capacity: 2,
    zone: 'Jardin',
    image: 'https://images.unsplash.com/photo-1760217460894-76dac2f9e7ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZ2FyZGVuJTIwcGF0aW98ZW58MXx8fHwxNzcwMjE2MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Coin romantique', 'Jardin privé', 'Isolée'],
    description: {
      fr: 'Coin romantique isolé dans notre jardin, pour une intimité totale',
      en: 'Isolated romantic corner in our garden, for total privacy'
    }
  },
  {
    id: 'T10',
    name: 'Table 10',
    capacity: 10,
    zone: 'Salle privée',
    image: 'https://images.unsplash.com/photo-1546295850-d6a6eb8dfc6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc3MDIxNjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Salle privée', 'Grand groupe', 'Événements'],
    description: {
      fr: 'Salle privée complète pour grands groupes et événements spéciaux',
      en: 'Complete private room for large groups and special events'
    }
  },
];
