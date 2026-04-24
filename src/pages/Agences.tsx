import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Agences = () => (
  <Layout>
    <Helmet>
      <title>Nos agences — Groupe Nodelys</title>
      <meta name="description" content="Deux agences Nodelys en Côte d'Azur : Saint-Laurent-du-Var et Le Cannet (Canéopole)." />
    </Helmet>
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-center mb-12">Nos agences</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { name: "Saint-Laurent-du-Var", addr: "42 Route des Vespins, 06700 Saint-Laurent-du-Var", hours: "Lun–Ven 9h00–12h30 / 14h00–18h00" },
            { name: "Le Cannet (Canéopole)", addr: "11 Chemin de l'Industrie, 06110 Le Cannet", hours: "Horaires à préciser" },
          ].map((a) => (
            <div key={a.name} className="bg-card p-8 rounded border border-border">
              <h3 className="font-bold mb-4">{a.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{a.addr}</p>
              <p className="text-sm text-muted-foreground mb-2">{a.hours}</p>
              <p className="text-sm font-semibold mb-4">Tél : 04 93 07 09 12</p>
              <iframe
                title={`Agence ${a.name}`}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.5!2d7.0!3d43.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sfr!2sfr!4v1"
                width="100%" height="250" style={{ border: 0, borderRadius: 4 }} loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Agences;
