export interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  bookings?: Booking[];
}

export const UserRole = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export interface ServiceCategory {
  id: string;
  name: string; // e.g. "Eyebrow", "Nails", "Hair"
  image?: string;
}
export interface Service {
  id: string;
  categoryId: string; // link to ServiceCategory
  name: string; // e.g. "Threading", "Shaping"
  price: number;
  duration: number; // in minutes
  description?: string;
}
export interface Professional {
  id: string;
  name: string;
  image?: string;
  rating: number; // e.g. 4.5
  experience: number; // in years
  specialization: string[]; // ["Hair", "Nails"]
  services: string[]; // serviceIds
}
export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  professionalId: string;
  slotId: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalAmount: number;
  createdAt: string;
}
export interface Review {
  id: string;
  userId: string;
  professionalId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}
export interface Address {
  id: string;
  userId: string;
  fullAddress: string;
  city: string;
  pincode: string;
}
export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  phone: string;
}

export interface OtpVerifyCredentials {
  phone: string;
  otp: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  confirmPassword?: string;
  phone?: string;
}

export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  success: boolean;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    muted: string;
    border: string;
    destructive: string;
  };
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface FeatureFlags {
  betaFeatures: boolean;
  advancedAnalytics: boolean;
  experimentalUI: boolean;
}

export type Language = 'en' | 'es';

export interface TableColumn<T> {
  id: string;
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
}

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  component: React.ComponentType<any>;
  validation?: any;
}