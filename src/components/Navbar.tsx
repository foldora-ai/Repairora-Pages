import { motion } from "framer-motion";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <motion.nav
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <div className="container flex h-16 items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">R</span>
          Repairora
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          <a href="https://computoraai.com/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Computora AI</a>
          <a href="/#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
          <a href="/#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">How It Works</a>
          <a href="/download.html" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Download</a>
          <a href="/#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</a>
          <a href="/#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">FAQ</a>
        </div>
        <a href="/download.html" className="text-sm font-semibold text-foreground lg:hidden">Download</a>
        <a href="/#pricing" className="rounded-lg border border-border p-2 text-muted-foreground lg:hidden" aria-label="View pricing">
          <Menu className="h-5 w-5" />
        </a>
        <a href="/#pricing" className="hidden rounded-lg bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex">Get Repairora</a>
      </div>
    </motion.nav>
  );
};
export default Navbar;

