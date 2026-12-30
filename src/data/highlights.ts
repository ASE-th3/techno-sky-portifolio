import {
  Blocks,
  CalendarCheck,
  FolderCog,
  Headset,
  Network,
  RefreshCw,
  SlidersHorizontal,
  TrendingDown,
  UsersRound,
  Wrench,
  CodeXml,
  MonitorCog,
} from "lucide-react";
import type { IconItem } from "@/types";

/** The four areas named in the hero text. */
export const areas: Array<IconItem & { serviceId: string }> = [
  { serviceId: "maintenance", icon: MonitorCog, title: { ar: "تكنولوجيا المعلومات", en: "Information Technology" } },
  { serviceId: "networks", icon: Network, title: { ar: "هندسة الشبكات", en: "Network Engineering" } },
  { serviceId: "it-support", icon: Headset, title: { ar: "الدعم الفني", en: "Technical Support" } },
  { serviceId: "software", icon: CodeXml, title: { ar: "البرمجيات", en: "Software" } },
];

export const supportOptions: IconItem[] = [
  { icon: Headset, title: { ar: "دعم فني عند الطلب", en: "On-demand technical support" } },
  { icon: FolderCog, title: { ar: "تنفيذ المشاريع التقنية", en: "Technical project implementation" } },
  { icon: CalendarCheck, title: { ar: "عقود دعم فني شهرية", en: "Monthly technical support contracts" } },
  { icon: Wrench, title: { ar: "خدمات صيانة تقنية", en: "IT maintenance services" } },
];

export const reasons: IconItem[] = [
  {
    icon: UsersRound,
    title: { ar: "فريق من المهندسين العراقيين المتخصصين", en: "A team of specialized Iraqi engineers" },
    text: {
      ar: "متخصصون في تكنولوجيا المعلومات وهندسة الشبكات والبرمجة.",
      en: "Specialists in information technology, network engineering and programming.",
    },
  },
  {
    icon: Blocks,
    title: { ar: "حلول تقنية متكاملة", en: "Integrated technology solutions" },
    text: {
      ar: "من الشبكات والخوادم إلى الأجهزة والبرمجيات، من جهة واحدة.",
      en: "From networks and servers to devices and software, from one provider.",
    },
  },
  {
    icon: SlidersHorizontal,
    title: { ar: "خدمات مصممة حسب احتياجات المؤسسات", en: "Services shaped around your organization" },
    text: {
      ar: "نقدم خدمات تتناسب مع احتياجات كل مؤسسة وبيئة عملها.",
      en: "We provide services that suit each organization's needs and work environment.",
    },
  },
  {
    icon: Wrench,
    title: { ar: "دعم فني وصيانة", en: "Technical support and maintenance" },
    text: {
      ar: "عند الطلب، أو ضمن عقود شهرية للدعم الفني والصيانة.",
      en: "On demand, or through monthly support and maintenance contracts.",
    },
  },
  {
    icon: TrendingDown,
    title: { ar: "تقليل التكاليف التشغيلية", en: "Lower operating costs" },
    text: {
      ar: "خبرات فريق تقني متخصص دون الحاجة إلى تأسيس قسم داخلي متكامل.",
      en: "The expertise of a specialized technical team without building a full in-house department.",
    },
  },
  {
    icon: RefreshCw,
    title: { ar: "المساعدة في ضمان استمرارية الأعمال", en: "Help keeping your business running" },
    text: {
      ar: "نطوّر بيئة العمل التقنية بما يسهم في رفع كفاءة الأداء واستمرار العمل.",
      en: "We develop your technical environment to support performance and continuity.",
    },
  },
];
