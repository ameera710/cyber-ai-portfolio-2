import type { Language } from "@/i18n/LanguageProvider";

export type ProjectCategory = "Cybersecurity" | "AI" | "Web Development" | "Full Stack";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLocalization = {
  title?: string;
  shortDescription?: string;
  description?: string;
  features?: string[];
  role?: string;
  screenshots?: ProjectScreenshot[];
  securityHighlights?: string[];
  sourceNote?: string;
  caseStudy?: {
    problem?: string;
    solution?: string;
    architecture?: string;
    security?: string;
    challenges?: string;
    futureImprovements?: string;
  };
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory[];
  featured?: boolean;
  shortDescription: string;
  description: string;
  technologies: string[];
  features: string[];
  role?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  screenshots?: ProjectScreenshot[];
  securityHighlights?: string[];
  sourceNote?: string;
  ar?: ProjectLocalization;
  caseStudy?: {
    problem?: string;
    solution?: string;
    architecture?: string;
    security?: string;
    challenges?: string;
    futureImprovements?: string;
  };
};

export const projects: Project[] = [
  {"slug": "license-registry", "title": "Professional License Registry", "category": ["Cybersecurity", "Full Stack"], "featured": true, "githubUrl": "https://github.com/ameera710/license-registry", "image": "/projects/dashboard.png", "shortDescription": "A permissioned blockchain prototype for managing professional licenses with Hyperledger Fabric.", "description": "A prototype built with Hyperledger Fabric, a Node.js REST API, a bilingual web interface and IPFS for PDF documents. Three organizations issue, check and track licenses, with only the document hash and identifier stored on the ledger.", "technologies": ["Hyperledger Fabric", "Node.js", "REST API", "IPFS", "JavaScript", "HTML", "CSS", "Hyperledger Caliper"], "features": ["Issue, renew, suspend, reinstate and revoke licenses", "PDF verification by document hash", "Chronological license history", "Three organizations with separate identities", "English and Arabic interface", "Performance benchmarks with Caliper"], "securityHighlights": ["Permissioned network with organization identities", "Endorsement by a majority of organizations (2 of 3)", "Role-restricted API endpoints", "Full PDF kept off-chain; hash and identifier on the ledger"], "screenshots": [{"src": "/projects/dashboard.png", "alt": "License dashboard", "caption": "License dashboard"}, {"src": "/projects/admin.png", "alt": "License administration", "caption": "License administration"}, {"src": "/projects/verify.png", "alt": "License verification", "caption": "License verification"}, {"src": "/projects/history.png", "alt": "License history", "caption": "License history"}, {"src": "/projects/dashboard-ar.png", "alt": "Arabic interface", "caption": "Arabic interface"}], "caseStudy": {"problem": "Organizations need to check a professional license status and history from a record they can all trust.", "solution": "A shared permissioned ledger where the licensing authority manages licenses and hospitals and the ministry verify them.", "architecture": "Web UI, Node.js REST API, Hyperledger Fabric 2.5 network with a Raft orderer, and IPFS for documents."}, "ar": {"title": "سجل التراخيص المهنية", "shortDescription": "نموذج أولي لإدارة التراخيص المهنية على بلوك تشين خاص باستخدام Hyperledger Fabric.", "description": "نموذج أولي مبني على Hyperledger Fabric وواجهة REST API بـ Node.js وواجهة ويب ثنائية اللغة وIPFS لملفات PDF. ثلاث جهات تصدر التراخيص وتتحقق منها وتتابعها، ولا يُحفظ على السجل إلا بصمة المستند ومعرّفه.", "features": ["إصدار وتجديد وإيقاف وإعادة وإلغاء التراخيص", "التحقق من ملف PDF ببصمة المستند", "سجل زمني للترخيص", "ثلاث جهات بهويات منفصلة", "واجهة عربية وإنجليزية", "قياس الأداء باستخدام Caliper"], "securityHighlights": ["شبكة خاصة بهويات للجهات", "اعتماد أغلبية الجهات (2 من 3)", "صلاحيات على واجهة API حسب الدور", "ملف PDF خارج السلسلة والبصمة والمعرّف على السجل"], "screenshots": [{"src": "/projects/dashboard.png", "alt": "لوحة التراخيص", "caption": "لوحة التراخيص"}, {"src": "/projects/admin.png", "alt": "إدارة التراخيص", "caption": "إدارة التراخيص"}, {"src": "/projects/verify.png", "alt": "التحقق من الترخيص", "caption": "التحقق من الترخيص"}, {"src": "/projects/history.png", "alt": "سجل الترخيص", "caption": "سجل الترخيص"}, {"src": "/projects/dashboard-ar.png", "alt": "الواجهة العربية", "caption": "الواجهة العربية"}], "caseStudy": {"problem": "تحتاج الجهات للتحقق من حالة الترخيص المهني وتاريخه من سجل موثوق للجميع.", "solution": "سجل مشترك خاص تدير فيه جهة الترخيص التراخيص، وتتحقق منها المستشفيات والوزارة.", "architecture": "واجهة ويب وREST API بـ Node.js وشبكة Hyperledger Fabric 2.5 مع Raft، وIPFS للمستندات."}}},
  {
    slug: "it-support-ticket-management-system",
    githubUrl: "https://github.com/ameera710/IT-Support-Ticket-System",
    screenshots: [{"src": "/projects/01-dashboard.png", "alt": "Dashboard", "caption": "Dashboard"}, {"src": "/projects/02-all-tickets.png", "alt": "All tickets", "caption": "All tickets"}, {"src": "/projects/03-user-management.png", "alt": "User management", "caption": "User management"}, {"src": "/projects/04-ticket-details.png", "alt": "Ticket details", "caption": "Ticket details"}],
    title: "IT Support Ticket Management System",
    category: ["Cybersecurity", "Web Development", "Full Stack"],
    featured: true,
    shortDescription:
      "A clean, responsive helpdesk application built with PHP and MySQL for creating, tracking, and resolving internal IT support tickets.",
    description:
      "The project provides a structured internal support workflow with role-based access, ticket CRUD operations, searching and filtering, ticket details, resolution notes, and dashboard statistics.",
    technologies: ["PHP 8+", "MySQL", "SQL", "HTML5", "CSS3", "JavaScript", "PDO"],
    features: [
      "Secure session-based login",
      "Employee / Support / Admin accounts",
      "Role-based authorization",
      "Admin-only user management",
      "Dashboard statistics",
      "Full ticket CRUD",
      "Ticket search",
      "Status filtering",
      "Priority filtering",
      "Ticket detail view",
      "Resolution notes",
      "Responsive design",
    ],
    securityHighlights: [
      "Password hashing with password_hash()",
      "Password verification with password_verify()",
      "PDO prepared statements",
      "Output escaping",
      "Session protection",
      "Server-side validation",
      "CSRF tokens",
      "Server-side role checks",
    ],
    image: "/projects/01-dashboard.png",
    caseStudy: {
      problem:
        "Internal IT support requests need a clear way to be created, tracked, prioritized, reviewed, and resolved without losing role boundaries or ticket context.",
      solution:
        "A responsive PHP/MySQL helpdesk workflow with authenticated access, role-based authorization, dashboard statistics, search and filters, ticket management, and resolution notes.",
      architecture:
        "PHP 8+ application layer, MySQL database, SQL access through PDO, and a browser-based HTML/CSS/JavaScript interface.",
      security:
        "Includes password hashing and verification, PDO prepared statements, output escaping, session protection, server-side validation, CSRF tokens, and server-side role checks.",
    },
    ar: {
      title: "نظام إدارة تذاكر الدعم الفني",
      screenshots: [{"src": "/projects/01-dashboard.png", "alt": "لوحة التحكم", "caption": "لوحة التحكم"}, {"src": "/projects/02-all-tickets.png", "alt": "كل التذاكر", "caption": "كل التذاكر"}, {"src": "/projects/03-user-management.png", "alt": "إدارة المستخدمين", "caption": "إدارة المستخدمين"}, {"src": "/projects/04-ticket-details.png", "alt": "تفاصيل التذكرة", "caption": "تفاصيل التذكرة"}],
      shortDescription: "تطبيق Helpdesk متجاوب مبني باستخدام PHP وMySQL لإنشاء وتتبع وحل طلبات الدعم الفني الداخلية.",
      description: "يوفر المشروع سير عمل منظمًا للدعم الداخلي مع صلاحيات تعتمد على الأدوار، وإدارة كاملة للتذاكر، والبحث والتصفية، وعرض التفاصيل، وملاحظات الحل، وإحصائيات لوحة التحكم.",
      features: [
        "تسجيل دخول آمن باستخدام Sessions",
        "حسابات Employee / Support / Admin",
        "صلاحيات مبنية على الأدوار",
        "إدارة المستخدمين للمشرف فقط",
        "إحصائيات لوحة التحكم",
        "CRUD كامل للتذاكر",
        "البحث عن التذاكر",
        "تصفية حسب الحالة",
        "تصفية حسب الأولوية",
        "عرض تفاصيل التذكرة",
        "ملاحظات الحل",
        "تصميم متجاوب",
      ],
      securityHighlights: [
        "تشفير كلمات المرور باستخدام password_hash()",
        "التحقق من كلمات المرور باستخدام password_verify()",
        "PDO Prepared Statements",
        "Output Escaping",
        "حماية الجلسات",
        "التحقق من البيانات في الخادم",
        "CSRF Tokens",
        "التحقق من الصلاحيات في الخادم",
      ],
      caseStudy: {
        problem: "تحتاج طلبات الدعم الفني الداخلية إلى طريقة واضحة للإنشاء والتتبع وتحديد الأولوية والمراجعة والحل مع الحفاظ على حدود الصلاحيات وسياق كل تذكرة.",
        solution: "نظام Helpdesk متجاوب باستخدام PHP وMySQL مع تسجيل دخول وصلاحيات حسب الدور وإحصائيات ولوحات بحث وتصفية وإدارة للتذاكر وملاحظات للحل.",
        architecture: "طبقة تطبيق PHP 8+، وقاعدة بيانات MySQL، والوصول إلى SQL عبر PDO، وواجهة متصفح باستخدام HTML وCSS وJavaScript.",
        security: "يشمل تشفير كلمات المرور والتحقق منها، وPDO Prepared Statements، وOutput Escaping، وحماية Sessions، والتحقق من البيانات على الخادم، وCSRF Tokens، والتحقق من الصلاحيات في الخادم.",
      },
    },
  },
  {
    slug: "inteleye",
    role: "Contributed to the development of the platform.",
    liveUrl: "https://www.inteleye-sa.com",
    title: "INTELEYE",
    category: ["AI", "Web Development"],
    featured: true,
    shortDescription:
      "An AI-focused customer review analysis project centered on turning customer feedback into useful analytics and dashboard insights.",
    description:
      "INTELEYE applies artificial intelligence to customer review analysis, combining data analytics, dashboard design, web development, and user experience.",
    technologies: [],
    features: [
      "Artificial intelligence focus",
      "Customer review analysis",
      "Data analytics",
      "Dashboard design",
      "Web development",
      "User experience",
    ],
    image: "/projects/inteleye-home.png",
    screenshots: [{ src: "/projects/inteleye-home.png", alt: "INTELEYE home page", caption: "Home page" }],
    caseStudy: {
      solution:
        "AI-assisted analysis of customer reviews with analytics and dashboard-oriented presentation.",
    },
    ar: {
      title: "INTELEYE",
      role: "ساهمت في تطوير المنصة.",
      screenshots: [{ src: "/projects/inteleye-home.png", alt: "الصفحة الرئيسية لموقع INTELEYE", caption: "الصفحة الرئيسية" }],
      shortDescription: "مشروع يركز على تحليل تقييمات العملاء بالذكاء الاصطناعي وتحويل الملاحظات إلى تحليلات ورؤى قابلة للعرض في لوحات المعلومات.",
      description: "يطبق INTELEYE الذكاء الاصطناعي على تحليل تقييمات العملاء، ويجمع بين تحليلات البيانات وتصميم لوحات المعلومات وتطوير الويب وتجربة المستخدم.",
      features: [
        "التركيز على الذكاء الاصطناعي",
        "تحليل تقييمات العملاء",
        "تحليلات البيانات",
        "تصميم لوحات المعلومات",
        "تطوير الويب",
        "تجربة المستخدم",
      ],
      caseStudy: {
        solution: "تحليل مدعوم بالذكاء الاصطناعي لتقييمات العملاء مع تقديم النتائج بصيغة تحليلات ولوحات معلومات.",
      },
    },
  },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Cybersecurity",
  "AI",
  "Web Development",
  "Full Stack",
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}


export function localizeProject(project: Project, language: Language): Project {
  if (language === "en" || !project.ar) return project;
  const localized = project.ar;
  return {
    ...project,
    ...localized,
    caseStudy: { ...project.caseStudy, ...localized.caseStudy },
    screenshots: localized.screenshots ?? project.screenshots,
    securityHighlights: localized.securityHighlights ?? project.securityHighlights,
  };
}
