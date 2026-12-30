import {
  Cctv,
  CodeXml,
  DraftingCompass,
  Fingerprint,
  Headset,
  MonitorCog,
  Network,
  Printer,
  Server,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "it-support",
    icon: Headset,
    tabletWide: true,
    title: {
      ar: "الدعم الفني وإدارة خدمات تكنولوجيا المعلومات",
      en: "Technical Support and IT Service Management",
    },
    description: {
      ar: "تقديم الدعم الفني وإدارة خدمات تكنولوجيا المعلومات للمؤسسات.",
      en: "Technical support and IT service management for organizations.",
    },
  },
  {
    id: "networks",
    icon: Network,
    wide: true,
    topology: true,
    title: {
      ar: "تصميم وإدارة الشبكات والبنية التحتية",
      en: "Network and Infrastructure Design and Management",
    },
    description: {
      ar: "تصميم وتأسيس وإدارة الشبكات والبنية التحتية التقنية.",
      en: "Design, setup and management of networks and technical infrastructure.",
    },
  },
  {
    id: "servers",
    icon: Server,
    wide: true,
    image: { src: "/images/services/server-racks.webp", fit: "cover" },
    title: { ar: "إدارة الخوادم والدومين", en: "Server and Domain Management" },
    description: {
      ar: "إدارة الخوادم والدومين وحسابات المستخدمين والصلاحيات.",
      en: "Management of servers, domains, user accounts and permissions.",
    },
  },
  {
    id: "maintenance",
    icon: MonitorCog,
    title: { ar: "صيانة الحاسبات والأنظمة", en: "Computer and System Maintenance" },
    description: {
      ar: "صيانة الحاسبات وتثبيت أنظمة التشغيل والبرامج.",
      en: "Computer maintenance and installation of operating systems and software.",
    },
  },
  {
    id: "engineering-software",
    icon: DraftingCompass,
    title: { ar: "البرامج الهندسية وبرامج التصميم", en: "Engineering and Design Software" },
    description: {
      ar: "تثبيت وإعداد البرامج الهندسية وبرامج التصميم.",
      en: "Installation and setup of engineering and design software.",
    },
  },
  {
    id: "printers",
    icon: Printer,
    title: { ar: "الطابعات والماسحات الضوئية", en: "Printers and Scanners" },
    description: {
      ar: "تركيب وإعداد الطابعات والماسحات الضوئية وربطها بالشبكات.",
      en: "Installation and setup of printers and scanners, and connecting them to networks.",
    },
  },
  {
    id: "cctv",
    icon: Cctv,
    image: { src: "/images/services/cctv-installation.webp", fit: "cover", position: "50% 20%" },
    title: { ar: "أنظمة كاميرات المراقبة", en: "CCTV Systems" },
    description: {
      ar: "تأسيس وتركيب أنظمة كاميرات المراقبة.",
      en: "Setup and installation of surveillance camera systems.",
    },
  },
  {
    id: "attendance",
    icon: Fingerprint,
    tabletWide: true,
    image: { src: "/images/services/biometric-attendance.webp", fit: "product" },
    title: { ar: "أنظمة البصمة والحضور والانصراف", en: "Biometric and Attendance Systems" },
    description: {
      ar: "تركيب وبرمجة أجهزة البصمة وأنظمة الحضور والانصراف.",
      en: "Installation and programming of fingerprint devices and time and attendance systems.",
    },
  },
  {
    id: "software",
    icon: CodeXml,
    wide: true,
    image: { src: "/images/services/software-development.webp", fit: "cover" },
    title: { ar: "تطوير البرمجيات", en: "Software Development" },
    description: {
      ar: "تطوير البرمجيات وتقديم الحلول البرمجية حسب الطلب.",
      en: "Software development and custom software solutions on request.",
    },
  },
];
