import { motion } from "framer-motion";
import { HardDrive, Activity, ListStart } from "lucide-react";

const problems = [
  { icon: HardDrive, title: "Storage filling up", desc: "Large folders, duplicate files and temporary files can make it difficult to understand disk usage." },
  { icon: Activity, title: "Unclear resource usage", desc: "Inspect memory, CPU and running processes to understand what is happening on your PC." },
  { icon: ListStart, title: "Startup clutter", desc: "Review common startup entries and supported shortcuts that launch with Windows." },
];

const ProblemSection = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            See what needs your attention.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            Repairora brings Windows diagnostics and reviewed maintenance into one desktop application.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-border bg-gradient-card p-8 transition-colors hover:border-primary/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
