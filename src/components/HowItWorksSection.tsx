import { motion } from "framer-motion";
import { Cpu, Eye, FolderOpen, Sparkles } from "lucide-react";

const steps = [
  { icon: FolderOpen, step: "01", title: "Choose a Diagnostic", desc: "Open Repairora and choose a diagnostic or folder to analyze." },
  { icon: Cpu, step: "02", title: "Analyze Locally", desc: "Inspect system resources, storage totals or common startup entries." },
  { icon: Eye, step: "03", title: "Review Findings", desc: "Look at the results or the eligible cleanup candidates before acting." },
  { icon: Sparkles, step: "04", title: "Confirm Selected Actions", desc: "Select and confirm supported maintenance actions you want to apply." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            How it <span className="text-gradient">works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            A reviewed workflow for Windows PC diagnostics and maintenance.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative rounded-2xl border border-border bg-gradient-card p-8 text-center"
            >
              <span className="text-5xl font-extrabold text-gradient opacity-30">{s.step}</span>
              <div className="mx-auto mt-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
