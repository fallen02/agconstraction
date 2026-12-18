import { Link } from "react-router";
import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { BrandLogo } from "./ui";
import { address, mail, phoneNo } from "../data/contacts";
import {
  companyData,
  footerContent,
  footerSocials,
  projectData,
} from "../data/site";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary-dark text-white border-t border-white/10 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          <div className="lg:col-span-2">
            {/* Footer Logo sourced from data/site */}
            <BrandLogo variant="footer" className="mb-4" />

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              {footerContent.description}
            </p>

            {/* Social Icons with Motion */}
            <div className="flex items-center gap-3">
              {footerSocials.map((s, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-primary hover:border-primary/50 hover:bg-white/10 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Projects */}
          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-5">
              {footerContent.projectsHeading}
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              {projectData.map((project, idx) => (
                <li key={idx}>
                  <Link
                    to={project.href}
                    className="hover:text-primary transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-5">
              {footerContent.companyHeading}
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              {companyData.map((data, idx) => (
                <li key={idx}>
                  <Link
                    to={data.href}
                    className="hover:text-primary transition-colors"
                  >
                    {data.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-5">
              {footerContent.contactHeading}
            </h4>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>{phoneNo}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>{mail}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>{footerContent.copyright}</div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-3">
            <motion.button
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-primary hover:text-white transition-colors cursor-pointer ml-1 font-heading font-bold"
              aria-label="Scroll back to top"
            >
              <span>{footerContent.backToTopLabel}</span>
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
