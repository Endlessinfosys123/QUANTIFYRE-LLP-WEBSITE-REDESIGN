export const revalidate = 0;
import { getServices } from "@/lib/supabase/data";
import { SERVICES } from "@/lib/constants";
import { ServicesClient } from "./ServicesClient";

export default async function ServicesPage() {
  const dbServices = await getServices().catch(() => []);
  const services = dbServices.length > 0 ? dbServices : SERVICES.map((s) => ({
    ...s, slug: s.id,
  }));

  return <ServicesClient services={services} />;
}
