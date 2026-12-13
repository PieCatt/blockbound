import { ArrowUpRight, Github, Instagram, Twitter, Youtube } from "lucide-react";

const socials = [
  { name: "Instagram", icon: Instagram, handle: "@blockbound", href: "#", color: "from-pink-500 to-purple-500" },
  { name: "YouTube", icon: Youtube, handle: "/blockboundstudios", href: "#", color: "from-red-500 to-orange-500" },
  { name: "Twitter", icon: Twitter, handle: "@blockbound", href: "#", color: "from-sky-500 to-blue-500" },
  { name: "GitHub", icon: Github, handle: "/blockbound", href: "#", color: "from-zinc-400 to-zinc-600" },
];

const Social = () => {
  return (
    <section id="social" className="relative py-12 md:py-16">
      <div className="container">
        <div className="max-w-2xl mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Bize <span className="gradient-text">katıl</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Yeni ürünler, içerikler ve canlı yayınlar için sosyal kanallarımızı takip et.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <a
              key={s.name}
              href={s.href}
              className="group border-t border-border py-6 flex items-center gap-4 transition-colors hover:border-primary motion-safe:animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div
                className="h-10 w-10 shrink-0 rounded-lg bg-secondary flex items-center justify-center text-primary-glow"
              >
                <s.icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 ml-auto shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              <div>
                <div className="font-bold text-lg">{s.name}</div>
                <div className="text-sm text-muted-foreground">{s.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Social;
