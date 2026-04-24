import { Link } from "react-router-dom";
import NodelysLogo from "@/components/NodelysLogo";
import { branches } from "@/data/branches";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 - Logo */}
          <div>
            <div className="bg-card rounded p-3 inline-block mb-4">
              <NodelysLogo className="h-16 w-auto" />
            </div>
            <p className="text-sm opacity-70 mb-4">Libérez-vous de l'administratif</p>
            <div className="flex gap-3">
              {["Facebook", "LinkedIn", "Instagram", "YouTube"].map((s) => (
                <a key={s} href="#" className="opacity-60 hover:opacity-100 transition-opacity text-xs underline">{s}</a>
              ))}
            </div>
          </div>

          {/* Col 2 - Pages */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Pages</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/" className="hover:opacity-100 transition-opacity">Accueil</Link></li>
              <li><Link to="/agences" className="hover:opacity-100 transition-opacity">Nos agences</Link></li>
              <li><Link to="/blog" className="hover:opacity-100 transition-opacity">Blog</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
              <li><Link to="/mentions-legales" className="hover:opacity-100 transition-opacity">Mentions légales</Link></li>
              <li><Link to="/confidentialite" className="hover:opacity-100 transition-opacity">Confidentialité</Link></li>
            </ul>
          </div>

          {/* Col 3 - Branches */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Nos branches</h4>
            <ul className="space-y-2 text-sm opacity-80">
              {branches.map((b) => (
                <li key={b.id}>
                  <Link to={`/branches/${b.slug}`} className="hover:opacity-100 transition-opacity">{b.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 - Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Coordonnées</h4>
            <div className="text-sm opacity-80 space-y-3">
              <div>
                <p className="font-semibold opacity-100">Saint-Laurent-du-Var</p>
                <p>42 Route des Vespins, 06700</p>
                <p>Lun–Ven 9h00–12h30 / 14h00–18h00</p>
              </div>
              <div>
                <p className="font-semibold opacity-100">Le Cannet (Canéopole)</p>
                <p>11 Chemin de l'Industrie, 06110</p>
                <p>Horaires à préciser</p>
              </div>
              <p className="font-semibold opacity-100 text-base">Tél : 04 93 07 09 12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Regulatory block */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="text-[11px] opacity-50 space-y-1 leading-relaxed">
            <p>Nodelys Invest — Immatriculé ORIAS n° 21000474 — www.orias.fr</p>
            <p>Nodelys Assurance — Immatriculé ORIAS n° 26003739 — www.orias.fr</p>
            <p>Var Audit (Nodelys Audit) — Inscrite sur la liste des CAC près la Cour d'appel d'Aix-en-Provence</p>
            <p>Membre CNCC et CRCC d'Aix-en-Provence — Art'compta inscrite au tableau OEC PACA</p>
            <p>Cyber Secu — Télépilote certifié DGAC</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-foreground/10">
        <div className="container mx-auto px-4 py-3 flex flex-wrap justify-center gap-4 text-xs opacity-60">
          <span>© 2025 Groupe Nodelys</span>
          <Link to="/mentions-legales" className="hover:opacity-100">Mentions légales</Link>
          <Link to="/confidentialite" className="hover:opacity-100">Politique de confidentialité</Link>
          <span>RGPD</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
