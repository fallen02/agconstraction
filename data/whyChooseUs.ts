import { ClipboardCheck, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

export interface WhyChooseUsItem {
  icon: LucideIcon;
  title: string;
  points: string[];
}

export const whyChooseUsContent = {
  tag: "Why choose us?",
  title: "Why we're your best choice",
  subtitle:
    "We understand client needs and combine structural expertise, interior finishing skill and MEP know-how to deliver high-quality buildings within time and budget, every time.",
};

export const whyChooseUsPillars: WhyChooseUsItem[] = [
  {
    icon: ClipboardCheck,
    title: "Quality Control",
    points: [
      "Quality is what we pursue on every build",
      "Execution guided strictly by approved drawings and specifications",
      "Regular reviews of materials and workmanship at key stages",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Site Safety",
    points: [
      "Safety is followed consistently across every active site",
      "Disciplined safe work practices and clean site housekeeping",
      "Clear awareness of site-specific hazards and safety controls",
    ],
  },
  {
    icon: Workflow,
    title: "Coordination",
    points: [
      "Systematic tracking of work fronts and task dependencies",
      "Proactive planning and checks for material readiness",
      "Smooth, structured coordination between all execution trades",
    ],
  },
];
