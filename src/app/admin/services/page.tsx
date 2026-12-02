import { createClient } from "@/lib/supabase/server";
import { ServiceCreateForm } from "@/components/admin/service-create-form";
import { Badge } from "@/components/ui/badge";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("philgen_services")
    .select("*")
    .order("display_order");

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Services & pricing</h1>
      <p className="mt-2 text-muted">
        Update service descriptions and pricing models dynamically.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <ServiceCreateForm />
        <div className="space-y-3">
          {services?.map((service) => (
            <div
              key={service.id}
              className="rounded-xl border border-line bg-white p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{service.title}</h2>
                {service.is_core && <Badge>Core</Badge>}
                <Badge className={service.is_active ? "bg-navy text-white" : ""}>
                  {service.is_active ? "Active" : "Inactive"}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted">{service.description}</p>
              <p className="mt-2 text-xs text-gold">{service.pricing_model}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
