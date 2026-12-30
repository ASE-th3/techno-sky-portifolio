import type { ContactField, Locale } from "@/types";

/** Page copy. The Arabic text is the company's own and is the source of truth. */
const ar = {
  meta: {
    title: "Techno Sky Solutions | حلول تقنية متكاملة للشركات في بغداد",
    description:
      "خدمات تكنولوجيا المعلومات وهندسة الشبكات والدعم الفني والبرمجيات للمكاتب والشركات الصغيرة والمتوسطة. حضورياً داخل بغداد وعن بُعد.",
  },
  a11y: {
    skip: "انتقل إلى المحتوى",
    mainNav: "التنقل الرئيسي",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLanguage: "Switch to English",
  },
  nav: { cta: "اطلب استشارة" },
  hero: {
    title: "حلول تقنية متكاملة",
    titleAccent: "لأعمال أكثر كفاءة",
    text: "نقدم خدمات تكنولوجيا المعلومات وهندسة الشبكات والدعم الفني والبرمجيات، لمساعدة الشركات والمؤسسات على تطوير بيئتها التقنية وضمان استمرارية أعمالها.",
    primary: "استكشف خدماتنا",
    secondary: "تواصل معنا",
    imageAlt: "فني يعمل على أجهزة داخل غرفة خوادم",
    chips: ["الشبكات", "الخوادم", "الدعم الفني"],
  },
  about: {
    title: "من نحن",
    lead: "نحن فريق من المهندسين العراقيين المتخصصين في مجالات تكنولوجيا المعلومات، وهندسة الشبكات، والبرمجة، نقدم حلولاً وخدمات تقنية متكاملة للمكاتب والشركات الصغيرة والمتوسطة.",
    text: "نسعى إلى تطوير بيئة العمل التقنية للمؤسسات من خلال تقديم خدمات تتناسب مع احتياجاتها، بما يسهم في رفع كفاءة الأداء وضمان استمرارية الأعمال وتقليل التكاليف التشغيلية.",
    imageAlt: "محولات شبكة وكابلات موصولة داخل خزانة اتصالات",
  },
  services: {
    title: "خدماتنا",
    intro: "حلول وخدمات تقنية متكاملة للمكاتب والشركات الصغيرة والمتوسطة.",
  },
  support: {
    title: "عقود الدعم الفني والصيانة",
    text: "نوفّر خدمات الدعم الفني عند الطلب، وتنفيذ المشاريع التقنية، بالإضافة إلى عقود الدعم الفني والصيانة الشهرية، بما يتيح للمؤسسات الاستفادة من خبرات فريق تقني متخصص دون الحاجة إلى تأسيس قسم داخلي متكامل لتكنولوجيا المعلومات.",
    cta: "اطلب استشارة تقنية",
  },
  why: { title: "لماذا نحن؟" },
  availability: {
    title: "خدماتنا متوفرة حضورياً داخل بغداد وعن بُعد.",
    onsite: { title: "حضورياً داخل بغداد", text: "التركيب والصيانة وتنفيذ المشاريع في موقع عملكم." },
    remote: { title: "دعم فني عن بُعد", text: "مساعدة تقنية دون الحاجة إلى زيارة موقع العمل." },
  },
  contact: {
    title: "تواصل معنا",
    intro: "أخبرنا بما تحتاجه مؤسستك، وسنتواصل معك.",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "الهاتف",
    locationLabel: "الموقع",
    whatsapp: "راسلنا عبر واتساب",
    form: {
      note: "يجهّز النموذج رسالتك ثم يفتحها في واتساب أو في تطبيق البريد لديك لترسلها بنفسك.",
      labels: { name: "الاسم", email: "البريد الإلكتروني", subject: "الموضوع", message: "الرسالة" } as Record<ContactField, string>,
      errors: {
        name: "اكتب اسمك.",
        email: "اكتب بريداً إلكترونياً صحيحاً، مثل name@company.com.",
        subject: "اكتب موضوع الرسالة.",
        message: "اكتب رسالة من 10 أحرف على الأقل.",
      } as Record<ContactField, string>,
      viaWhatsapp: "متابعة عبر واتساب",
      viaEmail: "متابعة عبر البريد",
      ready: "رسالتك جاهزة. اضغط إرسال في التطبيق الذي فُتح لإتمامها.",
      retry: "لم يُفتح التطبيق؟ افتح الرسالة من هنا",
    },
  },
  footer: {
    description: "حلول وخدمات تقنية متكاملة للمكاتب والشركات الصغيرة والمتوسطة.",
    links: "روابط الموقع",
    services: "خدماتنا",
    contact: "تواصل معنا",
    whatsapp: "واتساب",
    rights: "جميع الحقوق محفوظة.",
    tagline: "شريككم التقني الموثوق.",
  },
};

export type Content = typeof ar;

const en: Content = {
  meta: {
    title: "Techno Sky Solutions | Integrated IT Solutions for Businesses in Baghdad",
    description:
      "IT services, network engineering, technical support and software for offices and small and medium-sized businesses. On-site in Baghdad and remotely.",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "التبديل إلى العربية",
  },
  nav: { cta: "Get a Consultation" },
  hero: {
    title: "Integrated technology solutions",
    titleAccent: "for more efficient business",
    text: "We provide IT services, network engineering, technical support and software to help companies and organizations develop their technical environment and keep their business running.",
    primary: "Explore Our Services",
    secondary: "Contact Us",
    imageAlt: "Technician working on equipment in a server room",
    chips: ["Networks", "Servers", "Technical support"],
  },
  about: {
    title: "About Us",
    lead: "We are a team of Iraqi engineers specialized in information technology, network engineering and programming, providing integrated technical solutions and services to offices and small and medium-sized businesses.",
    text: "We work to develop the technical environment of organizations by providing services that suit their needs, helping to raise performance, ensure business continuity and reduce operating costs.",
    imageAlt: "Network switches and patched cables inside a communications rack",
  },
  services: {
    title: "Our Services",
    intro: "Integrated technical solutions and services for offices and small and medium-sized businesses.",
  },
  support: {
    title: "Technical Support and Maintenance Contracts",
    text: "We provide on-demand technical support and technical project implementation, in addition to monthly support and maintenance contracts, allowing organizations to benefit from the expertise of a specialized technical team without the need to establish a full in-house IT department.",
    cta: "Request a Technical Consultation",
  },
  why: { title: "Why Choose Us?" },
  availability: {
    title: "Our services are available on-site in Baghdad and remotely.",
    onsite: { title: "On-site in Baghdad", text: "Installation, maintenance and project work at your premises." },
    remote: { title: "Remote technical support", text: "Technical help without a visit to your workplace." },
  },
  contact: {
    title: "Contact Us",
    intro: "Tell us what your organization needs and we will get in touch.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    whatsapp: "Message us on WhatsApp",
    form: {
      note: "This form prepares your message, then opens it in WhatsApp or your email app for you to send.",
      labels: { name: "Name", email: "Email", subject: "Subject", message: "Message" },
      errors: {
        name: "Enter your name.",
        email: "Enter a valid email address, such as name@company.com.",
        subject: "Enter a subject.",
        message: "Enter a message of at least 10 characters.",
      },
      viaWhatsapp: "Continue in WhatsApp",
      viaEmail: "Continue by email",
      ready: "Your message is ready. Press send in the app that opened to finish.",
      retry: "App didn't open? Open the message here",
    },
  },
  footer: {
    description: "Integrated technical solutions and services for offices and small and medium-sized businesses.",
    links: "Site links",
    services: "Our Services",
    contact: "Contact Us",
    whatsapp: "WhatsApp",
    rights: "All rights reserved.",
    tagline: "Your Trusted Technology Partner.",
  },
};

export const content: Record<Locale, Content> = { ar, en };
