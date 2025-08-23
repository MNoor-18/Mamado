interface NavbarLink {
    title: string;
    id: string
}

export type INavbarLinks =  NavbarLink[];

// THIS FOR CONSTANTS DATA
export interface IHero {
    title: string;
    subtitle: string;
    intro: string;
}

export interface IAboutMe {
    title: string;
    subtitle: string;
    skillsTitle: string;
    description: string;
    myData: string;
}

export interface IAchievement {
    title: string;
    description: string;
    imageSRC: string
}

export interface IAchievements {
    title: string;
    theAchievements: IAchievement[]
}

export interface IService {
    title: string;
    subtitle: string;
    services: string[]
}

export interface IContact {
    title: string;
    subtitle: string;
    label?: string;
    form: {
        nameP: string;
        emailP: string;
        messageP: string;
        submitBtn: string;
    };
}

export interface ISocialMedia {
    fcb: string;
    ins: string;
    wts: string;
    x: string;
    lin: string;
}

export type ICopyright = string;