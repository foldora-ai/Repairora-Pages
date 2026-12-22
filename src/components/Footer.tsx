import { site } from "@/config/product";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <a href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-foreground"><img src="/icon-192.png" width={32} height={32} alt="" aria-hidden="true" className="h-8 w-8 rounded-lg object-contain" />Repairora</a>
        <a href="https://computoraai.com/" className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary" />By Computora AI</a>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground" aria-label="Footer navigation">
          <a href="/#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="/#pricing" className="transition-colors hover:text-foreground">Pricing</a>
          <a href="/download.html" className="transition-colors hover:text-foreground">Install</a>
          <a href="/legal/terms/#licensing" className="transition-colors hover:text-foreground">Licensing</a>
          <a href="/legal/terms/" className="transition-colors hover:text-foreground">Terms &amp; License</a>
          <a href="/legal/privacy/" className="transition-colors hover:text-foreground">Privacy Policy</a>
          <a href="/legal/refunds/" className="transition-colors hover:text-foreground">Refund Policy</a>
          <button type="button" data-repairora-privacy-open className="transition-colors hover:text-foreground">Privacy Settings</button>
          <a href="/download.html#support" className="transition-colors hover:text-foreground">Support</a>
          <a href="https://migratora.computoraai.com/" className="transition-colors hover:text-foreground">Migratora</a>
          <a href="https://recoverora.computoraai.com/" className="transition-colors hover:text-foreground">Recoverora</a>
        </nav>
        <a href={`mailto:${site.supportEmail}`} data-analytics-event="contact_support_clicked" className="text-sm text-muted-foreground transition-colors hover:text-foreground">{site.supportEmail}</a>
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">Copyright {new Date().getFullYear()} Repairora. All rights reserved.</p>
    </div>
  </footer>
);
export default Footer;
