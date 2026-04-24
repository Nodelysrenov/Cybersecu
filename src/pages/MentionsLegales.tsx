import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const MentionsLegales = () => (
  <Layout>
    <Helmet>
      <title>Mentions légales — Groupe Nodelys</title>
    </Helmet>
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-3xl prose prose-sm">
        <h1>Mentions légales</h1>

        <h2>Nodelys</h2>
        <p>42 Route des Vespins, 06700 Saint-Laurent-du-Var<br/>11 Chemin de l'Industrie, 06110 Le Cannet<br/>Tél : 04 93 07 09 12</p>

        <h2>Art'compta</h2>
        <p>Art'compta — SAS au capital de 7 622 € — SIREN 424 771 848 — RCS Cannes<br/>
        11 Chemin de l'Industrie, Bât. A, 3e étage, 06110 Le Cannet<br/>
        Président : Florent RUDEAU<br/>
        Inscrite au tableau de l'Ordre des Experts-Comptables, Conseil Régional PACA (Marseille).<br/>
        NAF : 6920Z</p>

        <h2>Nodelys Audit (Var Audit)</h2>
        <p>Var Audit — Nom commercial : Nodelys Audit — SAS au capital de 16 000 €<br/>
        SIREN 484 841 192 — RCS Cannes<br/>
        11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet<br/>
        Président : Florent RUDEAU<br/>
        Inscrite sur la liste des Commissaires aux Comptes près la Cour d'appel d'Aix-en-Provence<br/>
        Membre de la CNCC et de la CRCC d'Aix-en-Provence.<br/>
        NAF : 6920Z</p>

        <h2>Nodelys Bâtiment (Modafl)</h2>
        <p>Modafl — Nom commercial : Nodelys Bâtiment — SARL au capital de 100 €<br/>
        SIREN 934 860 099 — RCS Cannes<br/>
        11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet<br/>
        Gérants : Moez KHALFAOUI et Alexandre TLIDJANE<br/>
        Activité artisanale réglementée — NAF 4333Z<br/>
        Zone d'intervention : Alpes-Maritimes (06) et Var Est (83)</p>

        <h2>Nodelys Invest</h2>
        <p>Nodelys Invest — Intermédiaire en Opérations de Banque et en Services de Paiement (IOBSP)<br/>
        Immatriculé à l'ORIAS sous le n° <strong>21000474</strong> — <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">www.orias.fr</a><br/>
        11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet<br/>
        Activité soumise au contrôle de l'Autorité de Contrôle Prudentiel et de Résolution (ACPR)<br/>
        4 Place de Budapest, CS 92459, 75436 Paris Cedex 09.</p>

        <h2>Nodelys Assurance</h2>
        <p>Nodelys Assurance — Courtier en assurance<br/>
        Immatriculé à l'ORIAS sous le n° <strong>26003739</strong> — <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">www.orias.fr</a><br/>
        11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet<br/>
        Activité soumise au contrôle de l'ACPR<br/>
        Garantie financière et RC professionnelle conformes aux articles L. 512-6 et L. 512-7 du Code des assurances.</p>

        <h2>Cyber Secu</h2>
        <p>Cyber Secu — Télépilote certifié DGAC<br/>
        11 Chemin de l'Industrie, Nodelys, 06110 Le Cannet<br/>
        Opérations réalisées conformément à la réglementation européenne EASA (UAS) et à l'arrêté du 24 décembre 2015.<br/>
        RC professionnelle souscrite.</p>

        <h2>Hébergement</h2>
        <p>Ce site est hébergé par Lovable / Supabase.</p>
      </div>
    </section>
  </Layout>
);

export default MentionsLegales;
