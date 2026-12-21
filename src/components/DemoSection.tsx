import { ArrowRight } from "lucide-react";

const DemoSection = () => (
  <section id="demo" className="border-y border-border/60 py-14 md:py-20">
    <div className="container">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">Review temporary files before cleanup</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">Preview eligible files in an authorized folder, select the items to quarantine and confirm your choice.</p>
      </div>
      <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-border bg-card p-6 md:mt-10">
        <h3 className="text-lg font-semibold text-foreground">Cleanup eligibility</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Repairora previews single-link .tmp, .temp and .tempfile files last modified at least seven days ago. The temporary and quarantine folders must be separate, existing folders on the same fixed local NTFS volume. Junctions, symbolic links and redirected drive letters are excluded.</p>
      </div>
      <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-6 text-muted-foreground">Quarantine retains files on the same volume and does not release their allocated storage. Recovery requires the retained payload and receipt and an available original destination. A separate, explicitly approved purge is permanent.</p>
      <div className="mt-6 flex justify-center">
        <a href="/#pricing" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto">Get Repairora <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);
export default DemoSection;
