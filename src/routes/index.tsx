import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone, Mail, MapPin, ArrowRight, Building2, Home, Globe2, TreePine,
  Hammer, ClipboardList, Star, Check, ShieldCheck, Award, Users, Menu, X,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import furnishedImg from "@/assets/service-furnished.jpg";
import commercialImg from "@/assets/service-commercial.jpg";
import landImg from "@/assets/service-land.jpg";
import aboutImg from "@/assets/about.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mihro International Group — Premium Real Estate & Development" },
      { name: "description", content: "Trusted real estate, development, and property management across Pakistan and worldwide. Founded 2015 in Peshawar." },
      { property: "og:title", content: "Mihro International Group — Premium Real Estate" },
      { property: "og:description", content: "Luxury housing, commercial, and international property. Your trusted name is Mihro." },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Home, title: "Luxury Property Sales", desc: "Curated luxury homes and penthouses with white-glove transaction support.", img: furnishedImg },
  { icon: Building2, title: "Commercial Real Estate", desc: "Offices, retail, and mixed-use assets — buying, leasing, and management.", img: commercialImg },
  { icon: TreePine, title: "Land & New Development", desc: "Plots, leasing, and ground-up housing projects across Pakistan.", img: landImg },
  { icon: Globe2, title: "International Property", desc: "Cross-border buying, sales, and investment advisory worldwide.", img: null },
  { icon: Hammer, title: "New Construction", desc: "Turnkey construction, development, and project delivery.", img: null },
  { icon: ClipboardList, title: "Property Management", desc: "Full-service rentals, exchanges, and seller's agent services.", img: null },
];

const stats = [
  { value: "10+", label: "Years of Excellence" },
  { value: "500+", label: "Projects Delivered" },
  { value: "15+", label: "Service Categories" },
  { value: "5.0★", label: "Client Rating" },
];

const testimonials = [
  { quote: "The firm in the real estate world.", author: "Verified Google Review", role: "Client, Peshawar" },
  { quote: "Mihro delivered exactly what was promised — on time, on budget, and with complete transparency throughout.", author: "Investor", role: "Commercial Project" },
  { quote: "From land acquisition to handover, their team handled every detail with professionalism that's rare in this industry.", author: "Homeowner", role: "Luxury Residence" },
];

function Index() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container-prose flex h-20 items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-navy text-gold font-display font-bold">M</div>
            <div className={`font-display text-lg font-semibold transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
              Mihro <span className="text-gold">International</span>
            </div>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${scrolled ? "text-foreground" : "text-white/90"}`}
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-gold transition hover:brightness-110"
            >
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
          <button
            onClick={() => setNavOpen(!navOpen)}
            className={`md:hidden ${scrolled ? "text-foreground" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {navOpen ? <X /> : <Menu />}
          </button>
        </div>
        {navOpen && (
          <div className="border-t border-border bg-background md:hidden">
            <div className="container-prose flex flex-col gap-4 py-6">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setNavOpen(false)} className="text-base font-medium text-foreground">
                  {n.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setNavOpen(false)} className="rounded-md bg-gold px-5 py-3 text-center text-sm font-semibold text-navy-deep">
                Book a Consultation
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
        <img
          src={heroImg}
          alt="Luxury high-rise tower at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="container-prose flex min-h-[100svh] flex-col justify-center pt-32 pb-20">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Established 2015 · Peshawar, Pakistan
            </div>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Your Trusted Name in <span className="text-gold">Real Estate</span> — Worldwide.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
              Mihro International Group is a diversified enterprise delivering luxury housing, commercial assets, and international property across Pakistan and the world.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-4 text-base font-semibold text-navy-deep shadow-gold transition hover:brightness-110"
              >
                Start Your Investment <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/80">
              <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-gold" /> 10+ years of trust</div>
              <div className="flex items-center gap-2"><Award className="h-5 w-5 text-gold" /> 5.0 ★ rated firm</div>
              <div className="flex items-center gap-2"><Users className="h-5 w-5 text-gold" /> Hundreds of happy clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-navy text-white">
        <div className="container-prose grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-gold sm:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs font-medium uppercase tracking-widest text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 sm:py-32">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold">What We Do</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">A complete real estate partner</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              From luxury residences to international transactions, we cover every dimension of property — with the same standard of care.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.title}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
                >
                  {s.img && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={s.img}
                        alt={s.title}
                        loading="lazy"
                        width={1024}
                        height={768}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-gold-soft text-navy">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <a href="#contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-secondary py-24 sm:py-32">
        <div className="container-prose grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img
              src={aboutImg}
              alt="Mihro International leadership"
              loading="lazy"
              width={1024}
              height={1280}
              className="relative z-10 rounded-xl shadow-elegant"
            />
            <div className="absolute -bottom-6 -right-6 hidden h-full w-full rounded-xl border-2 border-gold sm:block" />
            <div className="absolute -bottom-8 -left-8 z-20 rounded-xl bg-navy p-6 text-white shadow-elegant sm:p-8">
              <div className="font-display text-4xl font-bold text-gold">10+</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/70">Years Building Trust</div>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-gold">About Mihro</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">A diversified enterprise built on integrity.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Founded in 2015, Mihro International Group of Companies is a diversified enterprise headquartered in Peshawar, Pakistan. We have completed multiple housing and commercial projects throughout Pakistan — and now serve clients worldwide.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Your trusted name is <span className="font-semibold text-foreground">Mihro</span>.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Headquartered in Peshawar, operating globally",
                "Proven delivery across housing & commercial",
                "End-to-end project management",
                "Transparent, client-first approach",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-10 inline-flex items-center gap-2 rounded-md bg-navy px-7 py-4 text-base font-semibold text-white transition hover:bg-navy-deep"
            >
              Speak With Our Team <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 sm:py-32">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-gold">Client Reviews</div>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Trusted by clients who matter.</h2>
            <div className="mt-6 flex items-center justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-gold text-gold" />
              ))}
              <span className="ml-2 font-semibold">5.0 on Google</span>
            </div>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-8 shadow-sm transition hover:shadow-elegant"
              >
                <div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-display text-xl leading-snug">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <div className="font-semibold">{t.author}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + CONTACT */}
      <section id="contact" className="relative isolate overflow-hidden bg-navy-deep py-24 text-white sm:py-32">
        <div className="absolute inset-0 -z-10 opacity-20">
          <img src={heroImg} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-deep via-navy-deep/95 to-navy" />
        <div className="container-prose grid gap-16 lg:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-gold">Get In Touch</div>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Let's build your next <span className="text-gold">opportunity</span> together.
            </h2>
            <p className="mt-6 max-w-lg text-lg text-white/80">
              Whether you're buying, selling, leasing, or developing — our team is ready to help. Reach out today and a Mihro advisor will respond within 24 hours.
            </p>
            <div className="mt-10 space-y-5">
              <a href="tel:+923000112484" className="flex items-start gap-4 group">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold/15 text-gold transition group-hover:bg-gold group-hover:text-navy-deep">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-white/60">Call us — open 24 hours</div>
                  <div className="mt-1 font-semibold">+92 300 0112484</div>
                </div>
              </a>
              <a href="mailto:tufailahmad.s2smark@gmail.com" className="flex items-start gap-4 group">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold/15 text-gold transition group-hover:bg-gold group-hover:text-navy-deep">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-white/60">Email</div>
                  <div className="mt-1 break-all font-semibold">tufailahmad.s2smark@gmail.com</div>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold/15 text-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-white/60">Office</div>
                  <div className="mt-1 font-semibold">J29 Nasar Bagh Road, Canal Town</div>
                  <div className="text-sm text-white/70">Peshawar, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); alert("Thanks — our team will be in touch within 24 hours."); }}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-10"
          >
            <h3 className="font-display text-2xl font-semibold">Request a Free Consultation</h3>
            <p className="mt-2 text-sm text-white/70">No obligation. One of our advisors will contact you shortly.</p>
            <div className="mt-6 grid gap-4">
              <div>
                <label className="text-xs font-medium uppercase tracking-widest text-white/70">Full Name</label>
                <input required className="mt-2 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none" placeholder="Your name" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium uppercase tracking-widest text-white/70">Email</label>
                  <input required type="email" className="mt-2 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-widest text-white/70">Phone</label>
                  <input className="mt-2 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none" placeholder="+92 ..." />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-widest text-white/70">How can we help?</label>
                <textarea rows={4} className="mt-2 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none" placeholder="Tell us about your project or investment goal..." />
              </div>
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-4 text-base font-semibold text-navy-deep shadow-gold transition hover:brightness-110">
                Send Request <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-navy-deep py-10 text-white/70">
        <div className="container-prose grid gap-6 sm:flex sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-gold font-display font-bold text-navy-deep">M</div>
            <div>
              <div className="font-display font-semibold text-white">Mihro International Group</div>
              <div className="text-xs">© {new Date().getFullYear()} All rights reserved.</div>
            </div>
          </div>
          <div className="text-xs">Real Estate · Development · Property Management</div>
        </div>
      </footer>
    </div>
  );
}
