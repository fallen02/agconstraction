import { Phone, Mail, MapPin, Clock } from "lucide-react";
import bg from "@img/contact-us-bg.png";
import rainbowGuwahati from "@img/projects/05_Rainbow_Hospital_Guwahati.png";

export const phoneNo = "+91 96688 06789";
export const mail = "info@agconstructions.co.in";
export const address =
  "Door no: 2-40/1, Near Aqsa Masjid, SVN Colony, Guntur, Andhra Pradesh, India -522006";

export const contactPageMeta = {
  title: "Contact Us | AG Constructions",
  description:
    "Get in touch with AG Constructions' estimating desk and engineering team for consultations, bids, and site inspections.",
};

export const contactPageHero = {
  title: "Contact Us",
  breadcrumb: "Contact Us",
  eyebrow: "Start Your Project",
  subtitle:
    "Connect directly with our Guntur estimating desk and civil engineering team for consultations, project bids, and site visits.",
  highlights: [
    "Free No-Obligation Quote",
    "Mon - Sat: 9am - 6pm IST",
    "25 Years of Experience",
  ],
  image: rainbowGuwahati,
};

export const contactQuickHeader = {
  tag: "CONTACT US",
  title: "We're ready to bring your vision into reality",
  subtitle:
    "Reach out directly to our master builders, estimating engineers, and project managers.",
};

export const contactCards = [
  {
    icon: Phone,
    title: "Direct Phone Desk",
    line1: phoneNo,
    line2: "",
    sub: "Mon - Sat, 9am - 6pm IST",
  },
  {
    icon: Mail,
    title: "Email Inquiries",
    line1: mail,
    line2: "",
    sub: "Responses within 24 business hours",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    line1: "SVN Colony, Guntur",
    line2: "Andhra Pradesh - 522006",
    sub: "Visitor parking available on-site",
  },
  {
    icon: Clock,
    title: "Office Hours",
    line1: "Monday - Saturday: 9am - 6pm",
    line2: "Sunday: Closed",
    sub: "On-site supervision for active jobsites",
  },
];

export const contactSectionContent = {
  backgroundImage: bg,
  infoCard: {
    tag: "CONTACT US",
    title: "Let's build something",
    highlight: "great together",
    description:
      "Have a new development, renovation, or architectural plan in mind? Reach out to our principal team today for a transparent consultation.",
    phoneLabel: "Phone Number",
    emailLabel: "Email Address",
    addressLabel: "Headquarters",
    supportBadge: {
      title: "Estimating Desk",
      subtitle: "Mon - Sat: 9:00 AM - 6:00 PM IST • Responses within 24 hrs",
    },
  },
  formCard: {
    tag: "GET IN TOUCH",
    title: "Tell us about your project",
    subtitle:
      "Select a service and share your project requirements. Our engineering team will prepare a clear, no-obligation estimate.",
    submitEndpoint:
      import.meta.env.VITE_CONTACT_ENDPOINT || "/api/v1/forms/submit.php",
    fields: {
      nameLabel: "Full Name *",
      namePlaceholder: "e.g. Karthik Reddy",
      emailLabel: "Email Address *",
      emailPlaceholder: "you@company.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+91 98765 43210",
      serviceLabel: "Service Required",
      serviceOptions: [
        "Commercial Projects",
        "Interior Design & Fit-Out",
        "Structural Works",
        "MEP Services",
        "Finishing Works",
      ],
      messageLabel: "Project Overview & Timeline *",
      messagePlaceholder:
        "Tell us about the project scope, location, approximate area, or intended timeline...",
    },
    submitLabel: "Send Inquiry",
    submittingLabel: "Sending Inquiry...",
    errorText:
      "Unable to send right now. Please call us at +91 96688 06789 or email info@agconstructions.co.in.",
    success: {
      title: "Message Sent Successfully!",
      description:
        "Thank you for reaching out. Our engineering and estimating team has received your project details and will get back to you within 24 business hours.",
      resetButtonLabel: "Send Another Inquiry",
    },
  },
};
