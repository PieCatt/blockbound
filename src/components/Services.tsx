import { Boxes, Download, Headphones, Package, Palette, Settings2, ShoppingBag } from "lucide-react";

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
  <section id="services" className="relative py-12 md:py-16">
    <div className="container">
      <div className="max-w-2xl mb-12 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-black mb-4">Neler <span className="gradient-text">sunuyoruz</span></h2>
        <p className="text-lg text-muted-foreground">Sunucunu kurmak ve büyütmek için ihtiyacın olan her şey tek bir yerde.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ icon: I, title, text }, i) => (
          <div key={title} className="group glass-card glow-border rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow mb-5 transition-transform duration-500 group-hover:rotate-6">
              <I className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-bold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 glass-card rounded-3xl p-8 md:p-10">
        <h3 className="text-2xl md:text-3xl font-black mb-8">Nasıl <span className="gradient-text">çalışır?</span></h3>
        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map(({ icon: I, title, text }, i) => (
            <li key={title} className="relative flex gap-4">
              <div className="relative h-12 w-12 shrink-0 rounded-full border border-primary/50 bg-secondary flex items-center justify-center">
                <I className="h-5 w-5 text-primary-glow" />
                <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-gradient-primary text-xs font-black text-primary-foreground flex items-center justify-center">{i + 1}</span>
              </div>
              <div>
                <div className="font-bold mb-1">{title}</div>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default Services;
