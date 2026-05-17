export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    services: string;
    projects: string;
    gallery: string;
    zones: string;
    booking: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: readonly { value: string; label: string }[];
  };
  emergency: {
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    features: readonly string[];
    cta: string;
    phone: string;
  };
  services: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    items: Record<
      | "aluminum"
      | "pvc"
      | "glass"
      | "pergolas"
      | "solar"
      | "smarthome"
      | "repairs",
      { title: string; description: string }
    >;
    learnMore: string;
  };
  technicians: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    roles: readonly { name: string; specialty: string }[];
  };
  stats: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    items: readonly {
      value: number;
      suffix: string;
      prefix: string;
      label: string;
      detail?: string;
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    before: string;
    after: string;
    items: readonly {
      title: string;
      category: string;
      before: string;
      after: string;
      location: string;
      type: string;
    }[];
  };
  why: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    pillars: readonly { title: string; text: string }[];
  };
  cta: {
    title: string;
    titleAccent: string;
    subtitle: string;
    book: string;
    whatsapp: string;
    phone: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    items: readonly {
      quote: string;
      author: string;
      role: string;
      rating: number;
    }[];
  };
  fleet: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    features: readonly string[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    before: string;
    after: string;
    drag: string;
  };
  zones: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    response: string;
    teams: string;
    select: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    form: {
      name: string;
      email: string;
      phone: string;
      service: string;
      date: string;
      message: string;
      submit: string;
      success: string;
      services: readonly string[];
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    address: string;
    email: string;
    phone: string;
    hours: string;
    form: {
      name: string;
      company: string;
      message: string;
      send: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    legal: string;
    privacy: string;
  };
  whatsapp: {
    label: string;
    message: string;
  };
};
