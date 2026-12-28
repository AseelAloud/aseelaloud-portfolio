
// Project Theme Toggle

const projectThemeBtn = document.getElementById("projectThemeBtn");

function applyProjectTheme(isLight) {

    document.body.classList.toggle("light-mode", isLight);

    localStorage.setItem("theme", isLight ? "light" : "dark");

    projectThemeBtn.innerHTML = isLight
        ? '<i data-lucide="moon"></i>'
        : '<i data-lucide="sun"></i>';

    lucide.createIcons();
}

projectThemeBtn.addEventListener("click", () => {

    const isLight = !document.body.classList.contains("light-mode");

    applyProjectTheme(isLight);

});

applyProjectTheme(
    localStorage.getItem("theme") === "light"
);


// Project Language Toggle

const projectLanguageBtn = document.getElementById("projectLanguageBtn");

const projectTranslations = [

    // Project Overview Translation

    ["#project-overview .section-label",
    "01 / PROJECT OVERVIEW",
    "01 / نظرة عامة على المشروع"],

    ["#project-overview .section-title",
    "Technology with Purpose.",
    "تقنية ذات هدف."],

    [".overview-intro",
    "Nature Watch is a graduation project developed to support the protection of endangered wildlife in Saudi Arabia.",
    "Nature Watch هو مشروع تخرج تم تطويره لدعم حماية الحيوانات المهددة بالانقراض في المملكة العربية السعودية."],

    [".overview-description",
    "The application combines artificial intelligence, location-based reporting, and educational content to encourage public participation in wildlife conservation and support coordination between authorities and rescue teams.",
    "يجمع التطبيق بين الذكاء الاصطناعي والإبلاغ باستخدام الموقع الجغرافي والمحتوى التعليمي، لتشجيع المشاركة المجتمعية في حماية الحياة الفطرية ودعم التنسيق بين الجهات المختصة وفرق الإنقاذ."],

    [".overview-feature:nth-child(1) h3",
    "AI Identification",
    "التعرف بالذكاء الاصطناعي"],

    [".overview-feature:nth-child(1) p",
    "Animal species recognition.",
    "التعرف على أنواع الحيوانات."],

    [".overview-feature:nth-child(2) h3",
    "Digital Reporting",
    "الإبلاغ الرقمي"],

    [".overview-feature:nth-child(2) p",
    "Location-based wildlife reporting.",
    "الإبلاغ باستخدام الموقع الجغرافي."],

    [".overview-feature:nth-child(3) h3",
    "Public Awareness",
    "التوعية المجتمعية"],

    [".overview-feature:nth-child(3) p",
    "Educational wildlife content.",
    "محتوى تعليمي عن الحياة الفطرية."],

    [".overview-feature:nth-child(4) h3",
    "Collaboration",
    "التعاون والتنسيق"],

    [".overview-feature:nth-child(4) p",
    "Connecting users, authorities, and rescue teams.",
    "ربط المستخدمين والجهات المختصة وفرق الإنقاذ."],



    [".back-to-portfolio span",
     "Back to Portfolio",
     "العودة إلى الملف الشخصي"],

    [".project-hero-label",
     "GRADUATION PROJECT / SYSTEM DEVELOPMENT",
     "مشروع تخرج / تطوير الأنظمة"],

    [".project-hero-subtitle",
     "Technology for Wildlife Conservation.",
     "التقنية لحماية الحياة الفطرية."],

    [".project-hero-description",
     "An AI-powered mobile application designed to support endangered species protection in Saudi Arabia.",
     "تطبيق للهواتف الذكية مدعوم بالذكاء الاصطناعي، يهدف إلى دعم حماية الحيوانات المهددة بالانقراض في المملكة العربية السعودية."],

    [".project-cover-caption",
     "Conceptual project artwork.",
     "تصميم توضيحي للمشروع مولّد بالذكاء الاصطناعي."],

    [".project-fact:nth-child(1) span",
     "Project Type",
     "نوع المشروع"],

    [".project-fact:nth-child(1) h3",
     "Graduation Project",
     "مشروع تخرج"],

    [".project-fact:nth-child(2) span",
     "Methodology",
     "منهجية التطوير"],

    [".project-fact:nth-child(2) h3",
     "Waterfall",
     "الشلال (Waterfall)"],

    [".project-fact:nth-child(3) span",
     "Platform",
     "منصة التشغيل"],

    [".project-fact:nth-child(4) span",
     "Development",
     "نوع العمل"],

    [".project-fact:nth-child(4) h3",
     "Team Project",
     "مشروع جماعي"],

];

function applyProjectLanguage(lang) {

    const isArabic = lang === "ar";

    document.documentElement.lang = lang;

    localStorage.setItem("language", lang);

    document.documentElement.dir = isArabic
        ? "rtl"
        : "ltr";

    projectLanguageBtn.textContent = isArabic
        ? "English"
        : "العربية";

    projectTranslations.forEach(([selector, en, ar]) => {

        document.querySelectorAll(selector).forEach(element => {

            element.textContent = isArabic ? ar : en;

        });

    });

}

projectLanguageBtn.addEventListener("click", () => {

    const currentLanguage = document.documentElement.lang;

    applyProjectLanguage(
        currentLanguage === "ar" ? "en" : "ar"
    );

});

applyProjectLanguage(
    localStorage.getItem("language") || "en"
);

// Project Scroll Animation

const projectRevealElements = document.querySelectorAll(
    ".project-hero-label, .project-hero-title, " +
    ".project-hero-subtitle, .project-hero-description, " +
    ".project-hero-cover, .project-fact, " +
    ".project-detail-section .section-header, " +
    ".project-overview-text, .overview-feature"
);

const projectObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            entry.target.classList.toggle(
                "project-visible",
                entry.isIntersecting
            );

        });

    },
    {
        threshold: 0.1
    }
);

projectRevealElements.forEach(element => {

    element.classList.add("project-reveal");

    projectObserver.observe(element);

});


// =================================
// Additional Nature Watch Translations
// =================================

projectTranslations.push(

    ["#project-problem .section-label",
     "02 / PROBLEM & OBJECTIVES",
     "02 / المشكلة والأهداف"],

    ["#project-problem .section-title",
     "Why Nature Watch?",
     "لماذا Nature Watch؟"],

    [".problem-title",
     "The Challenge",
     "التحدي"],

    [".problem-description",
     "Endangered wildlife in Saudi Arabia faces increasing threats, including illegal hunting and limited public awareness.",
     "تواجه الحيوانات المهددة بالانقراض في المملكة العربية السعودية تهديدات متزايدة، تشمل الصيد غير المشروع ومحدودية الوعي المجتمعي."],

    [".problem-item:nth-child(1) span",
     "Limited public awareness",
     "محدودية الوعي المجتمعي"],

    [".problem-item:nth-child(2) span",
     "Difficulty identifying endangered species",
     "صعوبة التعرف على الحيوانات المهددة بالانقراض"],

    [".problem-item:nth-child(3) span",
     "Slow and fragmented reporting processes",
     "بطء وتشتت إجراءات الإبلاغ"],

    [".objectives-title",
     "Project Objectives",
     "أهداف المشروع"],

    [".objective-item:nth-child(1) p",
     "AI-powered species identification",
     "التعرف على أنواع الحيوانات باستخدام الذكاء الاصطناعي"],

    [".objective-item:nth-child(2) p",
     "Simplify wildlife reporting",
     "تسهيل الإبلاغ عن الحالات المتعلقة بالحياة الفطرية"],

    [".objective-item:nth-child(3) p",
     "Enable report status tracking",
     "إتاحة متابعة حالة البلاغات"],

    [".objective-item:nth-child(4) p",
     "Raise public awareness",
     "رفع مستوى الوعي المجتمعي"],

    [".objective-item:nth-child(5) p",
     "Support wildlife conservation",
     "دعم حماية الحياة الفطرية"]

);


// =================================
// Automatic Bilingual Content
// =================================

const bilingualElements = document.querySelectorAll("[data-ar]");

bilingualElements.forEach(element => {

    element.dataset.en = element.textContent.trim();

});

function translateAdditionalContent() {

    const isArabic =
        document.documentElement.lang === "ar";

    bilingualElements.forEach(element => {

        element.textContent = isArabic
            ? element.dataset.ar
            : element.dataset.en;

    });

}

projectLanguageBtn.addEventListener(
    "click",
    translateAdditionalContent
);

applyProjectLanguage(
    localStorage.getItem("language") || "en"
);

translateAdditionalContent();


// =================================
// Additional Scroll Animations
// =================================

const additionalRevealElements = document.querySelectorAll(

    ".problem-card, .objectives-title, " +
    ".objective-item, .nw-intro, .nw-subtitle, " +
    ".nw-card, .nw-research-highlight, " +
    ".nw-step, .nw-tags, .nw-note, " +
    ".nw-poster, .nw-media-link, " +
    ".nw-video, .nw-closing"

);

additionalRevealElements.forEach(element => {

    element.classList.add("project-reveal");

    projectObserver.observe(element);

});

if (window.lucide) {

    lucide.createIcons();

}

// Analytics Project Animations

document.querySelectorAll(
    ".bank-kpi, .bank-dashboard, " +
    ".bank-hero-subtitle, .bank-hero-description"
).forEach(element => {

    element.classList.add("project-reveal");

    projectObserver.observe(element);

});