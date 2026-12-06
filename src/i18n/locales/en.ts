import type { Translations } from '../types';

export const en: Translations = {
  meta: {
    title: 'Wilderton Advisory — Strategic IT Consulting',
    description:
      'Strategic IT advisory for digital transformation, cybersecurity, AI integration, and governance. 50+ projects delivered across industries.',
  },
  nav: {
    brand: 'Wilderton Advisory',
    home_label: 'Wilderton Advisory — home',
    questions: 'Questions',
    services: 'What we do',
    diagnostic: 'Diagnostic',
    contact: 'Write to us',
    switch_label: 'Lire en français',
  },
  hero: {
    kicker:
      'Strategic IT advisory for digital transformation, cybersecurity, AI integration, and governance.',
    headline: 'Change is a wave.',
    headline_accent: 'Ride it.',
    headline_break: true,
    lede: 'New threats, new rules, new tools. We help your organization move with them — finding the security risks and compliance gaps, then fixing them.',
    lede_strong: 'No jargon, no runaround.',
    based: 'Based in Québec, Canada · English & French',
    cta: 'Join the wave',
    stats: [
      { value: '50+', label: 'projects delivered' },
      { value: '1', label: 'senior advisor, start to finish' },
      { value: '< 24h', label: 'to hear back from us' },
    ],
  },
  questions: {
    headline: 'Questions worth asking',
    intro: 'Before any technology, a conversation. Open any question to read why it matters.',
    items: [
      {
        question: 'Are we adopting AI deliberately, or is it already being used without us?',
        description: 'Your people are most likely already pasting client data into AI tools nobody approved. The question isn\'t whether to adopt AI, but whether it happens with clear rules, the right tools, and data that stays where it should. Done well, it\'s a real productivity gain. Left to chance, it\'s a Loi 25 problem waiting to surface.',
      },
      {
        question: 'Do I have the right person making technical decisions?',
        description: 'More often than not, critical technical decisions are made by people with little or no technical background. Poor governance here doesn\'t just slow projects down. It compounds into security gaps, wasted spend, and systems no one can maintain.',
      },
      {
        question: 'Do I actually know where my data lives?',
        description: 'Most organizations can\'t answer this precisely, which means they also can\'t answer who has access to it, where it\'s backed up, or whether it crosses borders. Under Loi 25, "we\'re not sure" is not a defensible position.',
      },
      {
        question: 'If we were hit by ransomware tomorrow, how long until we\'re operational?',
        description: 'Many leaders assume "we have backups" is the same as "we can recover." It isn\'t. The real question is recovery time, and most discover the gap only when it\'s too late to fix.',
      },
      {
        question: 'Am I buying products, or building a system?',
        description: 'Security and infrastructure assembled from disconnected purchases leave seams, and attackers live in the seams. A coherent architecture costs less over time than a drawer full of tools that don\'t talk to each other.',
      },
      {
        question: 'Who is accountable when something breaks?',
        description: 'If the honest answer is "it depends" or "the vendor," you have a governance gap, not a technical one. Accountability that lives everywhere lives nowhere.',
      },
      {
        question: 'Is our IT spend aligned with our actual risk?',
        description: 'Budgets are often shaped by habit, vendor relationships, or last year\'s crisis, rather than a clear-eyed view of what would genuinely hurt the organization most.',
      },
      {
        question: 'When the person who set this up leaves, what happens?',
        description: 'Undocumented systems and tribal knowledge are silent liabilities. If one departure can paralyze your operations, you don\'t have infrastructure. You have a dependency.',
      },
      {
        question: 'Are we using Microsoft 365, or just paying for it?',
        description: 'Most organizations license a fraction of what they own and configure even less. The gap between what M365 can do and what you\'ve actually deployed is usually where both your security risk and your wasted spend are hiding.',
      },
      {
        question: 'How are we still deploying devices, by hand?',
        description: 'If onboarding a new employee means someone manually imaging a laptop, you\'re paying senior time for work that should be automated. Modern deployment isn\'t a luxury. It\'s the difference between a hire being productive on day one or day five.',
      },
      {
        question: 'Who can access our systems from outside, and should they?',
        description: 'Remote access tends to accumulate quietly: a VPN rule here, a shared login there. Over time the perimeter you think you have and the one you actually have drift apart. Attackers find the difference before you do.',
      },
      {
        question: 'Can our email actually be trusted, by us and by everyone we send to?',
        description: 'Without proper authentication (SPF, DKIM, DMARC), your domain can be spoofed, your legitimate mail lands in spam, and your brand becomes a vector for fraud. Most organizations don\'t check until a client asks why they received a fake invoice "from you."',
      },
      {
        question: 'How much of my team\'s week is spent on work a script could do?',
        description: 'Repetitive manual tasks aren\'t just a productivity cost. Every manual step is a place where something gets done inconsistently, or forgotten. Automation isn\'t only faster. It\'s how you make security and process actually repeatable.',
      },
      {
        question: 'If we need a tool that doesn\'t exist, what are our options?',
        description: 'Many organizations bend their processes to fit off-the-shelf software, or stitch together subscriptions that almost work. Sometimes the right answer is to build, but only if someone can tell you honestly when building is worth it and when it isn\'t.',
      },
      {
        question: 'Does our technology fit the organization we\'re becoming, or the one we were?',
        description: 'Systems chosen three years ago quietly become constraints. Growth, new regulations, hybrid work: the question isn\'t whether your IT works today, but whether it can carry where you\'re headed.',
      },
    ],
  },
  advisor: {
    label: 'A note from the advisor',
    paragraphs: [
      'Wilderton Advisory was built on a simple conviction: organizations deserve an IT advisory practice that speaks both technical and executive language fluently. With over 50 transformation projects delivered across industries, we bring enterprise-grade rigor with boutique agility.',
      'Every engagement starts with listening — to your strategy, your constraints, and your risk tolerance. The result is always a solution designed for your organization, not adapted from a template.',
      'You work directly with the senior advisor throughout the engagement — not a rotating team of juniors. Continuity, ownership, and accountability are non-negotiable.',
    ],
    name: 'Eric B.',
    role: 'Wilderton Advisory',
    portrait_alt: 'Portrait of Eric B., senior advisor at Wilderton Advisory',
  },
  services: {
    headline: 'What we do',
    intro:
      "Every engagement is tailored to your organization's maturity, risk profile, and executive priorities.",
    items: [
      {
        title: 'AI Integration & Governance',
        description:
          'Practical adoption of AI across your organization — Microsoft 365 Copilot, enterprise AI assistants, and custom tools connected to your own data. Usage policies, data protection, and Loi 25 safeguards come first, so productivity gains don\'t open new risks.',
        tags: ['Microsoft 365 Copilot', 'AI usage policy', 'Assistants on private data'],
      },
      {
        title: 'IT Strategy & Digital Transformation',
        description:
          'Modernize technology, governance, and workflows through structured digital transformation. Combining IT architecture, cybersecurity, compliance, and operational efficiency — aligned with your executive vision. 50+ transformation projects delivered.',
        tags: ['IT roadmap, law firm', 'Post-merger architecture', 'Board risk briefing'],
      },
      {
        title: 'Microsoft 365 Architecture & Migration',
        description:
          'Design, migration, and optimization of M365 environments including Exchange Online, SharePoint, Teams, OneDrive, Entra ID, Intune, and Defender. Structured, secure, and cost-optimized for professional organizations.',
        tags: ['200-mailbox migration', 'SharePoint intranet, 5 offices', 'SSO rollout, Entra ID'],
      },
      {
        title: 'SaaS Integrations with Microsoft 365',
        description:
          'Connecting Microsoft 365 to the SaaS platforms your teams already rely on — CRM, accounting, HR, and line-of-business tools. Single sign-on and user provisioning through Entra ID, data flowing through Microsoft Graph, Power Automate, and APIs, with access and permissions governed from one place.',
        tags: ['SSO & provisioning, Entra ID', 'Microsoft Graph & APIs', 'Power Automate workflows'],
      },
      {
        title: 'Cybersecurity & Zero-Trust Implementation',
        description:
          'Layered cybersecurity architectures using a Zero-Trust approach. Identity protection, endpoint security, network filtering, monitoring, and compliance. Security is built as a system — not assembled from products.',
        tags: ['Zero-trust rollout', 'MFA + Conditional Access', '150-endpoint EDR'],
      },
      {
        title: 'Endpoint Management & Modern Deployment',
        description:
          'Transition from traditional imaging to cloud-based device management via Intune and Windows Autopilot. Centralized policy, compliance enforcement, application packaging, and secure onboarding for hybrid workforces.',
        tags: ['80-device Intune enrollment', 'Autopilot onboarding flow', 'MDM for hybrid fleet'],
      },
      {
        title: 'Infrastructure & Network Architecture',
        description:
          'Design and management of hybrid infrastructures: Windows Server, Hyper-V, Meraki, FortiGate, VPN architectures, and secure remote access. Focused on resilience, cost control, and long-term sustainability.',
        tags: ['12→3 server consolidation', 'FortiGate, 4 branches', 'Site-to-site VPN'],
      },
      {
        title: 'IT Governance & Compliance',
        description:
          'Advisory for IT governance, Loi 25 compliance, privacy regulations, and board-level risk oversight. We bridge the gap between technical systems and executive accountability — from maturity assessments to DLP strategy.',
        tags: ['Loi 25 gap assessment', 'Privacy impact for new CRM', 'DLP policy deployment'],
      },
      {
        title: 'Custom SaaS & Web Application Development',
        description:
          'Design and development of custom SaaS platforms, CRMs, and data-driven web applications. From multi-tenant architectures and automated ingestion pipelines to admin dashboards and bilingual storefronts — built for scale, performance, and long-term maintainability.',
        tags: ['Multi-tenant SaaS platform', 'Automated ingestion pipeline', 'Bilingual admin dashboard'],
      },
      {
        title: 'Process Automation & Scripting',
        description:
          'Automation of repetitive IT tasks using PowerShell, Microsoft Graph API, Intune scripts, and RMM integrations. Automation increases security consistency, reduces operational risk, and frees your team for strategic work.',
        tags: ['Onboarding: 2h → 5min', 'Graph API provisioning', 'Patch compliance reports'],
      },
      {
        title: 'Email & Collaboration Architecture',
        description:
          'Design of secure, structured email and collaboration environments. Special focus on shared mailboxes, delegate management, email authentication (SPF/DKIM/DMARC), banner filtering, and Power Automate compatibility.',
        tags: ['DMARC blocking spoofing', '30 shared mailboxes restructured', 'Invoice approval flow'],
      },
      {
        title: 'Backup & Business Continuity',
        description:
          'Strategic backup design beyond "just backups." Focus on business continuity, ransomware resilience, and recovery speed — Microsoft 365 backup, Veeam implementations, and tested disaster recovery planning.',
        tags: ['Veeam, tested 4h RTO', 'M365 backup, zero data loss', 'Ransomware recovery drill'],
      },
    ],
  },
  diagnostic: {
    headline: 'Fixed scope. Fixed price. 4 to 6 weeks.',
    offer: 'The Microsoft 365 Security & Law 25 Diagnostic',
    price: 'From $4,500 CAD.',
    no_obligation:
      'No obligation to continue. The diagnostic is yours, whether you do the remediation with us or not.',
    button: 'Book a diagnostic',
    prefill: 'the Microsoft 365 Security & Law 25 Diagnostic',
    deliverables_heading: 'You walk away with',
    deliverables: [
      'A written report with findings ranked by risk level',
      'A prioritized 30/60/90-day remediation roadmap',
      'A one-page summary for your leadership',
      'A readout session to walk you through what matters, and why',
    ],
  },
  contact: {
    headline: 'Write to us.',
    hello: 'Hello Eric, my name is',
    from: 'from',
    talk_about: "I'd like to talk about",
    reach_me: 'Reach me at',
    name_placeholder: 'your name',
    org_placeholder: 'your organization',
    topic_placeholder: 'a question above, or anything else',
    email_placeholder: 'email',
    submit: 'Send',
    sending: 'Sending…',
    alt_before: 'Or simply email',
    alt_after: 'We reply within 24 hours.',
    sent: 'Message sent. You will hear back within 24 hours.',
    error: 'Something went wrong. Please try again, or email info@wilderton-advisory.com directly.',
    invalid: 'Please fill in your name, a topic, and a valid email.',
  },
  footer: {
    rights: '© 2026 Wilderton Advisory · Québec, Canada',
    other_lang: 'Français',
    privacy: 'Privacy Policy',
  },
};
