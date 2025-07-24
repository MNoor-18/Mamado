import {
    IAboutMe,
    IDeveloper,
    INavlinks,
    Skills,
    IService,
    IPortfolio,
    IContact,
    ISocialMedia,
    ICopyrightMessage

} from '@/types';

const NavbarLinks:INavlinks = {
    ar: [
        {
            title: "الرئيسية",
            id: "/"
        },
        {
            title: "من أنا",
            id: "/"
        },
        {
            title: "تواصل معي",
            id: "/"
        },
        {
            title: "الخدمة",
            id: "/"
        },
        {
            title: "أعمالي",
            id: "/"
        },
        // {
        //     title: "مساحتي الخاصة",
        //     id: ""
        // },
    ],
    en: [
        {
            title: "Home",
            id: "/"
        },
        {
            title: "About Me",
            id: "/"
        },
        {
            title: "Contact",
            id: "/"
        },
        {
            title: "Service",
            id: "/"
        },
        {
            title: "Portfolio",
            id: "/"
        },
        // {
        //     title: "My Own Space",
        //     id: "/"
        // },
    ]
}

const Developer: IDeveloper = {
    name: {
        en: "Mohamed Noor",
        ar: "مـحـمـد نــور"
    },
    fullName: {
        en: "Mohamed Noor Mohamed Ali",
        ar: "مـحمد نـور مـحمد علـي"
    },
    intro1: {
        en: "Web Developer",
        ar: "مطور ويب"
    },
    intro2: {
        en: "Web Developer",
        ar: "مطور ويب"
    },
    description: {
        en: "I am a web developer with a passion for creating dynamic and responsive websites.",
        ar: "أنا مطور ويب شغوف بإنشاء مواقع ويب ديناميكية ومتجاوبة."
    },
    phone: {
        en: "+966545354380",
        ar: "+966545354380"
    },
    email: {
        en: "alhwsawynwr@gmail.com",
        ar: "alhwsawynwr@gmail.com"
    },
    location: {
        en: "Alkhobar, Saudi Arabia",
        ar: "الخبر، المملكة العربية السعودية"
    },
    generalTitle: {
        en: "Software Developer",
        ar: "مطور برمجيات"
    },
    specialization: {
        en: "Web Development",
        ar: "تطوير الويب"
    }
}

const AboutMeData: IAboutMe = {
    title: {
        en: "About Me",
        ar: "عني"
    },
    subtitle: {
        en: "Who Am I?",
        ar: "من أنا؟"
    },
    skillsTitle: {
        en: "My Skills",
        ar: "مـهـاراتـي"
    },
    description: {
        en: "I am a passionate web developer with experience in building dynamic and responsive websites.",
        ar: "أنا مطور ويب شغوف ولدي خبرة في بناء مواقع ويب ديناميكية ومتجاوبة."
    },
    myData: {
        en: "Here is some information about me...",
        ar: "إليك بعض المعلومات عني..."
    }
}

const mySkills: Skills = [
    {
        name: "HTML",
        img: "/html.svg",
        info: {
            en: "HTML is the standard markup language for creating web pages.",
            ar: "HTML هي لغة الترميز القياسية لإنشاء صفحات الويب."
        }
    },
    {
        name: "CSS",
        img: "/css.svg",
        info: {
            en: "CSS is a style sheet language used for describing the presentation of a document written in HTML.",
            ar: "CSS هي لغة تنسيق تستخدم لوصف عرض مستند مكتوب بلغة HTML."
        }
    },
    {
        name: "JavaScript",
        img: "/javascript.svg",
        info: {
            en: "JavaScript is a versatile programming language used for web development.",
            ar: "جافا سكريبت هي لغة برمجة متعددة الاستخدامات تُستخدم في تطوير الويب."
        }
    },
    {
        name: "React",
        img: "/react.svg",
        info: {
            en: "React is a JavaScript library for building user interfaces.",
            ar: "React هي مكتبة JavaScript لبناء واجهات المستخدم."
        }
    },
    {
        name: "Next.js",
        img: "/nextjs.svg",
        info: {
            en: "Next.js is a React framework for building server-side rendered applications.",
            ar: "Next.js هو إطار عمل React لبناء تطبيقات يتم تقديمها من جانب الخادم."
        }
    },
    {
        name: "Tailwind CSS",
        img: "/tailwind.svg",
        info: {
            en: "Tailwind CSS is a utility-first CSS framework for creating custom designs.",
            ar: "Tailwind CSS هو إطار عمل CSS يعتمد على المرافق لإنشاء تصميمات مخصصة."
        }
    },
    {
        name: "Typescript",
        img: "/typescript.svg",
        info: {
            en: "TypeScript is a superset of JavaScript that adds static types.",
            ar: "TypeScript هو مجموعة فرعية من JavaScript تضيف أنواع ثابتة."
        }
    },
    {
        name: "Git",
        img: "/git.svg",
        info: {
            en: "CSS is a style sheet language used for describing the presentation of a document written in HTML.",
            ar: "CSS هي لغة تنسيق تستخدم لوصف عرض مستند مكتوب بلغة HTML."
        }
    },
    {
        name: "Github",
        img: "/github.svg",
        info: {
            en: "CSS is a style sheet language used for describing the presentation of a document written in HTML.",
            ar: "CSS هي لغة تنسيق تستخدم لوصف عرض مستند مكتوب بلغة HTML."
        }
    },
]

const ServiceData: IService = {
    title: {
        en: "My Services",
        ar: "خدماتي"
    },
    subtitle: {
        en: "Frontend Developer",
        ar: "مطور الواجهة الأمامية"
    },
    services: [
        {
            en: "landing page development",
            ar: "تطوير صفحات الهبوط"
        },
        {
            en: "personal website development",
            ar: "تطوير موقع شخصي"
        },
        {
            en: "web app development",
            ar: "تطوير تطبيقات الويب"
        }
    ]
}

const PortfolioData: IPortfolio = {
    title: {
        en: "My Portfolio",
        ar: "محفظتي"
    },
    projects: [
        {
            imgSrc: "/images/irover.png",
            name: {
                en: "I Rover",
                ar: "أنا روفر"
            },
            description: {
                en: "A revolutionary app for pet owners.",
                ar: "تطبيق ثوري لمالكي الحيوانات الأليفة."
            },
            link: "/"
        },
        {
            imgSrc: "/images/irover.png",
            name: {
                en: "I Rover",
                ar: "أنا روفر"
            },
            description: {
                en: "A revolutionary app for pet owners.",
                ar: "تطبيق ثوري لمالكي الحيوانات الأليفة."
            },
            link: "/"
        },
        {
            imgSrc: "/images/irover.png",
            name: {
                en: "I Rover",
                ar: "أنا روفر"
            },
            description: {
                en: "A revolutionary app for pet owners.",
                ar: "تطبيق ثوري لمالكي الحيوانات الأليفة."
            },
            link: "/"
        },
    ]
}

const ContactData: IContact = {
    title: {
        en: "Contact Me",
        ar: "تواصل معي"
    },
    subtitle: {
        en: "Get in Touch",
        ar: "ابق على تواصل"
    },
    form: {
        nameP: {
            en: "Your Name",
            ar: "اسمك"
        },
        emailP: {
            en: "Your Email",
            ar: "بريدك الإلكتروني"
        },
        messageP: {
            en: "Your Message",
            ar: "اكتب رسالتك"
        },
        submitBtn: {
            en: "Submit",
            ar: "إرسال"
        }
    }
}

const SocialMediaLinks: ISocialMedia = {
    fcb: "https://www.facebook.com",
    ins: "https://www.instagram.com",
    wts: "https://www.whatsapp.com",
    x: "https://www.twitter.com",
    lin: "https://www.linkedin.com"
};

const copyrightMessage: ICopyrightMessage = {
    en: " Muhammad Noor Al-Hawsawi. All rights reserved.",
    ar: "جميع الحقوق محفوظة محمد نور الهوساوي"
}

export {
    NavbarLinks,
    Developer,
    AboutMeData,
    mySkills,
    ServiceData,
    PortfolioData,
    ContactData,
    SocialMediaLinks,
    copyrightMessage
}