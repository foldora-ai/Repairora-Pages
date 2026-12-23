import { Check, CreditCard, Mail, ShieldCheck } from "lucide-react";
import { checkoutUrl, product, site } from "@/config/product";

const included = [
  "Repairora desktop app for Windows x64",
  "System and process diagnostics",
  "Disk usage and duplicate-file analysis",
  "Startup inventory and supported shortcut management",
  "Reviewed temporary-file quarantine and recovery",
];

const PricingSection = () => {
  const gumroadCheckout = checkoutUrl("homepage", "pricing-card");
  return (
    <section id="pricing" className="section-padding border-t border-border">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">Simple <span className="text-gradient">pricing</span></h2>
          <p className="mt-4 text-muted-foreground md:text-lg">One-time purchase. No subscription.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-xl border border-primary/30 bg-card p-8">
            <div className="text-sm font-semibold uppercase tracking-wide text-primary-readable">{product.price.label}</div>
            <div className="mt-4 flex items-end gap-2"><span className="text-5xl font-extrabold text-foreground">{product.price.display}</span></div>
            <p className="mt-3 text-sm text-muted-foreground">Pay once for your Repairora license.</p>
            <div className="mt-8 flex flex-col gap-3">
              {gumroadCheckout ? (
                <a href={gumroadCheckout} target="_blank" rel="noopener noreferrer" data-analytics-event="checkout_link_clicked" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"><CreditCard className="h-5 w-5" /> Buy via Gumroad — {product.price.display}</a>
              ) : (
                <button type="button" disabled className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-primary px-6 py-3 text-base font-semibold text-primary-foreground opacity-60 cursor-not-allowed"><CreditCard className="h-5 w-5" /> Checkout closed</button>
              )}
              <a href="/download.html" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border px-6 py-3 text-base font-semibold text-foreground hover:border-primary/50">Windows download &amp; installation</a>
            </div>
            <div className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p>{gumroadCheckout ? "Complete your purchase on Gumroad. Computora support delivers your license key manually by email after payment verification; delivery is not instant." : "Purchases are currently unavailable. Review the system requirements and license terms before purchase."}</p>
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">After payment, use the download and license instructions supplied with your purchase.</p>
            <p className="mt-3 text-center text-xs text-muted-foreground"><a href="/legal/terms/#licensing" className="underline underline-offset-4">Licensing</a> · <a href="/legal/refunds/" className="underline underline-offset-4">Refund policy</a></p>
          </div>
          <div className="grid gap-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold text-foreground">What buyers receive</h3>
              <ul className="mt-4 space-y-3">{included.map((item) => <li key={item} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground">Supported systems</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{product.platforms.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
                <a href="/download.html#requirements" className="mt-3 inline-block text-sm text-primary-readable underline">Full system requirements</a>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground">After purchase</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                  <li>{gumroadCheckout ? "Complete your one-time purchase on Gumroad and check your receipt and separate license email." : "Complete checkout when purchase becomes available."}</li>
                  <li>Download and install Repairora on a supported Windows PC.</li>
                  <li>Enter your emailed license key in License, select Activate license and verify online.</li>
                </ol>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground">Support and purchase issues</h3>
              <p className="mt-2 text-sm text-muted-foreground">Need installation help or have a checkout question? Contact Computora support.</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row"><a href={`mailto:${site.supportEmail}`} data-analytics-event="contact_support_clicked" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"><Mail className="h-4 w-4" /> Contact support</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PricingSection;
