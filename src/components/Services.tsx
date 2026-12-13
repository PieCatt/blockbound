import { ArrowUpRight, Boxes, Download, Headphones, Package, Palette, Settings2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { icon: Boxes, title: "Pluginler", text: "Sunucunu güçlendiren, kullanıma hazır eklentiler." },
  { icon: Package, title: "Eklenti Paketleri", text: "Birlikte çalışacak şekilde hazırlanmış paket setleri." },
  { icon: Settings2, title: "Konfigürasyon", text: "Sunucunun performansı için optimize edilmiş ayarlar." },
  { icon: Palette, title: "Özel Tasarım", text: "Sunucunu eşsiz kılan görsel içerikler ve tasarımlar." },
];
const steps = [
  { icon: ShoppingBag, title: "Ürünü seç", text: "Mağazadan ihtiyacına uygun ürünü bul." },
  { icon: Headphones, title: "Discord'dan satın al", text: "Satın alma işlemini Discord sunucumuz üzerinden tamamla." },
  { icon: Download, title: "Kur ve başla", text: "Wiki rehberleriyle sunucuna kur, hemen kullan." },
];
const Services = () => (
  <section id="services" className="relative py-16 md:py-24 border-y border-border/60 bg-card/40">
    <div className="container">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl"><h2 className="text-3xl md:text-5xl font-black mb-4">Sunucunun her detayında.</h2><p className="text-lg text-muted-foreground">Sunucunu kurmak ve büyütmek için kapsamlı çözümler.</p></div>
        <Button variant="link" asChild className="self-start md:self-auto px-0 text-primary-glow"><a href="/products">Mağazayı incele <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-border/60">
        {services.map(({ icon: I, title, text }, i) => (
          <div key={title} className="py-8 pr-6 border-b border-border/60 lg:border-b-0 lg:pl-6 lg:first:pl-0 lg:border-r lg:last:border-r-0">
            <div className="flex items-center justify-between mb-7"><I className="h-6 w-6 text-primary-glow" /><span className="text-xs font-mono text-muted-foreground">0{i + 1}</span></div>
            <h3 className="text-lg font-bold mb-3">{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 md:mt-16 pt-10 border-t border-border/60 grid lg:grid-cols-[1fr_2fr] gap-8">
        <h3 className="text-2xl font-bold">Fikirden sunucuya.<br /><span className="text-muted-foreground">Üç adımda.</span></h3>
        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map(({ icon: I, title, text }, i) => (
            <li key={title}><div className="flex items-center gap-3 mb-4 text-primary-glow"><span className="text-xs font-mono">0{i + 1}</span><I className="h-5 w-5" /></div><h4 className="font-bold mb-2">{title}</h4><p className="text-sm text-muted-foreground leading-relaxed">{text}</p></li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
export default Services;
