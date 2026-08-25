export interface MenuItem {
  id: string;
  name: string;
  marathiName?: string;
  description: string;
  price: number;
  category: 'coffee-hot' | 'coffee-cold' | 'shakes-beverages' | 'pizzas' | 'pastas' | 'burgers-sandwiches' | 'starters-fries' | 'desserts' | 'combos';
  isVeg: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3;
  image: string;
  isAvailable?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarBg: string;
  tag?: string;
  photos?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ambience' | 'coffee' | 'food' | 'menu-cards';
  url: string;
  caption: string;
}

export interface ReservationDetails {
  fullName: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'indoor-cozy' | 'outdoor-patio' | 'neon-lounge' | 'work-corner' | 'celebration-special';
  specialOccasion?: string;
  notes?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  instructions?: string;
}
