import type { PortfolioContent } from "../types";

export const portfolio = {
  cover: {
    name: "[PENDIENTE]",
    title: "Telecommunications Technologies Engineering student",
    affiliation: "University of Vigo · English-taught programme",
    portraitAlt: "Portrait photo pending for [PENDIENTE]",
    contactLink: "Go to contact",
    contactLabel: "Email",
    contactValue: "[PENDIENTE]",
  },
  navigation: {
    ariaLabel: "Main navigation",
    editorial: "About",
    projects: "Projects",
    trajectory: "Experience",
    contact: "Contact",
  },
  editorial: {
    heading: "About me",
    introduction: "[PENDING: short introduction]",
    quote: "[PENDING: personal quote]",
  },
  projects: {
    heading: "Projects",
    imagePendingLabel: "Image pending",
    fieldLabels: {
      problem: "Problem",
      role: "My role",
      technology: "Technology",
      result: "Outcome",
    },
    items: [
      {
        title: "[PENDING]",
        problem: "[PENDING]",
        role: "[PENDING]",
        technology: "[PENDING]",
        result: "[PENDING]",
        imageAlt: "Image pending for project [PENDING]",
      },
      {
        title: "[PENDING]",
        problem: "[PENDING]",
        role: "[PENDING]",
        technology: "[PENDING]",
        result: "[PENDING]",
        imageAlt: "Image pending for project [PENDING]",
      },
    ],
  },
  trajectory: {
    heading: "Experience",
    entries: [
      { title: "SpaceLab", detail: "[PENDING]" },
      { title: "Student representation", detail: "[PENDING]" },
      { title: "Conferences", detail: "[PENDING]" },
      { title: "Awards", detail: "[PENDING]" },
      { title: "Competitions", detail: "[PENDING]" },
    ],
  },
  ticker: [
    "UVigo SpaceLab CEO",
    "Software lead",
    "Posters at SSSIF 2026 and NewSpace 2026",
    "Student representation",
    "My purpose: to help others",
  ],
  contact: {
    heading: "Contact",
    introduction: "Contact details will be added once confirmed.",
    items: [
      { label: "Email", value: "[PENDING]" },
      { label: "LinkedIn", value: "[PENDING]" },
      { label: "GitHub", value: "[PENDING]" },
      { label: "CV (PDF)", value: "[PENDING]" },
    ],
  },
  colophon: {
    heading: "Colophon",
    credits: "Portfolio made with Astro, TypeScript and custom CSS.",
    typefaces: "Typefaces: Newsreader and Archivo, hosted in the project.",
  },
} satisfies PortfolioContent;
