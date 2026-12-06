import type { Translations } from '../types';

export const fr: Translations = {
  meta: {
    title: 'Wilderton Conseil — Conseil Stratégique en TI',
    description:
      'Conseil stratégique en TI pour la transformation numérique, la cybersécurité, l\'intégration de l\'IA et la gouvernance. Plus de 50 projets livrés dans divers secteurs.',
  },
  nav: {
    brand: 'Wilderton Conseil',
    home_label: 'Wilderton Conseil — accueil',
    questions: 'Questions',
    services: 'Ce que nous faisons',
    diagnostic: 'Diagnostic',
    contact: 'Écrivez-nous',
    switch_label: 'Read in English',
  },
  hero: {
    kicker:
      'Conseil stratégique en TI pour la transformation numérique, la cybersécurité, l\'intégration de l\'IA et la gouvernance.',
    headline: 'Le changement est une vague.',
    headline_accent: 'Prenez-la.',
    lede: 'Nouvelles menaces, nouvelles règles, nouveaux outils. Nous aidons votre organisation à suivre le mouvement — en repérant les risques de sécurité et les lacunes de conformité, puis en les corrigeant.',
    lede_strong: 'Sans jargon, sans détour.',
    based: 'Établi au Québec, Canada · Français et anglais',
    cta: 'Rejoignez la vague',
    stats: [
      { value: '50+', label: 'projets livrés' },
      { value: '1', label: 'conseiller senior, du début à la fin' },
      { value: '< 24 h', label: 'pour obtenir une réponse' },
    ],
  },
  questions: {
    headline: 'Les bonnes questions à se poser',
    intro: 'Avant la technologie, une conversation. Ouvrez une question pour découvrir pourquoi elle compte.',
    items: [
      {
        question: 'Adoptons-nous l\'IA de façon réfléchie, ou est-elle déjà utilisée à notre insu?',
        description: 'Vos employés collent fort probablement déjà des données de clients dans des outils d\'IA que personne n\'a approuvés. La question n\'est pas de savoir s\'il faut adopter l\'IA, mais si cela se fait avec des règles claires, les bons outils et des données qui restent là où elles doivent rester. Bien encadrée, l\'IA apporte un vrai gain de productivité. Laissée au hasard, c\'est un problème de Loi 25 qui attend de faire surface.',
      },
      {
        question: 'Ai-je la bonne personne pour prendre les décisions techniques?',
        description: 'Trop souvent, des décisions techniques cruciales sont prises par des gens ayant peu ou pas d\'expérience technique. Une mauvaise gouvernance ne fait pas que ralentir les projets. Elle finit par engendrer des failles de sécurité, des dépenses inutiles et des systèmes que plus personne ne peut maintenir.',
      },
      {
        question: 'Est-ce que je sais réellement où résident mes données?',
        description: 'La plupart des organisations sont incapables de répondre avec précision, ce qui veut dire qu\'elles ignorent aussi qui y a accès, où elles sont sauvegardées et si elles franchissent les frontières. Sous la Loi 25, « on n\'est pas certain » n\'est pas une position défendable.',
      },
      {
        question: 'Si nous étions frappés par un rançongiciel demain, combien de temps avant d\'être de nouveau opérationnels?',
        description: 'Bien des dirigeants présument qu\'« avoir des sauvegardes » équivaut à « pouvoir récupérer ». C\'est faux. La vraie question est le temps de récupération, et la plupart découvrent l\'écart quand il est déjà trop tard.',
      },
      {
        question: 'Est-ce que j\'achète des produits, ou est-ce que je bâtis un système?',
        description: 'Une sécurité et une infrastructure assemblées à partir d\'achats isolés laissent des coutures, et c\'est dans les coutures que vivent les attaquants. Une architecture cohérente coûte moins cher à long terme qu\'un tiroir rempli d\'outils qui ne se parlent pas.',
      },
      {
        question: 'Qui est responsable lorsqu\'une panne survient?',
        description: 'Si la réponse honnête est « ça dépend » ou « le fournisseur », vous avez un problème de gouvernance, pas un problème technique. Une responsabilité qui appartient à tout le monde n\'appartient à personne.',
      },
      {
        question: 'Nos dépenses TI sont-elles alignées sur nos risques réels?',
        description: 'Les budgets sont souvent façonnés par l\'habitude, les relations avec les fournisseurs ou la dernière crise, plutôt que par une vision lucide de ce qui nuirait véritablement le plus à l\'organisation.',
      },
      {
        question: 'Quand la personne qui a tout configuré partira, que se passera-t-il?',
        description: 'Les systèmes non documentés et le savoir informel sont des passifs silencieux. Si un seul départ peut paralyser vos opérations, vous n\'avez pas une infrastructure. Vous avez une dépendance.',
      },
      {
        question: 'Utilisons-nous Microsoft 365, ou ne faisons-nous que le payer?',
        description: 'La plupart des organisations exploitent une fraction de ce qu\'elles possèdent et en configurent encore moins. L\'écart entre ce que M365 peut faire et ce que vous avez réellement déployé, c\'est généralement là que se cachent à la fois votre risque de sécurité et vos dépenses gaspillées.',
      },
      {
        question: 'Comment déployons-nous encore nos appareils, à la main?',
        description: 'Si l\'intégration d\'un nouvel employé exige que quelqu\'un configure manuellement un portable, vous payez du temps spécialisé pour une tâche qui devrait être automatisée. Le déploiement moderne n\'est pas un luxe. C\'est la différence entre un employé productif dès le premier jour ou seulement au cinquième.',
      },
      {
        question: 'Qui peut accéder à nos systèmes depuis l\'extérieur, et le devrait-il?',
        description: 'Les accès à distance s\'accumulent discrètement : une règle VPN par-ci, un identifiant partagé par-là. Avec le temps, le périmètre que vous croyez avoir et celui que vous avez réellement divergent. Les attaquants trouvent l\'écart avant vous.',
      },
      {
        question: 'Notre courriel est-il réellement digne de confiance, pour nous comme pour nos destinataires?',
        description: 'Sans authentification adéquate (SPF, DKIM, DMARC), votre domaine peut être usurpé, vos courriels légitimes aboutissent dans les indésirables et votre marque devient un vecteur de fraude. La plupart des organisations ne le vérifient pas avant qu\'un client demande pourquoi il a reçu une fausse facture « de votre part ».',
      },
      {
        question: 'Quelle part de la semaine de mon équipe est consacrée à des tâches qu\'un script pourrait accomplir?',
        description: 'Les tâches manuelles répétitives ne sont pas qu\'un coût de productivité. Chaque étape manuelle est un endroit où quelque chose se fait de façon inconstante, ou s\'oublie. L\'automatisation n\'est pas seulement plus rapide. C\'est ainsi qu\'on rend la sécurité et les processus véritablement reproductibles.',
      },
      {
        question: 'Si nous avons besoin d\'un outil qui n\'existe pas, quelles sont nos options?',
        description: 'Beaucoup d\'organisations plient leurs processus pour s\'adapter à des logiciels génériques, ou cumulent des abonnements qui fonctionnent presque. Parfois la bonne réponse est de bâtir, mais seulement si quelqu\'un peut vous dire honnêtement quand cela en vaut la peine et quand ce n\'est pas le cas.',
      },
      {
        question: 'Notre technologie correspond-elle à l\'organisation que nous devenons, ou à celle que nous étions?',
        description: 'Les systèmes choisis il y a trois ans deviennent discrètement des contraintes. La croissance, les nouvelles réglementations, le travail hybride : la question n\'est pas de savoir si vos TI fonctionnent aujourd\'hui, mais si elles peuvent vous porter là où vous allez.',
      },
    ],
  },
  advisor: {
    label: 'Un mot du conseiller',
    paragraphs: [
      'Wilderton Conseil est né d\'une conviction simple : les organisations méritent une pratique-conseil qui maîtrise autant le langage technique que celui des dirigeants. Avec plus de 50 projets de transformation livrés dans divers secteurs, nous apportons la rigueur de l\'entreprise avec l\'agilité du conseil boutique.',
      'Chaque mandat commence par l\'écoute — votre stratégie, vos contraintes et votre tolérance au risque. Le résultat est toujours une solution conçue pour votre organisation, non adaptée d\'un gabarit.',
      'Vous travaillez directement avec le conseiller principal tout au long du mandat — pas une équipe rotative de juniors. La continuité, l\'appropriation et la responsabilité sont non négociables.',
    ],
    name: 'Eric B.',
    role: 'Wilderton Conseil',
    portrait_alt: 'Portrait d\'Eric B., conseiller principal chez Wilderton Conseil',
  },
  services: {
    headline: 'Ce que nous faisons',
    intro:
      'Chaque mandat est adapté à la maturité, au profil de risque et aux priorités de votre organisation.',
    items: [
      {
        title: 'Intégration & Gouvernance de l\'IA',
        description:
          'Adoption concrète de l\'IA dans votre organisation — Microsoft 365 Copilot, assistants IA d\'entreprise et outils sur mesure branchés sur vos propres données. Politiques d\'utilisation, protection des données et garde-fous Loi 25 d\'abord, pour que les gains de productivité n\'ouvrent pas de nouveaux risques.',
        tags: ['Microsoft 365 Copilot', 'Politique d\'utilisation de l\'IA', 'Assistants sur données privées'],
      },
      {
        title: 'Stratégie TI & Transformation numérique',
        description:
          'Modernisation de la technologie, de la gouvernance et des flux de travail par une transformation numérique structurée. Architecture TI, cybersécurité, conformité et efficacité opérationnelle alignées avec votre vision de direction. Plus de 50 projets livrés.',
        tags: ['Feuille de route TI, cabinet', 'Architecture post-fusion', 'Présentation risques au CA'],
      },
      {
        title: 'Architecture & Migration Microsoft 365',
        description:
          'Conception, migration et optimisation des environnements M365 : Exchange Online, SharePoint, Teams, OneDrive, Entra ID, Intune et Defender. Structurés, sécurisés et optimisés pour les coûts des organisations professionnelles.',
        tags: ['Migration 200 boîtes courriel', 'Intranet SharePoint, 5 bureaux', 'Déploiement SSO, Entra ID'],
      },
      {
        title: 'Intégrations SaaS avec Microsoft 365',
        description:
          'Connexion de Microsoft 365 aux plateformes SaaS sur lesquelles vos équipes s\'appuient déjà — CRM, comptabilité, RH et outils métier. Authentification unique et provisionnement des utilisateurs via Entra ID, échanges de données par Microsoft Graph, Power Automate et API, avec des accès et des permissions gérés à un seul endroit.',
        tags: ['SSO et provisionnement, Entra ID', 'Microsoft Graph et API', 'Flux Power Automate'],
      },
      {
        title: 'Cybersécurité & Confiance zéro',
        description:
          'Architectures de cybersécurité en couches selon le cadre Zero Trust. Protection de l\'identité, sécurité des postes, filtrage réseau, surveillance et conformité. La sécurité est construite comme un système — pas assemblée de produits.',
        tags: ['Déploiement zéro confiance', 'MFA + accès conditionnel', 'EDR sur 150 postes'],
      },
      {
        title: 'Gestion des postes & Déploiement moderne',
        description:
          'Transition de l\'imagerie traditionnelle vers la gestion des appareils en nuage via Intune et Windows Autopilot. Politiques centralisées, conformité, emballage d\'applications et intégration sécurisée pour les travailleurs hybrides.',
        tags: ['Inscription Intune, 80 appareils', 'Autopilot, nouveaux employés', 'MDM, équipes hybrides'],
      },
      {
        title: 'Architecture d\'infrastructure & Réseau',
        description:
          'Conception et gestion d\'infrastructures hybrides : Windows Server, Hyper-V, Meraki, FortiGate, architectures VPN et accès distant sécurisé. Axées sur la résilience, le contrôle des coûts et la durabilité à long terme.',
        tags: ['12 → 3 serveurs consolidés', 'FortiGate, 4 succursales', 'VPN site à site'],
      },
      {
        title: 'Gouvernance TI & Conformité',
        description:
          'Services-conseils en gouvernance TI, conformité à la Loi 25, réglementations sur la vie privée et surveillance des risques au conseil d\'administration. Nous faisons le pont entre les systèmes techniques et la responsabilité des dirigeants.',
        tags: ['Évaluation lacunes Loi 25', 'Analyse d\'impact, nouveau CRM', 'Déploiement politiques DLP'],
      },
      {
        title: 'Développement SaaS & Applications web sur mesure',
        description:
          'Conception et développement de plateformes SaaS, CRM et applications web orientées données. Des architectures multi-locataires aux pipelines d\'ingestion automatisés, en passant par les tableaux de bord administratifs et les vitrines bilingues — conçus pour la performance et la pérennité.',
        tags: ['Plateforme SaaS multi-locataires', 'Pipeline d\'ingestion automatisé', 'Tableau de bord bilingue'],
      },
      {
        title: 'Automatisation des processus & Scripting',
        description:
          'Automatisation des tâches TI répétitives avec PowerShell, Microsoft Graph API, scripts Intune et intégrations RMM. L\'automatisation augmente la cohérence de la sécurité, réduit les risques et libère votre équipe pour le travail stratégique.',
        tags: ['Intégration : 2h → 5min', 'Provisionnement via Graph API', 'Rapports conformité correctifs'],
      },
      {
        title: 'Architecture courriel & Collaboration',
        description:
          'Conception d\'environnements de messagerie et de collaboration sécurisés et structurés. Boîtes partagées, délégations, authentification courriel (SPF/DKIM/DMARC), filtrage des bannières et compatibilité Power Automate.',
        tags: ['DMARC : usurpation bloquée', '30 boîtes partagées restructurées', 'Flux approbation factures'],
      },
      {
        title: 'Sauvegarde & Continuité des affaires',
        description:
          'Conception stratégique des sauvegardes au-delà des simples copies. Continuité des affaires, résilience aux rançongiciels et vitesse de récupération — sauvegarde M365, déploiements Veeam et plans de reprise testés.',
        tags: ['Veeam, RTO testé 4h', 'Sauvegarde M365, zéro perte', 'Exercice reprise rançongiciel'],
      },
    ],
  },
  diagnostic: {
    headline: 'Portée fixe. Prix fixe. 4 à 6 semaines.',
    offer: 'Le Diagnostic Sécurité Microsoft 365 & Loi 25',
    price: 'À partir de 4 500 $ CAD.',
    no_obligation:
      'Sans engagement à poursuivre. Le diagnostic vous appartient, que vous fassiez la suite avec nous ou non.',
    button: 'Réserver un diagnostic',
    prefill: 'le Diagnostic Sécurité Microsoft 365 & Loi 25',
    deliverables_heading: 'Vous repartez avec',
    deliverables: [
      'Un rapport écrit présentant les constats classés par niveau de risque',
      'Une feuille de route correctrice priorisée sur 30/60/90 jours',
      'Un sommaire d\'une page pour votre direction',
      'Une séance de restitution pour vous expliquer ce qui compte, et pourquoi',
    ],
  },
  contact: {
    headline: 'Écrivez-nous.',
    hello: 'Bonjour Eric, je m\'appelle',
    from: 'de',
    talk_about: 'J\'aimerais parler de',
    reach_me: 'Vous pouvez me joindre à',
    name_placeholder: 'votre nom',
    org_placeholder: 'votre organisation',
    topic_placeholder: 'une question ci-dessus, ou autre chose',
    email_placeholder: 'courriel',
    submit: 'Envoyer',
    sending: 'Envoi…',
    alt_before: 'Ou écrivez simplement à',
    alt_after: 'Nous répondons en moins de 24 heures.',
    sent: 'Message envoyé. Vous aurez une réponse en moins de 24 heures.',
    error: 'Une erreur s\'est produite. Veuillez réessayer ou écrire directement à info@wilderton-advisory.com.',
    invalid: 'Veuillez indiquer votre nom, un sujet et un courriel valide.',
  },
  footer: {
    rights: '© 2026 Wilderton Conseil · Québec, Canada',
    other_lang: 'English',
    privacy: 'Politique de confidentialité',
  },
};
