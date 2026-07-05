export interface Order {
  id: string;
  email: string;
  product: string;
  price: number;
  status: "pending" | "completed";
  timestamp: string;
  method: string;
  coupon: string;
}

export interface Subscriber {
  email: string;
  date: string;
}

export interface AnalyticsData {
  visitors: number;
  salesCount: number;
  revenue: number;
  conversionRate: number;
  orders: Order[];
  subscribers: Subscriber[];
  couponUsage: Record<string, number>;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  verified: boolean;
  date: string;
}

export interface ChatMessage {
  role: "user" | "model";
  content: string;
  timestamp: Date;
}
