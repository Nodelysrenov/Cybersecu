import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

const Confidentialite = () => (
  <Layout>
    <Helmet>
      <title>Politique de confidentialité — Groupe Nodelys</title>
    </Helmet>
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-3xl prose prose-sm">
        <h1>Politique de confidentialité</h1>

        <h2>Responsable du traitement</h2>
        <p>Groupe Nodelys — 11 Chemin de l'Industrie, 06110 Le Cannet<br/>Tél : 04 93 07 09 12</p>

        <h2>Données collectées</h2>
        <p>Les données personnelles collectées via nos formulaires de contact sont : nom, prénom, email, téléphone, société, et le contenu du message. Ces données sont nécessaires au traitement de votre demande.</p>

        <h2>Finalité du traitement</h2>
        <p>Vos données sont utilisées exclusivement pour répondre à votre demande de contact ou de devis et pour assurer le suivi commercial qui en découle.</p>

        <h2>Durée de conservation</h2>
        <p>Les données sont conservées pendant une durée maximale de 3 ans à compter du dernier contact, sauf obligation légale contraire.</p>

        <h2>Vos droits</h2>
        <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation du traitement, de portabilité et d'opposition. Vous pouvez exercer ces droits en nous contactant à l'adresse ci-dessus ou par téléphone au 04 93 07 09 12.</p>

        <h2>Cookies</h2>
        <p>Ce site utilise des cookies strictement nécessaires à son fonctionnement. Aucun cookie publicitaire ou de traçage n'est déposé sans votre consentement préalable.</p>

        <h2>Réclamation</h2>
        <p>En cas de difficulté, vous pouvez introduire une réclamation auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) — <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.</p>
      </div>
    </section>
  </Layout>
);

export default Confidentialite;
