import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CtaBanner = () => (
  <section className="relative py-16 md:py-24 border-y border-border bg-secondary/40">
    <div className="container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div className="max-w-3xl"><h2 className="text-3xl md:text-5xl font-black mb-5">Bir sonraki büyük dünya,<br /><span className="text-primary-glow">seninki olsun.</span></h2><p className="text-lg text-muted-foreground">Sunucuna uygun ürünleri keşfet. Birlikte inşa edelim.</p></div>
      <Button variant="hero" size="lg" asChild className="self-start lg:shrink-0"><a href="/products">Mağazaya Git <ArrowRight className="ml-3 h-5 w-5" /></a></Button>
    </div>
  </section>
);
export default CtaBanner;
