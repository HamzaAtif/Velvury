export interface Product {
  id: string;
  legacy_id?: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  description: string;
  is_eid_special: boolean;
  in_stock: number;
}
