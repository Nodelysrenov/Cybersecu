import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";

const articles = [
  { slug: "facture-electronique-2026", cat: "Comptabilité", catColor: "#2d6a4f", title: "Facture électronique 2026 : ce qui change pour votre entreprise", date: "15 mars 2026", excerpt: "L'obligation de facturation électronique entre en vigueur. Découvrez les étapes pour vous mettre en conformité." },
  { slug: "tendances-carrelage-2026", cat: "Bâtiment", catColor: "#c17f24", title: "Tendances carrelage 2026 : les revêtements qui font la différence", date: "10 mars 2026", excerpt: "Grands formats, effets naturels, pose décalée : les tendances qui transforment vos espaces." },
  { slug: "taux-immobiliers-printemps", cat: "Financement", catColor: "#1a56a0", title: "Taux immobiliers : les opportunités du printemps 2026", date: "5 mars 2026", excerpt: "Les taux repartent à la baisse. Le moment idéal pour concrétiser votre projet immobilier." },
];

const Blog = () => (
  <Layout>
    <Helmet>
      <title>Blog — Groupe Nodelys</title>
      <meta name="description" content="Actualités et conseils du Groupe Nodelys : comptabilité, bâtiment, financement, assurance, sécurité." />
    </Helmet>
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-center mb-12">Blog & Actualités</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {articles.map((a) => (
            <Link key={a.slug} to={`/blog/${a.slug}`} className="bg-card border border-border rounded overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <div className="h-48 bg-muted" />
              <div className="p-6">
                <span className="inline-block text-xs font-semibold px-2 py-1 rounded mb-3" style={{ backgroundColor: `${a.catColor}15`, color: a.catColor }}>{a.cat}</span>
                <h3 className="text-base font-bold mb-2">{a.title}</h3>
                <p className="text-xs text-muted-foreground mb-1">{a.date}</p>
                <p className="text-sm text-muted-foreground mb-3">{a.excerpt}</p>
                <span className="text-sm font-semibold text-accent">Lire →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
