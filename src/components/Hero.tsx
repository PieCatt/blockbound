import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Boxes, Package, Settings2, Sparkles, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { WIKI_URL } from "@/lib/links";

const stats = [
  { n: "10K+", l: "Mutlu Oyuncu" },
  { n: "5+", l: "Eşsiz Ürün" },
  { n: "4.9★", l: "Müşteri Puanı" },
];

const showcase = [
  { icon: Boxes, title: "Pluginler", text: "Sunucuna hazır eklentiler" },
  { icon: Package, title: "Paketler", text: "Tek tıkla kurulan setler" },
  { icon: Settings2, title: "Konfigürasyonlar", text: "Optimize ayar dosyaları" },
];

const Hero = () => (
  <section id="home" className="relative min-h-[88vh] flex items-center overflow-hidden pt-28 pb-16">
    <div className="absolute inset-0 -z-10">
      <img src={heroBg} alt="" className="w-full h-full object-cover opacity-50" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/75 to-background" />
      <div className="absolute inset-0 pixel-grid opacity-30" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent-purple/20 blur-3xl" />
    </div>

    <div className="container relative z-10 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
      <div className="animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-card text-sm">
          <Sparkles className="h-4 w-4 text-primary-glow" />
          <span className="text-muted-foreground">Yeni sezon ürünleri yayında</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
          Minecraft <br />evrenini <span className="gradient-text text-glow">inşa et</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
          Sunucunu kurmak hiç bu kadar kolay olmamıştı. Pluginler, paketler ve konfigürasyonlar, hepsi hazır ve sadece bir tık uzakta.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button variant="hero" size="xl" asChild className="discover-btn group/btn relative overflow-hidden">
            <a href="#products">
              <span className="relative z-10 inline-flex items-center">
                Ürünleri Keşfet
                <ArrowRight className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </span>
              <span className="discover-btn-shine" aria-hidden="true" />
            </a>
          </Button>
          <Button variant="outline" size="xl" asChild><a href="#blog">Blog'u Oku</a></Button>
          <Button variant="outline" size="xl" asChild>
            <a href={WIKI_URL} target="_blank" rel="noopener noreferrer"><BookOpen className="mr-2 h-5 w-5" /> Wiki</a>
          </Button>
        </div>
        <dl className="mt-14 grid grid-cols-3 max-w-lg divide-x divide-border/50 glass-card rounded-2xl">
          {stats.map((s) => (
            <div key={s.l} className="px-5 py-4">
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-2xl md:text-3xl font-black gradient-text">{s.n}</dd>
              <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative hidden lg:block animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-[3rem]" />
        <div className="relative glass-card glow-border rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-accent-cyan/70" />
              <span className="h-3 w-3 rounded-full bg-primary/70" />
            </div>
            <span className="text-xs text-muted-foreground font-mono">blockbound://sunucu-kurulumu</span>
          </div>
          {showcase.map(({ icon: I, title, text }, i) => (
            <div key={title} className="flex items-center gap-4 rounded-2xl bg-secondary/50 border border-border/40 p-4 animate-fade-in-up" style={{ animationDelay: `${400 + i * 150}ms` }}>
              <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <I className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <div className="font-bold">{title}</div>
                <div className="text-sm text-muted-foreground">{text}</div>
              </div>
              <span className="text-xs font-semibold text-primary-glow">Hazır</span>
            </div>
          ))}
          <div className="flex items-center gap-3 pt-2 text-sm text-muted-foreground">
            <div className="flex text-primary-glow">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            Oyuncular tarafından 4.9 puan
          </div>
        </div>
        <div className="absolute -top-6 -right-4 w-16 h-16 bg-gradient-primary rounded-2xl shadow-glow animate-float-slow" />
        <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-accent-purple/80 rounded-xl shadow-purple animate-float" />
      </div>
    </div>
  </section>
);

export default Hero;
