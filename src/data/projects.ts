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
  {
    slug: "it-support-ticket-management-system",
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
    role: "[ADD YOUR VERIFIED ROLE]",
    githubUrl: "[ADD GITHUB URL]",
    liveUrl: "[ADD LIVE DEMO URL IF AVAILABLE]",
    image: "/projects/it-support-overview.svg",
    screenshots: [
      { src: "/projects/it-support-login.svg", alt: "Login page placeholder", caption: "Login page — replace with the real project screenshot." },
      { src: "/projects/it-support-dashboard.svg", alt: "Dashboard placeholder", caption: "Dashboard — replace with the real project screenshot." },
      { src: "/projects/it-support-create.svg", alt: "Create ticket placeholder", caption: "Create ticket — replace with the real project screenshot." },
      { src: "/projects/it-support-list.svg", alt: "Ticket list placeholder", caption: "Ticket list — replace with the real project screenshot." },
      { src: "/projects/it-support-detail.svg", alt: "Ticket detail placeholder", caption: "Ticket details — replace with the real project screenshot." },
      { src: "/projects/it-support-db.svg", alt: "Database structure placeholder", caption: "Database structure — replace with the verified schema image." },
    ],
    sourceNote:
      "The portfolio brief references an additional project file as the authoritative source, but that project file was not included with this delivery. The case study below therefore uses only facts stated in the provided brief and leaves unsupported details editable.",
    caseStudy: {
      problem:
        "Internal IT support requests need a clear way to be created, tracked, prioritized, reviewed, and resolved without losing role boundaries or ticket context.",
      solution:
        "A responsive PHP/MySQL helpdesk workflow with authenticated access, role-based authorization, dashboard statistics, search and filters, ticket management, and resolution notes.",
      architecture:
        "Verified from the brief: PHP 8+ application layer, MySQL database, SQL access through PDO, and a browser-based HTML/CSS/JavaScript interface. Add deeper architecture details only after reviewing the real repository.",
      security:
        "The brief explicitly lists password hashing and verification, PDO prepared statements, output escaping, session protection, server-side validation, CSRF tokens, and server-side role checks.",
      challenges:
        "[ADD VERIFIED IMPLEMENTATION CHALLENGES FROM THE PROJECT SOURCE]",
      futureImprovements:
        "[ADD VERIFIED OR PLANNED FUTURE IMPROVEMENTS]",
    },
    ar: {
      title: "نظام إدارة تذاكر الدعم الفني",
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
      role: "[أضف دورك الموثق]",
      screenshots: [
        { src: "/projects/it-support-login.svg", alt: "صورة مؤقتة لصفحة تسجيل الدخول", caption: "صفحة تسجيل الدخول — استبدلها بصورة المشروع الفعلية." },
        { src: "/projects/it-support-dashboard.svg", alt: "صورة مؤقتة للوحة التحكم", caption: "لوحة التحكم — استبدلها بصورة المشروع الفعلية." },
        { src: "/projects/it-support-create.svg", alt: "صورة مؤقتة لإنشاء تذكرة", caption: "إنشاء تذكرة — استبدلها بصورة المشروع الفعلية." },
        { src: "/projects/it-support-list.svg", alt: "صورة مؤقتة لقائمة التذاكر", caption: "قائمة التذاكر — استبدلها بصورة المشروع الفعلية." },
        { src: "/projects/it-support-detail.svg", alt: "صورة مؤقتة لتفاصيل التذكرة", caption: "تفاصيل التذكرة — استبدلها بصورة المشروع الفعلية." },
        { src: "/projects/it-support-db.svg", alt: "صورة مؤقتة لهيكل قاعدة البيانات", caption: "هيكل قاعدة البيانات — استبدله بصورة المخطط الموثق." },
      ],
      sourceNote: "تشير مواصفات الـPortfolio إلى ملف مشروع إضافي بوصفه المصدر الأساسي، لكنه لم يكن مرفقًا مع هذه النسخة؛ لذلك تعتمد دراسة الحالة هنا فقط على المعلومات المذكورة صراحة، وتبقى التفاصيل غير الموثقة قابلة للتعديل.",
      caseStudy: {
        problem: "تحتاج طلبات الدعم الفني الداخلية إلى طريقة واضحة للإنشاء والتتبع وتحديد الأولوية والمراجعة والحل مع الحفاظ على حدود الصلاحيات وسياق كل تذكرة.",
        solution: "نظام Helpdesk متجاوب باستخدام PHP وMySQL مع تسجيل دخول وصلاحيات حسب الدور وإحصائيات ولوحات بحث وتصفية وإدارة للتذاكر وملاحظات للحل.",
        architecture: "الموثق من المواصفات: طبقة تطبيق PHP 8+، وقاعدة بيانات MySQL، والوصول إلى SQL عبر PDO، وواجهة متصفح باستخدام HTML وCSS وJavaScript. أضف تفاصيل أعمق فقط بعد مراجعة المستودع الفعلي.",
        security: "تذكر المواصفات صراحة تشفير كلمات المرور والتحقق منها، وPDO Prepared Statements، وOutput Escaping، وحماية Sessions، والتحقق من البيانات على الخادم، وCSRF Tokens، والتحقق من الصلاحيات في الخادم.",
        challenges: "[أضف تحديات التنفيذ الموثقة من مصدر المشروع]",
        futureImprovements: "[أضف التحسينات المستقبلية الموثقة أو المخطط لها]",
      },
    },
  },
  {
    slug: "inteleye",
    title: "INTELEYE",
    category: ["AI", "Web Development"],
    featured: true,
    shortDescription:
      "An AI-focused customer review analysis project centered on turning customer feedback into useful analytics and dashboard insights.",
    description:
      "INTELEYE is presented here only with the capabilities explicitly requested in the supplied brief: artificial intelligence, customer review analysis, data analytics, dashboard design, web development, and user experience.",
    technologies: ["[ADD VERIFIED TECHNOLOGIES FROM PROJECT FILES]"],
    features: [
      "Artificial intelligence focus",
      "Customer review analysis",
      "Data analytics",
      "Dashboard design",
      "Web development",
      "User experience",
    ],
    role: "[ADD YOUR VERIFIED ROLE]",
    githubUrl: "[ADD GITHUB URL]",
    liveUrl: "[ADD LIVE WEBSITE URL]",
    image: "/projects/inteleye-overview.svg",
    screenshots: [
      { src: "/projects/inteleye-dashboard.svg", alt: "INTELEYE dashboard placeholder", caption: "Dashboard — replace with a verified INTELEYE screenshot." },
      { src: "/projects/inteleye-analysis.svg", alt: "INTELEYE analysis placeholder", caption: "Analysis view — replace with a verified project screenshot." },
    ],
    sourceNote:
      "No INTELEYE project files were attached with the portfolio brief, so model names, datasets, APIs, accuracy metrics, customers, revenue, usage numbers, and production claims are intentionally omitted.",
    caseStudy: {
      problem:
        "[ADD THE VERIFIED CUSTOMER PROBLEM FROM INTELEYE PROJECT MATERIALS]",
      solution:
        "AI-assisted analysis of customer reviews with analytics and dashboard-oriented presentation, as described in the supplied brief.",
      architecture:
        "[ADD VERIFIED ARCHITECTURE FROM PROJECT FILES]",
      security:
        "[ADD ONLY VERIFIED SECURITY MEASURES FROM PROJECT FILES]",
      challenges:
        "[ADD VERIFIED KEY CHALLENGES FROM PROJECT FILES]",
      futureImprovements:
        "[ADD VERIFIED OR PLANNED FUTURE IMPROVEMENTS]",
    },
    ar: {
      title: "INTELEYE",
      shortDescription: "مشروع يركز على تحليل تقييمات العملاء بالذكاء الاصطناعي وتحويل الملاحظات إلى تحليلات ورؤى قابلة للعرض في لوحات المعلومات.",
      description: "يُعرض INTELEYE هنا بالقدرات المذكورة فقط في المواد المتوفرة: الذكاء الاصطناعي، وتحليل تقييمات العملاء، وتحليلات البيانات، وتصميم لوحات المعلومات، وتطوير الويب، وتجربة المستخدم.",
      features: [
        "التركيز على الذكاء الاصطناعي",
        "تحليل تقييمات العملاء",
        "تحليلات البيانات",
        "تصميم لوحات المعلومات",
        "تطوير الويب",
        "تجربة المستخدم",
      ],
      role: "[أضف دورك الموثق]",
      screenshots: [
        { src: "/projects/inteleye-dashboard.svg", alt: "صورة مؤقتة للوحة INTELEYE", caption: "لوحة المعلومات — استبدلها بصورة موثقة من INTELEYE." },
        { src: "/projects/inteleye-analysis.svg", alt: "صورة مؤقتة لتحليل INTELEYE", caption: "واجهة التحليل — استبدلها بصورة موثقة من المشروع." },
      ],
      sourceNote: "لم تكن ملفات مشروع INTELEYE مرفقة مع مواصفات الـPortfolio، لذلك تم تجنب ذكر أسماء نماذج أو مجموعات بيانات أو APIs أو نسب دقة أو عملاء أو إيرادات أو أرقام استخدام أو ادعاءات تشغيل Production غير موثقة.",
      caseStudy: {
        problem: "[أضف مشكلة العميل الموثقة من مواد مشروع INTELEYE]",
        solution: "تحليل مدعوم بالذكاء الاصطناعي لتقييمات العملاء مع تقديم النتائج بصيغة تحليلات ولوحات معلومات، وفقًا لما ورد في المواد المتوفرة.",
        architecture: "[أضف البنية التقنية الموثقة من ملفات المشروع]",
        security: "[أضف إجراءات الأمان الموثقة فقط من ملفات المشروع]",
        challenges: "[أضف التحديات الرئيسية الموثقة من ملفات المشروع]",
        futureImprovements: "[أضف التحسينات المستقبلية الموثقة أو المخطط لها]",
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
