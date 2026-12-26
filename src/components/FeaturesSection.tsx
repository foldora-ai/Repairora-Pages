import { motion } from "framer-motion";
import { Activity, HardDrive, Eye, Files, FolderTree, ShieldCheck, ListStart, Cpu } from "lucide-react";

const features = [
  { icon: Activity, title: "System diagnostics", desc: "Inspect CPU, physical memory, mounted volumes and network adapters." },
  { icon: Cpu, title: "Process diagnostics", desc: "Review memory use and CPU samples for running processes." },
  { icon: HardDrive, title: "Disk analysis", desc: (
    <>
      Read-only analysis of logical storage use, largest files and folders.{" "}
      To sort the files you keep, <a className="text-primary-readable underline" href="https://cleanoraai.com/">preview folder moves with Cleanora AI</a>.
    </>
  ) },
  { icon: Files, title: "Duplicate-file analysis", desc: "Identify groups of duplicate files by content without modifying them." },
  { icon: ListStart, title: "Startup inventory", desc: "Inspect common Windows startup entries and manage supported current-user Startup shortcuts." },
  { icon: Eye, title: "Cleanup preview", desc: "Review eligible temporary files and select candidates for quarantine." },
  { icon: FolderTree, title: "Guided troubleshooting", desc: "Review focused diagnostic findings and verification steps." },
  { icon: ShieldCheck, title: "Supported recovery", desc: "Retained quarantine payloads and receipts allow recovery when the original parent exists and destination is unoccupied." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Windows diagnostics that keep you informed
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            Repairora helps you inspect your system, analyze storage and review selected maintenance actions.
          </p>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl border border-border bg-gradient-card p-7 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center"><a className="text-primary-readable underline" href="/startup-app-missing-task-manager/">Why does an app start at sign-in if Task Manager does not list it?</a></p>
      </div>
    </section>
  );
};

export default FeaturesSection;
