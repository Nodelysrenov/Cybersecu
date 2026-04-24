import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Phone, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { getBranchBySlug } from "@/data/branches";
import ContactForm from "@/components/ContactForm";

const BranchPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const branch = getBranchBySlug(slug || "");

  if (!branch) return <Navigate to="/404" replace />;

  const Icon = branch.icon;

  return (
    <Layout>
      <Helmet>
        <title>{branch.seoTitle}</title>
        <meta name="description" content={branch.seoDescription} />
      </Helmet>

      {/* Hero */}
      <section className="py-16" style={{ backgroundColor: `${branch.hex}10` }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <Icon className="w-10 h-10" style={{ color: branch.hex }} />
            <h1 className="text-3xl md:text-4xl" style={{ color: branch.hex }}>{branch.name}</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mb-6">{branch.shortDescription}</p>
          <Link to="/contact" className="inline-block bg-accent text-accent-foreground font-semibold px-6 py-3 rounded hover:opacity-90 transition-opacity">
            Demander un devis gratuit
          </Link>
        </div>
      </section>

      {/* Description */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-lg leading-relaxed">{branch.longDescription}</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="mb-10">Nos services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {branch.services.map((s) => (
              <div key={s.title} className="bg-card p-6 rounded border border-border" style={{ borderLeftWidth: "3px", borderLeftColor: branch.hex }}>
                <h3 className="text-base font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal mention */}
      {branch.legalMention && (
        <section className="py-10">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-muted p-6 rounded text-sm text-muted-foreground leading-relaxed">
              {branch.legalMention}
            </div>
          </div>
        </section>
      )}

      {/* Contact form */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="mb-8 text-center">Contactez {branch.name}</h2>
          <ContactForm preselectedBranch={branch.name} />
        </div>
      </section>

      {/* Coordinates */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-accent" />
            <span className="text-sm">{branch.address}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Phone className="w-5 h-5 text-accent" />
            <a href="tel:0493070912" className="text-sm font-semibold">{branch.phone}</a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BranchPage;
