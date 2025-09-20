import { supabase } from '../lib/supabaseClient';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const submitContactForm = async (formData: ContactFormData) => {
  const { error } = await supabase.from('contact_submissions').insert([formData]);
  if (error) {
    throw new Error(error.message);
  }
  return true;
};

interface NewsletterSubscriptionData {
  email: string;
  source?: string;
}

export const subscribeToNewsletter = async (subscriptionData: NewsletterSubscriptionData) => {
  const { error } = await supabase.from('newsletter_subscribers').insert([subscriptionData]);
  if (error) {
    throw new Error(error.message);
  }
  return true;
};
