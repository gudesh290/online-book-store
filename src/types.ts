export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'customer' | 'admin';
  phone?: string;
  address?: string;
  wishlist: string[]; // List of Book IDs
}

export interface CartItem {
  bookId: string;
  quantity: number;
}

export interface OrderItem {
  bookId: string;
  title: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  totalAmount: number;
  paymentStatus: 'paid' | 'pending' | 'failed';
  orderStatus: 'processing' | 'shipped' | 'delivered';
  orderDate: string;
  items: OrderItem[];
  paymentMethod: string;
  shippingAddress: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  bookId: string;
  rating: number;
  comment: string;
  date: string;
}

export type Category = string;
