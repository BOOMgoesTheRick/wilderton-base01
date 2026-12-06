export interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
}

export interface QuestionItem {
  question: string;
  description: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    home_label: string;
    questions: string;
    services: string;
    diagnostic: string;
    contact: string;
    switch_label: string;
  };
  hero: {
    kicker: string;
    headline: string;
    headline_accent: string;
    /** Force the accent part onto its own line */
    headline_break?: boolean;
    lede: string;
    lede_strong: string;
    based: string;
    cta: string;
    stats: { value: string; label: string }[];
  };
  questions: {
    headline: string;
    intro: string;
    items: QuestionItem[];
  };
  advisor: {
    label: string;
    paragraphs: string[];
    name: string;
    role: string;
    portrait_alt: string;
  };
  services: {
    headline: string;
    intro: string;
    items: ServiceItem[];
  };
  diagnostic: {
    headline: string;
    offer: string;
    price: string;
    no_obligation: string;
    button: string;
    prefill: string;
    deliverables_heading: string;
    deliverables: string[];
  };
  contact: {
    headline: string;
    hello: string;
    from: string;
    talk_about: string;
    reach_me: string;
    name_placeholder: string;
    org_placeholder: string;
    topic_placeholder: string;
    email_placeholder: string;
    submit: string;
    sending: string;
    alt_before: string;
    alt_after: string;
    sent: string;
    error: string;
    invalid: string;
  };
  footer: {
    rights: string;
    other_lang: string;
    privacy: string;
  };
}
