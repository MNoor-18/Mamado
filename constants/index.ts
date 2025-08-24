import { 
    INavbarLinks,
    IHero,
    IAboutMe,
    IService,
    IAchievements,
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
    intro: "نؤمن أن الإنترنت اليوم هو نافذة للتواصل والمعرفة، لذلك حرصنا أن يكون موقعنا نقطة بداية لكم لاكتشاف المزيد. رسالتنا هي أن نكون قريبين من اهتماماتكم، وأن نضع بين أيديكم أداة مفيدة تضيف قيمة حقيقية في حياتكم اليومية.",
}

export const achievements: IAchievements = {
    title: "إنجازاتي",
    theAchievements: [
        {
            title: "إنجاز 1",
            description: "وصف الإنجاز 1",
            imageSRC: "/irover.png"
        },
        {
            title: "إنجاز 2",
            description: "وصف الإنجاز 2",
            imageSRC: "/irover.png"
        },
        {
            title: "إنجاز 3",
            description: "وصف الإنجاز 3",
            imageSRC: "/irover.png"
        }
    ]
}

export const service: IService = {
    title: "خدماتي",
    subtitle: "التخصص",
    services: [
        "وصف الخدمة المقدمة",
        "وصف الخدمة المقدمة",
        "وصف الخدمة المقدمة"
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