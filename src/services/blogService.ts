import { supabase } from '../lib/supabaseClient';
import { BlogPost } from '../types';

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
  return data;
};

export const getBlogPostById = async (id: number): Promise<BlogPost | null> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`Error fetching blog post with id ${id}:`, error);
    return null;
  }
  return data;
};
