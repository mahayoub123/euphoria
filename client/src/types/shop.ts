export interface Product {
  id: string;
  name: string;
  nameDe: string;
  description: string;
  descriptionDe: string;
  price: number;
  category: "men" | "women" | "combos" | "joggers";
  sizes: string[];
  inStock: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  size: string;
  quantity: number;
  product: Product;
}

export interface Cart {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  nameDe: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  number: string;
  createdAt: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  address: Address;
  paymentMethod: "cod" | "card";
}

export interface UserInfo {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  birthDate: string;
}
