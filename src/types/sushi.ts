export interface SushiItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: SushiCategory;
  ingredients: string[];
  spicy: boolean;
  vegetarian: boolean;
  popular: boolean;
}

export type SushiCategory =
  | 'nigiri'
  | 'sashimi'
  | 'rolls'
  | 'specialty'
  | 'appetizers'
  | 'desserts';

export interface CartItem extends SushiItem {
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: Date;
  status: 'preparing' | 'ready' | 'completed';
  estimatedTime?: number; // minutes
}