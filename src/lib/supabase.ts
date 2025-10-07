import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Service = {
  id: string;
  name: string;
  description: string;
  duration_minutes: number;
  price: number;
  active: boolean;
  created_at: string;
};

export type Customer = {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string | null;
  created_at: string;
};

export type Booking = {
  id: string;
  customer_id: string;
  service_id: string;
  booking_date: string;
  booking_time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  address: string;
  notes: string | null;
  created_at: string;
  service?: Service;
};
