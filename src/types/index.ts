export interface ProductOption {
  type: string;
  values: string[];
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  storeId: number;
  img: string;
  options: ProductOption[];
  specs: string;
  stock: number;
  sales: number;
  views: number;
}

export interface Store {
  id: number;
  name: string;
  logo: string;
  rating: number;
  views: number;
  description: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  img: string;
  qty: number;
}