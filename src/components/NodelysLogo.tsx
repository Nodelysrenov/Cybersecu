import logoImg from "@/assets/logo-nodelys-uploaded.jpg";

interface NodelysLogoProps {
  compact?: boolean;
  className?: string;
}

const NodelysLogo = ({ compact = false, className = "" }: NodelysLogoProps) => {
  return (
    <img
      src={logoImg}
      alt="Nodelys — Libérez-vous de l'administratif"
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
};

export default NodelysLogo;
