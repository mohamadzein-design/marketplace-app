import { products } from '../data/products';
import { stores } from '../data/stores';
import type { Product, Store } from '../types';

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductById(id: number): Promise<Product | undefined> {
  return products.find(p => p.id === id);
}

export async function getStores(): Promise<Store[]> {
  return stores;
}

export async function getStoreById(id: number): Promise<Store | undefined> {
  return stores.find(s => s.id === id);
}

export async function getProductsByStore(storeId: number): Promise<Product[]> {
  return products.filter(p => p.storeId === storeId);
}