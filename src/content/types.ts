export interface PortfolioContent {
  cover: {
    name: string;
    title: string;
    affiliation: string;
    portraitAlt: string;
    portrait?: string;
    contactLink: string;
    contactLabel: string;
    contactValue: string;
  };
  navigation: {
    ariaLabel: string;
    editorial: string;
    projects: string;
    trajectory: string;
    contact: string;
  };
  editorial: {
    heading: string;
    introduction: string;
    quote: string;
  };
  projects: {
    heading: string;
    imagePendingLabel: string;
    fieldLabels: {
      problem: string;
      role: string;
      technology: string;
      result: string;
    };
    items: {
      title: string;
      problem: string;
      role: string;
      technology: string;
      result: string;
      imageAlt: string;
      image?: string;
    }[];
  };
  trajectory: {
    heading: string;
    entries: {
      title: string;
      detail: string;
    }[];
  };
  news?: Record<'kicker'|'heading'|'text'|'ground'|'space'|'up'|'down'|'image', string>;
  chapters?: { id: string; heading: string; text?: string; items: string[] }[];
  ticker?: string[];
  hero?: string;
  mosaic?: { src: string; caption: string }[];
  press?: { date: string; outlet: string; text: string; href: string }[];
  contact: {
    heading: string;
    introduction: string;
    items: {
      label: string;
      value: string;
      href?: string;
    }[];
  };
  colophon: {
    heading: string;
    credits: string;
    typefaces: string;
  };
}
