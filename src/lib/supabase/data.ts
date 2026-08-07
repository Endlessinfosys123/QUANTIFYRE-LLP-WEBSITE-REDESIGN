import { createClient } from "./server";
import { cache } from "react";

export const getSiteConfig = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_config')
    .select('*');
  
  const config: Record<string, string> = {
    email: "info@quantifyrellp.space",
    phone_primary: "+91 7383095625",
    phone_alternate: "+91 6356195625"
  };
  data?.forEach(item => {
    config[item.key] = item.value;
  });
  return config;
});

export const getNavItems = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('nav_items')
    .select('*')
    .eq('is_active', true)
    .order('order_index', { ascending: true });

  const items = data && data.length > 0 ? [...data] : [];
  
  const hasPitchDesk = items.some((item: any) => 
    item.href === '/pitch-desk' || item.href === '/pitch-deck' || item.label?.toLowerCase().includes('pitch')
  );

  if (!hasPitchDesk) {
    const pitchItem = {
      id: "77a88b12-99d4-482f-b12a-89a319f39001",
      label: "Pitch Desk",
      href: "/pitch-desk",
      order_index: 4,
      is_cta: false,
      is_active: true,
      open_new_tab: false
    };
    // Insert at index 4 (or before contact)
    const insertIdx = Math.min(4, items.length);
    items.splice(insertIdx, 0, pitchItem);
  }

  return items;
});

export const getFooterLinks = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('footer_links')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getHeroSection = cache(async (page: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('hero_sections')
    .select('*')
    .eq('page', page)
    .single();
  return data;
});

export const getCTASection = cache(async (page: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('cta_sections')
    .select('*')
    .eq('page', page)
    .single();
  return data;
});

export const getSisterBrand = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('sister_brand')
    .select('*')
    .limit(1)
    .single();
  return data;
});

export const getServices = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('services')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getServiceBySlug = async (slug: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .single();
  return data;
};

export const getPortfolio = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getProjectBySlug = async (slug: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('portfolio_projects')
    .select('*')
    .eq('slug', slug)
    .single();
  return data;
};

export const getBlogPosts = cache(async (limit?: number) => {
  const supabase = await createClient();
  let query = supabase
    .from('blog_posts')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });
  
  if (limit) query = query.limit(limit);
  
  const { data } = await query;
  return data || [];
});

export const getPostBySlug = cache(async (slug: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single();
  return data;
});

export const getFAQs = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('faqs')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getTestimonials = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('testimonials')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getStats = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('about_stats')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getWhyChooseUs = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('why_choose_us')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getProcessSteps = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('process_steps')
    .select('*')
    .order('order_index', { ascending: true });
  return data || [];
});

export const getMissionVision = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('about_mission_vision')
    .select('*')
    .limit(2)
    .order('order_index', { ascending: true });
  return data || [];
});

export const getTechStack = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase
    .from('tech_stack')
    .select('*')
    .eq('is_active', true)
    .order('order_index', { ascending: true });
  return data || [];
});
