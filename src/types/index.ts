import { Database } from './supabase';

export type Product = Database['public']['Tables']['products']['Row'];
export type BlogPost = Database['public']['Tables']['blog_posts']['Row'];
