import { 
    INavbarLinks,
    IHero,
    IAboutMe,
    IService,
    IContact,
    ISocialMedia,
    ICopyright
 } from '@/types';

export const navbarLinks: INavbarLinks = [
    { title: "الرئيسية", "id": "home" },
    { title: "من أنا", "id": "me" },
    { title: "الخدمات", "id": "service" },
    { title: "أعمالي", "id": "portfolio" },
    { title: "تواصل معي", "id": "contact" }
]

export const hero: IHero = {
    title: "موكـا ممادو",
    subtitle: "موقع عائلة ممادو",
    intro: "مقدمة الصفحة الرئيسية",
}

export const aboutMe: IAboutMe = {
    title: "عني",
    subtitle: "من أكون؟",
    skillsTitle: "مهاراتي",
    description: "أنا مطور ويب شغوف، أمتلك خبرة في بناء مواقع ديناميكية ومتجاوبة.",
    myData: "إليك بعض المعلومات عني..."
}

export const service: IService = {
    title: "خدمتي",
    subtitle: "مطور واجهات أمامية",
    services: [
        "تطوير صفحات الهبوط",
        "تطوير المواقع الشخصية",
        "تطوير تطبيقات الويب"
    ]
}

export const contact: IContact = {
    title: "تواصل معي",
    subtitle: "ابقَ على تواصل",
    form: {
      nameP: "اسمك",
      emailP: "بريدك الإلكتروني",
      messageP: "رسالتك",
      submitBtn: "إرسال"
    }
}

export const accounts: ISocialMedia = {
    fcb: "https://www.facebook.com",
    ins: "https://www.instagram.com",
    wts: "https://www.whatsapp.com",
    x: "https://www.twitter.com",
    lin: "https://www.linkedin.com"
}

export const copyrightMessage: ICopyright = "موكا ممادو جميع الحقوق محفوظة."