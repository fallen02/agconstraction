import { Link } from "react-router";
import { siteLogos, type LogoConfig } from "../../data/site";

interface BrandLogoProps {
  variant?: "header" | "footer" | "mobile";
  onClick?: () => void;
  className?: string;
}

export default function BrandLogo({
  variant = "header",
  onClick,
  className = "",
}: BrandLogoProps) {
  const logo: LogoConfig =
    variant === "footer" ? siteLogos.footer : siteLogos.header;
  const Icon = logo.icon;
  const isMobileDrawer = variant === "mobile";

  return (
    <Link
      to={logo.href}
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 group cursor-pointer text-white font-heading font-extrabold text-2xl tracking-tight ${className}`}
    >
      {logo.imageSrc ? (
        <span
          className={`inline-flex items-center rounded-xl bg-white/95 shadow-md ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.02] ${
            variant === "footer" ? "px-3.5 py-2" : "px-3 py-1.5"
          }`}
        >
          <img
            src={logo.imageSrc}
            alt={logo.imageAlt}
            className={`w-auto object-contain ${
              variant === "footer" ? "h-11 sm:h-12" : "h-9 sm:h-10"
            }`}
          />
        </span>
      ) : (
        <>
          <span
            className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform ${
              isMobileDrawer
                ? "bg-secondary text-primary"
                : "bg-primary text-secondary"
            }`}
          >
            <Icon className="w-5 h-5 stroke-[2.5]" />
          </span>
          <span className="flex items-center">
            {logo.textPrimary}
            <span className={isMobileDrawer ? "text-secondary" : "text-primary"}>
              {logo.textAccent}
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
