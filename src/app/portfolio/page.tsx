export const revalidate = 0;
import { getPortfolio } from "@/lib/supabase/data";
import { PROJECTS } from "@/lib/constants";
import { PortfolioClient } from "./PortfolioClient";

export default async function PortfolioPage() {
  const dbProjects = await getPortfolio().catch(() => []);
  const projects = dbProjects.length > 0 ? dbProjects : PROJECTS.map((p: any) => ({
    id: p.id, 
    title: p.title, 
    slug: String(p.id),
    description: p.description, 
    category: p.industry,
    technologies: p.tech, 
    thumbnail_url: p.image,
  }));

  return <PortfolioClient projects={projects} />;
}
