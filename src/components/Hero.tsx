import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight, BookOpen } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { WIKI_URL } from "@/lib/links";

const Hero = () => (
  <section id="home" className="home-hero relative isolate overflow-hidden">
    <img src={heroBg} alt="Minecraft dünyasında yüzen adalar" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} fetchPriority="high" />
    <div className="home-hero-shade absolute inset-0" />
    <div className="container relative z-10 pt-32 pb-10 md:pt-40 md:pb-12">
      <div className="max-w-3xl motion-safe:animate-fade-in-up">
        <div className="flex items-center gap-3 mb-7 text-xs font-semibold uppercase tracking-widest text-primary-glow">
          <span className="h-px w-8 bg-primary-glow" /> Minecraft sunucuları için
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] mb-6">Blockbound<br /><span className="text-primary-glow">Studios.</span></h1>
        <p className="text-xl md:text-2xl font-semibold mb-4">Sunucunu kur. Kendi dünyanı inşa et.</p>
        <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8">
          Sunucunu kurmak hiç bu kadar kolay olmamıştı. Pluginler, paketler ve konfigürasyonlar, hepsi hazır ve sadece bir tık uzakta.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="hero" size="lg" asChild className="discover-btn group/btn relative overflow-hidden">
            <a href="#products"><span className="relative z-10 inline-flex items-center">Ürünleri Keşfet <ArrowRight className="ml-3 transition-transform group-hover/btn:translate-x-1" /></span><span className="discover-btn-shine" aria-hidden="true" /></a>
          </Button>
          <Button variant="outline" size="lg" asChild><a href="#blog">Blog'u Oku</a></Button>
          <Button variant="ghost" size="lg" asChild><a href={WIKI_URL} target="_blank" rel="noopener noreferrer"><BookOpen className="mr-2 h-4 w-4" /> Wiki</a></Button>
        </div>
      </div>
      <div className="mt-12 md:mt-16 flex items-end justify-between gap-6 border-t border-foreground/15 pt-6">
        <dl className="grid grid-cols-3 gap-5 sm:gap-12">
          {[{ n: "10K+", l: "Mutlu Oyuncu" }, { n: "5+", l: "Eşsiz Ürün" }, { n: "4.9★", l: "Müşteri Puanı" }].map((s) => (
            <div key={s.l}><dt className="text-xs text-muted-foreground mb-2">{s.l}</dt><dd className="text-2xl sm:text-3xl font-bold">{s.n}</dd></div>
          ))}
        </dl>
        <a href="#about" aria-label="Hakkımızda bölümüne git" className="hidden sm:flex h-11 w-11 items-center justify-center border border-foreground/25 rounded-full text-foreground hover:bg-secondary transition-colors"><ArrowDown className="h-5 w-5" /></a>
      </div>
    </div>
  </section>
);
export default Hero;
