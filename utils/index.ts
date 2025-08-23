"use client";

export const locale: string = localStorage.getItem("sevedLang") || window.navigator.language || "ar";

export const currentLanguage: string = locale.includes("ar") ? "ar" : "en";

export const isItArabic: boolean = currentLanguage === "ar" ? true : false
