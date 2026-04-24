import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import NodelysLogo from "@/components/NodelysLogo";
import { branches } from "@/data/branches";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setBranchesOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-200 bg-card ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-[72px] px-4">
        <Link to="/" aria-label="Accueil">
          <NodelysLogo compact className="h-14 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
          <Link to="/" className="hover:text-accent transition-colors duration-200">Accueil</Link>
          <div className="relative" onMouseEnter={() => setBranchesOpen(true)} onMouseLeave={() => setBranchesOpen(false)}>
            <button className="flex items-center gap-1 hover:text-accent transition-colors duration-200">
              Nos branches <ChevronDown className="w-4 h-4" />
            </button>
            {branchesOpen && (
              <div className="absolute top-full left-0 mt-2 bg-card rounded shadow-lg border border-border py-2 min-w-[260px]">
                {branches.map((b) => {
                  const Icon = b.icon;
                  return (
                    <Link
                      key={b.id}
                      to={`/branches/${b.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-secondary transition-colors duration-200 text-sm normal-case tracking-normal font-normal"
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" style={{ color: b.hex }} />
                      <span>{b.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <Link to="/agences" className="hover:text-accent transition-colors duration-200">Agences</Link>
          <Link to="/blog" className="hover:text-accent transition-colors duration-200">Blog</Link>
          <Link to="/contact" className="hover:text-accent transition-colors duration-200">Contact</Link>
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-block bg-accent text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded hover:opacity-90 transition-opacity duration-200"
          >
            Devis gratuit
          </Link>
        </div>

        {/* Mobile burger */}
        <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border shadow-lg">
          <nav className="flex flex-col p-4 gap-1">
            <Link to="/" className="py-3 px-4 hover:bg-secondary rounded transition-colors">Accueil</Link>
            <div>
              <button
                onClick={() => setBranchesOpen(!branchesOpen)}
                className="w-full flex items-center justify-between py-3 px-4 hover:bg-secondary rounded transition-colors"
              >
                Nos branches <ChevronDown className={`w-4 h-4 transition-transform ${branchesOpen ? "rotate-180" : ""}`} />
              </button>
              {branchesOpen && (
                <div className="ml-4 flex flex-col gap-1">
                  {branches.map((b) => {
                    const Icon = b.icon;
                    return (
                      <Link key={b.id} to={`/branches/${b.slug}`} className="flex items-center gap-3 py-2 px-4 hover:bg-secondary rounded transition-colors text-sm">
                        <Icon className="w-4 h-4" style={{ color: b.hex }} />
                        {b.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            <Link to="/agences" className="py-3 px-4 hover:bg-secondary rounded transition-colors">Agences</Link>
            <Link to="/blog" className="py-3 px-4 hover:bg-secondary rounded transition-colors">Blog</Link>
            <Link to="/contact" className="py-3 px-4 hover:bg-secondary rounded transition-colors">Contact</Link>
            <Link to="/contact" className="mt-2 bg-accent text-accent-foreground text-center font-semibold py-3 rounded">
              Devis gratuit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
