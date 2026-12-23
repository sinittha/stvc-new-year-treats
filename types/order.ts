export interface Product {
  id: string;
  name: string;
  price: number;
  emoji: string;
}

export type DeliveryMethod = 'pickup' | 'delivery';
