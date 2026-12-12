import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import { DISCORD_URL } from "@/lib/links";

const CtaBanner = () => (
  <section className="relative py-12 md:py-16">
    <div className="container">
      <div className="relative overflow-hidden rounded-3xl glass-card glow-border p-10 md:p-14 text-center">
        <div className="absolute inset-0 pixel-grid opacity-30" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[36rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Sunucunu <span className="gradient-text">bir üst seviyeye</span> taşı</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">Hazır ürünlerimizi incele ya da sorularını Discord sunucumuzda ekibimize sor.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="xl" asChild><a href="/products">Mağazaya Git <ArrowRight className="ml-2" /></a></Button>
            <Button variant="outline" size="xl" asChild>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-5 w-5" /> Discord'a Katıl</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CtaBanner;
