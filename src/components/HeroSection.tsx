import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Eye, ShieldCheck, HardDrive } from "lucide-react";
import { product } from "@/config/product";

const trustItems = [
  { icon: HardDrive, label: "Local disk analysis" },
  { icon: Eye, label: "Preview first" },
  { icon: ShieldCheck, label: "Selected maintenance" },
  { icon: CheckCircle2, label: "One-time purchase" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden border-b border-border/60 pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(to right, hsl(var(--border) / 0.4) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.35) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        maskImage: "linear-gradient(to bottom, black, transparent 72%)",
      }} />
      <div className="container relative pb-16 md:pb-24">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Windows PC diagnostics and maintenance
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-7xl">
            Understand your PC
            <br />
            <span className="text-gradient">and maintain it with care</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Inspect system health, disk usage, duplicate files and startup apps. Review selected temporary files before applying cleanup actions.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="/#pricing" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:opacity-90 glow-shadow">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3l9-1v10H2V3zm11-1l9-1v11h-9V2zM2 13h9v10l-9-1V13zm11 0h9v11l-9 1V13z" /></svg>
                Get Repairora for Windows
              </a>
              <a href="/download.html" data-analytics-event="platform_download_cta_clicked" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-[#111] to-[#222] px-8 py-4 text-lg font-semibold text-white transition-all hover:border-white/20 hover:bg-[#1a1a1a]">
                Windows download <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-4 text-sm text-white/70">Windows x64 · Windows 11 recommended</div>
            <div className="mt-3 text-sm text-white/60">{product.price.display} once via Gumroad. License emailed manually after payment verification.</div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground"><a href="/download.html#requirements" className="underline underline-offset-4 transition-colors hover:text-foreground">View system requirements and installation guide</a></p>
          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-2 gap-2 text-left sm:grid-cols-4">
            {trustItems.map((item) => (
              <div key={item.label} className="flex min-h-11 items-center gap-2 rounded-md border border-border/70 bg-background/70 px-3 text-sm text-secondary-foreground backdrop-blur">
                <item.icon className="h-4 w-4 shrink-0 text-primary" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default HeroSection;
