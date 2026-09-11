import { createClient } from "./server";
import { cache } from "react";
import { SEED_DATA } from "../seed/data";

export const getSiteConfig = cache(async () => {
  const config: Record<string, string> = {
    email: "info@quantifyrellp.space",
    phone_primary: "+91 7383095625",
    phone_alternate: "+91 6356195625",
    site_name: "QUANTIFYRE LLP",
    tagline: "The Future, Faster",
    llpin: "ACG-0636",
    address_short: "Gandhinagar, Gujarat",
    meta_title: "QUANTIFYRE LLP — The Future, Faster",
    meta_description: "AI-Powered Digital Transformation & Software Engineering Firm."
  };

  if (SEED_DATA?.site_config) {
    SEED_DATA.site_config.forEach((item: any) => {
      config[item.key] = item.value;
    });
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('site_config')
      .select('*');
    
    data?.forEach((item: any) => {
      config[item.key] = item.value;
    });
  } catch (err) {
    console.warn("Supabase site_config query failed, using seed data:", err);
  }

  return config;
});

export const getNavItems = cache(async () => {
  let items: any[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('nav_items')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (data && data.length > 0) {
      items = [...data];
    }
  } catch (err) {
    console.warn("Supabase nav_items query failed, using seed data:", err);
  }

  if (items.length === 0 && SEED_DATA?.nav_items) {
    items = [...SEED_DATA.nav_items];
  }
  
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
    const insertIdx = Math.min(4, items.length);
    items.splice(insertIdx, 0, pitchItem);
  }

  return items;
});

export const getFooterLinks = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('footer_links')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase footer_links query failed, using seed data:", err);
  }
  return (SEED_DATA?.footer_links as any[]) || [];
});

export const getHeroSection = cache(async (page: string) => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('hero_sections')
      .select('*')
      .eq('page', page)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return SEED_DATA?.hero_sections?.find((h: any) => h.page === page) || null;
});

export const getCTASection = cache(async (page: string) => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('cta_sections')
      .select('*')
      .eq('page', page)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return SEED_DATA?.cta_sections?.find((c: any) => c.page === page) || null;
});

export const getSisterBrand = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('sister_brand')
      .select('*')
      .limit(1)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return (SEED_DATA?.sister_brand?.[0] as any) || null;
});

export const getServices = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('services')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase services query failed, using seed data:", err);
  }
  return (SEED_DATA?.services as any[]) || [];
});

export const getServiceBySlug = async (slug: string) => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('slug', slug)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return SEED_DATA?.services?.find((s: any) => s.slug === slug) || null;
};

export const getPortfolio = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('portfolio_projects')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase portfolio_projects query failed, using seed data:", err);
  }
  return (SEED_DATA?.portfolio_projects as any[]) || [];
});

export const getProjectBySlug = async (slug: string) => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('portfolio_projects')
      .select('*')
      .eq('slug', slug)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return SEED_DATA?.portfolio_projects?.find((p: any) => p.slug === slug || String(p.id) === slug) || null;
};

export const getBlogPosts = cache(async (limit?: number) => {
  try {
    const supabase = await createClient();
    let query = supabase
      .from('blog_posts')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });
    
    if (limit) query = query.limit(limit);
    
    const { data } = await query;
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase blog_posts query failed, using seed data:", err);
  }
  const posts = (SEED_DATA?.blog_posts as any[]) || [];
  return limit ? posts.slice(0, limit) : posts;
});

export const getPostBySlug = cache(async (slug: string) => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single();
    if (data) return data;
  } catch (err) {
    // fallback
  }
  return SEED_DATA?.blog_posts?.find((b: any) => b.slug === slug) || null;
});

export const getFAQs = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('faqs')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase faqs query failed, using seed data:", err);
  }
  return (SEED_DATA?.faqs as any[]) || [];
});

export const getTestimonials = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase testimonials query failed, using seed data:", err);
  }
  return (SEED_DATA?.testimonials as any[]) || [];
});

export const getStats = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('about_stats')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase about_stats query failed, using seed data:", err);
  }
  return (SEED_DATA?.about_stats as any[]) || [];
});

export const getWhyChooseUs = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('why_choose_us')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase why_choose_us query failed, using seed data:", err);
  }
  return (SEED_DATA?.why_choose_us as any[]) || [];
});

export const getProcessSteps = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('process_steps')
      .select('*')
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase process_steps query failed, using seed data:", err);
  }
  return (SEED_DATA?.process_steps as any[]) || [];
});

export const getMissionVision = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('about_mission_vision')
      .select('*')
      .limit(2)
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase about_mission_vision query failed, using seed data:", err);
  }
  return (SEED_DATA?.about_mission_vision as any[]) || [];
});

export const getTechStack = cache(async () => {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('tech_stack')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn("Supabase tech_stack query failed, using seed data:", err);
  }
  return (SEED_DATA?.tech_stack as any[]) || [];
});
