// src/types/school.ts

export interface School {
  id: string;
  name: string;
  slug: string;

  // Ubicación
  address: string;
  city: string;
  department: string;
  latitude: number;
  longitude: number;
  
  // Información básica
  description: string;
  disciplines: string[]; // ["karate", "judo", "taekwondo"]
  
  // Contacto
  phone?: string;
  email?: string;
  whatsapp?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  
  // Horarios y precios
  schedule?: {
    [key: string]: string[]; // { "lunes": ["18:00-20:00"], "martes": ["19:00-21:00"] }
  };
  priceRange?: string; // "1000-2000" o "Consultar"
  
  // Media
  logo?: string;
  photos?: string[];
  
  // Características
  ageGroups?: string[]; // ["niños", "adolescentes", "adultos"]
  amenities?: string[]; // ["vestuarios", "estacionamiento", "aire_acondicionado"]
  
  // Metadata
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Discipline {
  id: string;
  name: string;
  slug: string;
  icon: string; // emoji
  description?: string;
}

export const DISCIPLINES: Discipline[] = [
  { id: '1', name: 'Karate', slug: 'karate', icon: '🥋', description: 'Arte marcial japonés tradicional' },
  { id: '2', name: 'Judo', slug: 'judo', icon: '🤼', description: 'Arte marcial de proyecciones y derribos' },
  { id: '3', name: 'Taekwondo', slug: 'taekwondo', icon: '🦵', description: 'Arte marcial coreano centrado en patadas' },
  { id: '4', name: 'Jiu-Jitsu', slug: 'jiu-jitsu', icon: '🤼', description: 'Arte marcial de lucha en el suelo' },
  { id: '5', name: 'Muay Thai', slug: 'muay-thai', icon: '🥊', description: 'Boxeo tailandés con codos y rodillas' },
  { id: '6', name: 'Kung Fu', slug: 'kung-fu', icon: '🐉', description: 'Artes marciales chinas tradicionales' },
  { id: '7', name: 'Aikido', slug: 'aikido', icon: '☯️', description: 'Arte marcial defensivo japonés' },
  { id: '8', name: 'Boxeo', slug: 'boxeo', icon: '🥊', description: 'Combate con puños' },
  { id: '9', name: 'MMA', slug: 'mma', icon: '🤜', description: 'Artes marciales mixtas' },
  { id: '10', name: 'Capoeira', slug: 'capoeira', icon: '🎵', description: 'Arte marcial afrobrasileño con danza' },
  { id: '11', name: 'Tai Chi ', slug: 'tai-chi', icon: '🧘', description: 'Arte marcial interno chino enfocado en movimientos suaves y meditación'  },
  { id: '12', name: 'Kickboxing ', slug: 'Kickboxing', icon: '👊', description: 'Arte marcial de contacto que combina técnicas de boxeo con patadas'  },
];

export const DEPARTMENTS = [
  'Montevideo',
  'Canelones',
  'Maldonado',
  'Colonia',
  'Rocha',
  'Salto',
  'Paysandú',
  'Rivera',
  'Tacuarembó',
  'Artigas',
  'Cerro Largo',
  'Treinta y Tres',
  'Durazno',
  'Florida',
  'Flores',
  'San José',
  'Río Negro',
  'Soriano',
  'Lavalleja',
];
