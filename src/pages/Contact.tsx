import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/ContactForm";

const Contact = () => (
  <Layout>
    <Helmet>
      <title>Contact — Groupe Nodelys</title>
      <meta name="description" content="Contactez le Groupe Nodelys pour un devis gratuit. Deux agences : Saint-Laurent-du-Var et Le Cannet." />
    </Helmet>

    <section className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-center mb-4">Contactez-nous</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">
          Remplissez le formulaire ci-dessous et nous vous répondrons sous 24h. Devis gratuit et sans engagement.
        </p>
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </section>

    {/* Agencies */}
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card p-8 rounded border border-border">
            <h3 className="font-bold mb-4">Saint-Laurent-du-Var</h3>
            <p className="text-sm text-muted-foreground mb-2">42 Route des Vespins, 06700 Saint-Laurent-du-Var</p>
            <p className="text-sm text-muted-foreground mb-2">Lun–Ven 9h00–12h30 / 14h00–18h00</p>
            <p className="text-sm font-semibold">Tél : 04 93 07 09 12</p>
            <div className="mt-4">
              <iframe
                title="Agence Saint-Laurent-du-Var"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.5!2d7.1647!3d43.6635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM5JzQ4LjYiTiA3wrAwOSc1My4xIkU!5e0!3m2!1sfr!2sfr!4v1"
                width="100%" height="200" style={{ border: 0, borderRadius: 4 }} loading="lazy"
              />
            </div>
          </div>
          <div className="bg-card p-8 rounded border border-border">
            <h3 className="font-bold mb-4">Le Cannet (Canéopole)</h3>
            <p className="text-sm text-muted-foreground mb-2">11 Chemin de l'Industrie, 06110 Le Cannet</p>
            <p className="text-sm text-muted-foreground mb-2">Horaires à préciser</p>
            <p className="text-sm font-semibold">Tél : 04 93 07 09 12</p>
            <div className="mt-4">
              <iframe
                title="Agence Le Cannet"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.5!2d6.9647!3d43.5635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDMzJzQ4LjYiTiA2wrA1Nyc1My4xIkU!5e0!3m2!1sfr!2sfr!4v1"
                width="100%" height="200" style={{ border: 0, borderRadius: 4 }} loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
