import { Eye, Activity, Search, ShieldCheck } from "lucide-react";

const narrative = [
  {
    icon: Activity,
    label: "Diagnostics",
    title: "Understand Windows health",
    text: "Inspect system resources, mounted volumes, network adapters and process resource usage.",
  },
  {
    icon: Search,
    label: "Analysis",
    title: "Find where storage goes",
    text: "Analyze chosen folders to review logical size totals, largest items and groups of duplicate files.",
  },
  {
    icon: Eye,
    label: "Review",
    title: "Preview eligible temporary files",
    text: "Inspect cleanup candidates before selecting files and confirming quarantine.",
  },
  {
    icon: ShieldCheck,
    label: "Recovery",
    title: "Retain recovery information",
    text: "Keep quarantined payloads and receipts together for supported recovery when the original destination is available.",
  },
];

const ProductNarrativeSection = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            From diagnosis to reviewed maintenance
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Inspect your PC, understand the findings and choose supported actions deliberately.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {narrative.map((item) => (
            <article key={item.label} className="rounded-xl border border-border bg-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary-readable">
                {item.label}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductNarrativeSection;
