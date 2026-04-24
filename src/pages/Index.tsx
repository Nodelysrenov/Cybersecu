import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Users, Award, MapPin, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { branches } from "@/data/branches";
import heroBg from "@/assets/hero-bg.jpg";
import { useEffect, useRef, useState } from "react";

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.max(1, Math.floor(target / 40));
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref} className="text-4xl md:text-5xl font-bold text-accent">{count}{suffix}</div>;
};

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>Groupe Nodelys — Un groupe, toutes vos solutions</title>
        <meta name="description" content="Domiciliation, comptabilité, audit, bâtiment, courtage, sécurité — le Groupe Nodelys vous accompagne à chaque étape de votre activité en Alpes-Maritimes." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[600px] flex items-center" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-primary/[0.55]" />
        <div className="container mx-auto px-4 relative z-10 py-20">
          <h1 className="text-primary-foreground mb-6 max-w-3xl">Un groupe, toutes vos solutions</h1>
          <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            Domiciliation, comptabilité, audit, bâtiment, courtage, sécurité — le Groupe Nodelys vous accompagne à chaque étape de votre activité.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#branches" className="inline-block bg-accent text-accent-foreground font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity duration-200">
              Découvrir nos branches
            </a>
            <Link to="/contact" className="inline-block border-2 border-primary-foreground text-primary-foreground font-semibold px-6 py-3 rounded hover:bg-primary-foreground/10 transition-colors duration-200">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section id="branches" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-4">Nos 7 branches</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Un écosystème de compétences complémentaires pour répondre à tous vos besoins professionnels.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {branches.map((b) => {
              const Icon = b.icon;
              return (
                <Link
                  key={b.id}
                  to={`/branches/${b.slug}`}
                  className="bg-card p-6 rounded border border-border hover:shadow-lg transition-all duration-200 group"
                  style={{ borderLeftWidth: "3px", borderLeftColor: b.hex }}
                >
                  <Icon className="w-6 h-6 mb-3" style={{ color: b.hex }} />
                  <h3 className="text-base font-bold mb-2">{b.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{b.shortDescription}</p>
                  <span className="text-sm font-semibold" style={{ color: b.hex }}>
                    En savoir plus →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Nodelys */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Pourquoi le Groupe Nodelys</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Interlocuteur unique", text: "Un seul groupe pour tous vos besoins professionnels" },
              { icon: Award, title: "Professionnels certifiés", text: "OEC, CNCC, ORIAS, DGAC selon les branches" },
              { icon: MapPin, title: "Proximité locale", text: "Alpes-Maritimes et Var, deux agences disponibles" },
              { icon: Clock, title: "Réactivité 24h", text: "Prise en charge rapide, devis gratuit sous 24h" },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Figures */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <CountUp target={25} suffix="+" />
              <p className="text-sm text-muted-foreground mt-2">ans d'expertise</p>
            </div>
            <div>
              <CountUp target={2} />
              <p className="text-sm text-muted-foreground mt-2">agences Côte d'Azur</p>
            </div>
            <div>
              <CountUp target={7} />
              <p className="text-sm text-muted-foreground mt-2">expertises complémentaires</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent">04 93 07 09 12</div>
              <p className="text-sm text-muted-foreground mt-2">disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Actualités</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { cat: "Comptabilité", title: "Facture électronique 2026 : ce qui change pour votre entreprise", date: "15 mars 2026" },
              { cat: "Bâtiment", title: "Tendances carrelage 2026 : les revêtements qui font la différence", date: "10 mars 2026" },
              { cat: "Financement", title: "Taux immobiliers : les opportunités du printemps 2026", date: "5 mars 2026" },
            ].map((a) => (
              <div key={a.title} className="bg-card border border-border rounded overflow-hidden group hover:shadow-lg transition-shadow duration-200">
                <div className="h-48 bg-muted" />
                <div className="p-6">
                  <span className="inline-block text-xs font-semibold bg-accent/10 text-accent px-2 py-1 rounded mb-3">{a.cat}</span>
                  <h3 className="text-base font-bold mb-2">{a.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{a.date}</p>
                  <span className="text-sm font-semibold text-accent">Lire →</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/blog" className="inline-block border-2 border-primary text-primary font-semibold px-6 py-3 rounded hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
              Voir toutes les actualités
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-primary-foreground mb-4">Un projet ? Une question ?</h2>
          <p className="text-primary-foreground/80 mb-2 text-lg">Répondons-vous sous 24h.</p>
          <p className="text-primary-foreground/60 mb-8 text-sm">Devis gratuit et sans engagement</p>
          <Link to="/contact" className="inline-block bg-accent text-accent-foreground font-semibold px-8 py-3 rounded hover:opacity-90 transition-opacity duration-200">
            Prendre contact
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
