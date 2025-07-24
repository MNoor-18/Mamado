// Slangs means Single values languages words
interface Slangs {
    ar: string,
    en: string,
}

interface Link {
    title: string;
    id: string
}

export interface INavlinks {
    en: Link[];
    ar: Link[];
}

export interface IDeveloper {
    name: Slangs;
    fullName: Slangs;
    intro1: Slangs;
    intro2: Slangs;    
    description: Slangs;
    phone: Slangs;
    email: Slangs;
    location: Slangs;
    generalTitle: Slangs;
    specialization: Slangs;
}

export interface IAboutMe {
    title: Slangs;
    subtitle: Slangs;
    skillsTitle: Slangs;
    description: Slangs;
    myData: Slangs;
}

interface Skill {
    name: string;
    img: string;
    info: Slangs;
}

export type Skills = Skill[];

export interface IService {
    title: Slangs;
    subtitle: Slangs;
    services: Slangs[]
}

export interface IPortfolio {
    title: Slangs;
    projects: {
        name: Slangs;
        imgSrc: string;
        description: Slangs;
        link: string;
    }[];
}
export interface IContact {
    title: Slangs;
    subtitle: Slangs;
    label?: Slangs;
    form: {
        nameP: Slangs;
        emailP: Slangs;
        messageP: Slangs;
        submitBtn: Slangs;
    };
}

export interface ISocialMedia {
    fcb: string;
    ins: string;
    wts: string;
    x: string;
    lin: string;
};
export type ICopyrightMessage = Slangs;

