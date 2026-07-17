export interface User {
  userId: string;
  email: string;
  name: string;
  role: "Customer" | "Admin";
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  productId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  ratings: number; // Average rating (e.g. 4.5)
  reviewCount: number;
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  categoryId: string;
  name: string;
  description: string;
  slug: string;
  image?: string;
  createdAt: string;
}

export type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface Order {
  orderId: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  couponCode?: string;
  discountAmount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  orderItemId: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface WishlistItem {
  userId: string;
  productId: string;
  addedAt: string;
}

export interface CartItem {
  userId: string;
  productId: string;
  quantity: number;
  addedAt: string;
}

export interface Review {
  reviewId: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: "PERCENTAGE" | "FIXED";
  discountValue: number;
  expirationDate: string;
  isActive: boolean;
  maxUses: number;
  usedCount: number;
}

export interface Inventory {
  productId: string;
  availableStock: number;
  reservedStock: number;
  locationCode: string;
  lastUpdated: string;
}

export interface Notification {
  notificationId: string;
  userId: string;
  type: "ORDER_STATUS" | "PROMOTION" | "ALERT";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
