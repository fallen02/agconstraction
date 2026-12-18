import { useEffect, useState, type SubmitEventHandler } from "react";
import { useSearchParams } from "react-router";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SectionTag } from "./ui";
import {
  address,
  contactSectionContent,
  mail,
  phoneNo,
} from "../data/contacts";

export default function ContactSection() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mailtoFallbackHref, setMailtoFallbackHref] = useState<string | null>(
    null,
  );
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  const { infoCard, formCard, backgroundImage } = contactSectionContent;
  const serviceOptions = formCard.fields.serviceOptions;
  const serviceFromUrl = searchParams.get("service");
  const [selectedService, setSelectedService] = useState(
    serviceFromUrl && serviceOptions.includes(serviceFromUrl)
      ? serviceFromUrl
      : serviceOptions[0],
  );

  useEffect(() => {
    if (serviceFromUrl && serviceOptions.includes(serviceFromUrl)) {
      setSelectedService(serviceFromUrl);
    }
  }, [serviceFromUrl, serviceOptions]);

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const buildMailtoHref = (payload: {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
  }) => {
    const subject = `Project Inquiry: ${payload.service} - ${payload.name}`;
    const body = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || "Not provided"}`,
      `Service: ${payload.service}`,
      "",
      "Project Overview & Timeline:",
      payload.message,
    ].join("\n");
    return `mailto:${mail.replace(/\s+/g, "")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const rawData = new FormData(form);
    const name = String(rawData.get("name") ?? "").trim();
    const email = String(rawData.get("email") ?? "").trim();
    const phone = String(rawData.get("phone") ?? "").trim();
    const service = String(rawData.get("service") ?? selectedService).trim();
    const message = String(rawData.get("message") ?? "").trim();

    if (!name) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (phone && phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please enter a valid phone number or leave it blank.");
      return;
    }
    if (!message) {
      setErrorMsg("Please share a brief overview of your project.");
      return;
    }

    const payload = { name, email, phone, service, message };
    const cleanFormData = new FormData();
    cleanFormData.append("name", name);
    cleanFormData.append("email", email);
    cleanFormData.append("phone", phone);
    cleanFormData.append("service", service);
    cleanFormData.append("message", message);

    setLoading(true);
    setErrorMsg(null);
    setMailtoFallbackHref(null);

    try {
      const res = await fetch(formCard.submitEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: cleanFormData,
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (contentType.includes("text/html")) {
        throw new Error("Form endpoint returned HTML instead of an API response.");
      }

      let data: Record<string, unknown> | null = null;
      if (contentType.includes("application/json")) {
        data = (await res.json()) as Record<string, unknown>;
      }

      if (
        !res.ok ||
        data?.ok === false ||
        data?.success === false ||
        data?.status === "error"
      ) {
        const serverMsg =
          typeof data?.message === "string"
            ? data.message
            : typeof data?.error === "string"
              ? data.error
              : null;
        throw new Error(serverMsg || `HTTP ${res.status}`);
      }

      form.reset();
      setLoading(false);
      setSubmitted(true);
    } catch {
      setLoading(false);
      setErrorMsg(formCard.errorText);
      setMailtoFallbackHref(buildMailtoHref(payload));
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-slate-50 border-t border-slate-200/70 overflow-hidden"
    >
      {/* Subtle Background Image + Blueprint Wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B18_1px,transparent_1px),linear-gradient(to_bottom,#1E293B18_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white shadow-2xl border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Dark Navy Contact Hub */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-secondary text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top Amber Accent & Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-primary via-primary/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 bg-primary/14 rounded-full blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"
            />

            <div className="relative z-10">
              <SectionTag variant="badge" className="mb-5">
                {infoCard.tag}
              </SectionTag>

              <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight leading-[1.12] mb-4">
                {infoCard.title}{" "}
                <span className="text-primary block sm:inline">
                  {infoCard.highlight}
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                {infoCard.description}
              </p>

              {/* Interactive Contact Channel Cards */}
              <div className="space-y-3.5 mb-8">
                <div className="group rounded-2xl bg-white/6 hover:bg-white/10 border border-white/10 p-4 transition-colors flex items-center justify-between gap-3">
                  <a
                    href={`tel:${phoneNo.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary text-secondary flex items-center justify-center shrink-0 shadow-md">
                      <Phone className="w-4.5 h-4.5 stroke-[2.3]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400 font-heading font-bold uppercase tracking-wider">
                        {infoCard.phoneLabel}
                      </div>
                      <div className="text-sm font-heading font-extrabold text-white group-hover:text-primary transition-colors truncate mt-0.5 tabular-nums">
                        {phoneNo}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(phoneNo, "phone")}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="p-2 rounded-lg bg-white/8 hover:bg-primary text-slate-300 hover:text-secondary transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === "phone" ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="group rounded-2xl bg-white/6 hover:bg-white/10 border border-white/10 p-4 transition-colors flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${mail.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/18 border border-primary/35 text-primary flex items-center justify-center shrink-0">
                      <Mail className="w-4.5 h-4.5 stroke-[2.2]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400 font-heading font-bold uppercase tracking-wider">
                        {infoCard.emailLabel}
                      </div>
                      <div className="text-sm font-heading font-bold text-white group-hover:text-primary transition-colors truncate mt-0.5">
                        {mail}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(mail, "email")}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="p-2 rounded-lg bg-white/8 hover:bg-primary text-slate-300 hover:text-secondary transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === "email" ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="rounded-2xl bg-white/6 border border-white/10 p-4 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/18 border border-primary/35 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4.5 h-4.5 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-heading font-bold uppercase tracking-wider">
                      {infoCard.addressLabel}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed mt-1">
                      {address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Desk Hours Card */}
            <div className="relative z-10 rounded-2xl bg-secondary-dark/80 border border-white/12 p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-heading font-extrabold text-white">
                  {infoCard.supportBadge.title}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  {infoCard.supportBadge.subtitle}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-white"
          >
            <SectionTag variant="pill">{formCard.tag}</SectionTag>

            <h3 className="text-2xl sm:text-3xl font-heading font-black text-secondary tracking-tight mb-2">
              {formCard.title}
            </h3>
            <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-7">
              {formCard.subtitle}
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 18,
                      delay: 0.1,
                    }}
                    className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <h4 className="text-xl font-heading font-bold text-emerald-950 mb-2">
                    {formCard.success.title}
                  </h4>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto mb-6 leading-relaxed">
                    {formCard.success.description}
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMsg(null);
                      setMailtoFallbackHref(null);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-heading font-bold text-sm hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    {formCard.success.resetButtonLabel}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  {/* Interactive Service Selector Chips */}
                  <div>
                    <span className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                      {formCard.fields.serviceLabel}
                    </span>
                    <input type="hidden" name="service" value={selectedService} />
                    <div
                      className="flex flex-wrap gap-2"
                      role="radiogroup"
                      aria-label={formCard.fields.serviceLabel}
                    >
                      {serviceOptions.map((option) => {
                        const isSelected = selectedService === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedService(option)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-heading font-bold border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-secondary text-primary border-secondary shadow-sm"
                                : "bg-slate-50 text-slate-600 border-slate-200 hover:border-primary/60 hover:text-secondary"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2"
                      >
                        {formCard.fields.nameLabel}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder={formCard.fields.namePlaceholder}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2"
                      >
                        {formCard.fields.emailLabel}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder={formCard.fields.emailPlaceholder}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2"
                    >
                      {formCard.fields.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder={formCard.fields.phonePlaceholder}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-2"
                    >
                      {formCard.fields.messageLabel}
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        placeholder={formCard.fields.messagePlaceholder}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 focus:bg-white text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y"
                      />
                    </div>
                  </div>

                  {/* Error Alert if submission fails */}
                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-medium"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                      {mailtoFallbackHref && (
                        <div className="flex flex-wrap items-center gap-2.5 pl-6">
                          <a
                            href={mailtoFallbackHref}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-secondary text-white hover:bg-secondary-hover text-xs font-heading font-bold transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5 text-primary" />
                            <span>Send via Email App Instead</span>
                          </a>
                          <a
                            href={`tel:${phoneNo.replace(/\s+/g, "")}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-red-200 text-secondary hover:border-secondary text-xs font-heading font-bold transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5 text-primary" />
                            <span>Call {phoneNo}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-secondary font-heading font-extrabold px-8 py-4 rounded-xl text-base shadow-lg transition-colors cursor-pointer disabled:opacity-75"
                  >
                    <span>
                      {loading
                        ? formCard.submittingLabel
                        : formCard.submitLabel}
                    </span>
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
