
// Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☾" : "☀";

});


// Language Toggle

const languageToggle = document.getElementById("language-toggle");

let isArabic = false;

const translations = [

    // 2B Marketing Project Translation

    ["#marketing-project .project-category",
    "Business Intelligence",
    "ذكاء الأعمال"],

    ["#marketing-project .project-type",
    "Course Project",
    "مشروع تدريبي"],

    ["#marketing-project .project-summary",
    "A Power BI analysis of marketing campaigns, advertising efficiency, customer segments, and budget allocation to identify business problems and recommend data-driven actions.",
    "تحليل الحملات التسويقية وكفاءة الإعلان وشرائح العملاء وتوزيع الميزانية باستخدام Power BI، لتحديد مشكلات الأعمال وتقديم توصيات مبنية على البيانات."],

    // Dream Sales Project Translation

    ["#dream-project .project-category",
    "Business Intelligence",
    "ذكاء الأعمال"],

    ["#dream-project .project-type",
    "Course Project",
    "مشروع تدريبي"],

    ["#dream-project .project-summary",
    "A four-page Power BI report analyzing sales performance, profitability, discount strategies, customer behavior, and store performance.",
    "تقرير مكون من أربع صفحات باستخدام Power BI لتحليل أداء المبيعات والربحية والخصومات وسلوك العملاء وأداء الفروع."],

    // Bank Misr Project Translation

    ['.project-card[data-category="analytics"] .project-category',
    "Data Analytics",
    "تحليل البيانات"],

    ['.project-card[data-category="analytics"] .project-type',
    "Course Project",
    "مشروع تدريبي"],

    ['.project-card[data-category="analytics"] .project-summary',
    "An Excel-based analysis of banking transactions, customer activity, account balances, and channel performance to support data-driven business decisions.",
    "تحليل الأداء المصرفي باستخدام Excel، يشمل المعاملات ونشاط العملاء وأرصدة الحسابات وأداء القنوات المصرفية لدعم اتخاذ القرارات المبنية على البيانات."],
                          
    // Projects Section Translation

    ["#projects .section-label",
    "05 / PROJECTS",
    "05 / المشاريع"],

    ["#projects .section-title",
    "Ideas into Reality.",
    "من الأفكار إلى الواقع."],

    [".projects-description",
    "A collection of projects reflecting my journey in data analytics, information systems, and technology.",
    "مجموعة من المشاريع التي تعكس رحلتي في تحليل البيانات ونظم المعلومات والتقنية."],

    ['.filter-btn[data-filter="all"]',
    "All Projects",
    "جميع المشاريع"],

    ['.filter-btn[data-filter="analytics"]',
    "Data Analytics",
    "تحليل البيانات"],

    ['.filter-btn[data-filter="bi"]',
    "Business Intelligence",
    "ذكاء الأعمال"],

    ['.filter-btn[data-filter="systems"]',
    "System Development",
    "تطوير الأنظمة"],

    // Nature Watch Card Translation

    ['.project-card[data-category="systems"] .project-category',
    "System Development",
    "تطوير الأنظمة"],

    ['.project-card[data-category="systems"] .project-type',
    "Graduation Project",
    "مشروع تخرج"],

    ['.project-card[data-category="systems"] .project-summary',
    "An AI-powered mobile application designed to support wildlife conservation and endangered species reporting in Saudi Arabia.",
    "تطبيق للهواتف الذكية مدعوم بالذكاء الاصطناعي، يهدف إلى حماية الحياة الفطرية والإبلاغ عن الحيوانات المهددة بالانقراض في المملكة العربية السعودية."],

    [".project-link span",
    "View Project",
    "استعراض المشروع"],
    
    // Experience Translation

    ["#experience .section-label",
    "04 / EXPERIENCE",
    "04 / الخبرات المهنية"],

    ["#experience .section-title",
    "Turning Knowledge into Impact.",
    "من المعرفة إلى الأثر."],

    [".experience-label",
    "COOPERATIVE TRAINING",
    "التدريب التعاوني"],

    [".company-info h3",
    "SME Bank",
    "بنك المنشآت الصغيرة والمتوسطة"],

    [".department-name",
    "Business Sector",
    "قطاع الأعمال"],

    [".training-date",
    "Feb 2026 – Jun 2026",
    "فبراير 2026 – يونيو 2026"],

    [".training-location",
    "Riyadh, Saudi Arabia",
    "الرياض، المملكة العربية السعودية"],

    [".experience-description",
    "Contributed to data analysis, portfolio monitoring, and performance reporting within the Business Sector, with a focus on the Agency Program and its financing partners.",
    "ساهمت في تحليل البيانات ومتابعة المحافظ التمويلية وإعداد تقارير الأداء ضمن قطاع الأعمال، مع التركيز على برنامج الوكالة وشركائه التمويليين."],

    [".contributions-title",
    "Key Contributions",
    "أبرز المساهمات"],

    [".contribution-card:nth-child(1) h4",
    "KPI Dashboards",
    "لوحات مؤشرات الأداء"],

    [".contribution-card:nth-child(1) p",
    "Developed Excel dashboards to track key performance indicators and compare partner performance.",
    "تطوير لوحات معلومات باستخدام Excel لمتابعة مؤشرات الأداء الرئيسية ومقارنة أداء الشركاء."],

    [".contribution-card:nth-child(2) h4",
    "Data Management",
    "إدارة البيانات"],

    [".contribution-card:nth-child(2) p",
    "Cleaned, validated, and organized financial and operational data to support accurate reporting.",
    "تنظيف البيانات المالية والتشغيلية والتحقق من صحتها وتنظيمها لدعم دقة التقارير."],

    [".contribution-card:nth-child(3) h4",
    "Portfolio Analysis",
    "تحليل المحافظ التمويلية"],

    [".contribution-card:nth-child(3) p",
    "Analyzed financing portfolios, disbursements, outstanding balances, and non-performing loans.",
    "تحليل المحافظ التمويلية ومبالغ التمويل المصروفة والأرصدة القائمة والقروض المتعثرة."],

    [".contribution-card:nth-child(4) h4",
    "Business Reporting",
    "تقارير الأعمال"],

    [".contribution-card:nth-child(4) p",
    "Prepared performance reports and supported the monitoring of financing partners.",
    "إعداد تقارير الأداء والمساهمة في متابعة أداء الشركاء التمويليين."],

    [".tools-title",
    "Tools & Methods",
    "الأدوات والأساليب"],

    [".experience-tools span:nth-child(2)",
    "PivotTables",
    "الجداول المحورية"],

    [".experience-tools span:nth-child(3)",
    "Data Analysis",
    "تحليل البيانات"],

    [".experience-tools span:nth-child(4)",
    "Data Validation",
    "التحقق من صحة البيانات"],

    [".experience-tools span:nth-child(5)",
    "KPI Monitoring",
    "متابعة مؤشرات الأداء"],

    [".experience-tools span:nth-child(6)",
    "Performance Reporting",
    "إعداد تقارير الأداء"],

    // Education Translation

    ["#education .section-label",
    "03 / EDUCATION",
    "03 / التعليم"],

    ["#education .section-title",
    "Built on Knowledge.",
    "أساس من المعرفة."],

    [".degree-label",
    "BACHELOR'S DEGREE",
    "درجة البكالوريوس"],

    [".university-info h3",
    "Information Systems",
    "نظم المعلومات"],

    [".university-name",
    "Imam Mohammad Ibn Saud Islamic University",
    "جامعة الإمام محمد بن سعود الإسلامية"],

    [".education-detail:nth-of-type(3) span",
    "College of Computer and Information Sciences",
    "كلية علوم الحاسب والمعلومات"],

    [".education-detail:last-child span",
    "Riyadh, Saudi Arabia",
    "الرياض، المملكة العربية السعودية"],

    [".academic-title",
    "Academic Foundation",
    "الأساس الأكاديمي"],

    [".academic-card:nth-child(1) span",
    "Database Management",
    "إدارة قواعد البيانات"],

    [".academic-card:nth-child(2) span",
    "Business & Systems Analysis",
    "تحليل الأعمال والأنظمة"],

    [".academic-card:nth-child(3) span",
    "Business Intelligence",
    "ذكاء الأعمال"],

    [".academic-card:nth-child(4) span",
    "Programming & Development",
    "البرمجة والتطوير"],

    [".academic-card:nth-child(5) span",
    "ERP & Enterprise Architecture",
    "تخطيط موارد المؤسسات والبنية المؤسسية"],

    [".academic-card:nth-child(6) span",
    "IT Project Management",
    "إدارة المشاريع التقنية"],

    [".academic-card:nth-child(7) span",
    "Cybersecurity & Information Security",
    "الأمن السيبراني وأمن المعلومات"],

    [".academic-card:nth-child(8) span",
    "Business & Finance",
    "الأعمال والمالية"],
    
    // My Journey Translation

    ["#journey .section-label",
    "02 / MY JOURNEY",
    "02 / رحلتي"],

    ["#journey .section-title",
    "From Curiosity to Purpose.",
    "من الفضول إلى الهدف."],

    [".journey-item:nth-child(1) .journey-date",
    "University Journey",
    "الرحلة الجامعية"],

    [".journey-item:nth-child(1) h3",
    "Where It All Began",
    "حيث بدأت الرحلة"],

    [".journey-item:nth-child(1) p",
    "Studying Information Systems at Imam Mohammad Ibn Saud Islamic University and exploring the connection between business and technology.",
    "دراسة نظم المعلومات في جامعة الإمام محمد بن سعود الإسلامية، واستكشاف العلاقة بين الأعمال والتقنية."],

    [".journey-item:nth-child(2) h3",
    "Technology with Purpose",
    "تقنية ذات هدف"],

    [".journey-item:nth-child(2) p",
    "Developing Nature Watch, an AI-powered wildlife conservation application.",
    "تطوير تطبيق Nature Watch لحماية الحياة الفطرية باستخدام الذكاء الاصطناعي."],

    [".journey-item:nth-child(3) h3",
    "From Theory to Practice",
    "من المعرفة إلى التطبيق"],

    [".journey-item:nth-child(3) p",
    "Applying data analysis and performance monitoring skills during my cooperative training at SME Bank.",
    "تطبيق مهارات تحليل البيانات ومتابعة الأداء خلال التدريب التعاوني في بنك المنشآت الصغيرة والمتوسطة."],

    [".journey-item:nth-child(4) .journey-date",
    "2026 — Present",
    "2026 — الآن"],

    [".journey-item:nth-child(4) h3",
    "Continuous Growth",
    "التطور المستمر"],

    [".journey-item:nth-child(4) p",
    "Developing my analytical and technical skills through practical projects and continuous learning.",
    "تطوير مهاراتي التحليلية والتقنية من خلال المشاريع العملية والتعلم المستمر."],

    // About Me Translation

    ["#about .section-label",
    "01 / ABOUT ME",
    "01 / نبذة عني"],

    ["#about .section-title",
    "Beyond the Numbers.",
    "ما وراء الأرقام."],

    [".about-intro",
    "I'm Aseel Aloud, an Information Systems graduate with a passion for data analytics, business intelligence, and technology.",
    "أنا أسيل العود، خريجة نظم معلومات، شغوفة بتحليل البيانات وذكاء الأعمال والتقنية."],

    [".about-description",
    "I enjoy exploring data, understanding the reasons behind performance changes, and transforming complex information into clear, meaningful insights that support better decisions.",
    "أستمتع باستكشاف البيانات وفهم أسباب تغير الأداء، وتحويل المعلومات المعقدة إلى رؤى واضحة وذات قيمة تدعم اتخاذ قرارات أفضل."],

    [".about-card:nth-child(1) h3",
    "Data Analytics",
    "تحليل البيانات"],

    [".about-card:nth-child(1) p",
    "Turning data into insights.",
    "تحويل البيانات إلى رؤى ذات قيمة."],

    [".about-card:nth-child(2) h3",
    "Business Intelligence",
    "ذكاء الأعمال"],

    [".about-card:nth-child(2) p",
    "Visualizing performance.",
    "عرض الأداء بصورة مرئية."],

    [".about-card:nth-child(3) h3",
    "Information Systems",
    "نظم المعلومات"],

    [".about-card:nth-child(3) p",
    "Connecting business and technology.",
    "ربط الأعمال بالتقنية."],

    [".about-card:nth-child(4) h3",
    "Problem Solving",
    "حل المشكلات"],

    [".about-card:nth-child(4) p",
    "Finding practical solutions.",
    "إيجاد حلول عملية."],
    [".brand span:last-child", "Aseel Aloud", "أسيل العود"],
    ['.nav-links a[href="#home"]', "Home", "الرئيسية"],
    ['.nav-links a[href="#about"]', "About", "نبذة عني"],
    ['.nav-links a[href="#journey"]', "Journey", "رحلتي"],
    ['.nav-links a[href="#education"]', "Education", "التعليم"],
    ['.nav-links a[href="#experience"]', "Experience", "الخبرات"],
    ['.nav-links a[href="#projects"]', "Projects", "المشاريع"],
    ['.nav-links a[href="#skills"]', "Skills", "المهارات"],
    ['.nav-links a[href="#courses"]', "Learning", "التعلم المستمر"],
    ['.nav-links a[href="#contact"]', "Contact", "تواصل معي"],
    [".hero-label", "INFORMATION SYSTEMS · DATA ANALYTICS", "نظم المعلومات · تحليل البيانات"],
    [".hero h1", "Aseel Aloud", "أسيل العود"],
    [".hero-description",
    "An Information Systems graduate passionate about turning data into meaningful insights and connecting technology with business.",
    "خريجة نظم معلومات، شغوفة بتحويل البيانات إلى رؤى ذات قيمة وربط التقنية بالأعمال."],
    [".btn-primary", "Explore My Work ↗", "استعرض أعمالي ↗"],
    [".btn-secondary", "Download CV ↓", "تحميل السيرة الذاتية ↓"],
    [".glass-dashboard h3", "Data Analytics", "تحليل البيانات"],
    [".dashboard-footer span:first-child", "Data Visualization", "تصوير البيانات"],
    [".glass-line h3", "Performance Trends", "اتجاهات الأداء"],
    [".glass-line p", "Trend Analysis", "تحليل الاتجاهات"]
];

languageToggle.addEventListener("click", function () {

    isArabic = !isArabic;

    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    translations.forEach(([selector, en, ar]) => {
        document.querySelectorAll(selector).forEach(element => {
        element.textContent = isArabic ? ar : en;
    });
});

    document.querySelector(".hero h2").innerHTML = isArabic
        ? "من البيانات<br><span>إلى الرؤى.</span>"
        : "From Data<br><span>to Insights.</span>";

    languageToggle.textContent = isArabic ? "English" : "العربية";
// Restart Hero Animation

document.querySelectorAll(
    ".hero-content > *, .hero-visual, .chart-bars span, .glass-line polyline"
).forEach(element => {
    element.style.animationName = "none";
    void element.offsetWidth;
    element.style.animationName = "";
});
});

// Mobile Navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu when selecting a section

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Save User Preferences

themeToggle.addEventListener("click", function () {
    localStorage.setItem(
        "theme",
        document.body.classList.contains("light-mode")
            ? "light"
            : "dark"
    );
});

languageToggle.addEventListener("click", function () {
    localStorage.setItem(
        "language",
        isArabic ? "ar" : "en"
    );
});

// Restore User Preferences

if (localStorage.getItem("theme") === "light") {
    themeToggle.click();
}

if (localStorage.getItem("language") === "ar") {
    languageToggle.click();
}
// Initialize Icons

if (window.lucide) {
    lucide.createIcons();
}

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".section-header, .about-text, .about-card, .journey-item, .education-card, .academic-title, .academic-card, .experience-header, .experience-description, .contributions-title, .contribution-card, .tools-title, .experience-tools"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle(
                "visible",
                entry.isIntersecting
            );
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// Journey Timeline Progress

const journeyTimeline = document.querySelector(".journey-timeline");

function updateJourneyProgress() {

    const rect = journeyTimeline.getBoundingClientRect();

    const progress = Math.min(
        100,
        Math.max(
            0,
            ((window.innerHeight * 0.75 - rect.top)
            / rect.height) * 100
        )
    );

    journeyTimeline.style.setProperty(
        "--journey-progress",
        `${progress}%`
    );
}

window.addEventListener("scroll", updateJourneyProgress);
window.addEventListener("resize", updateJourneyProgress);

updateJourneyProgress();


// Project Category Filters

const projectFilterButtons = document.querySelectorAll(".filter-btn");
const portfolioProjectCards = document.querySelectorAll(".project-card");

projectFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        projectFilterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        portfolioProjectCards.forEach(card => {

            const category = card.dataset.category;

            const isVisible =
                selectedCategory === "all" ||
                category === selectedCategory;

            card.style.display = isVisible ? "" : "none";

        });

    });

});
