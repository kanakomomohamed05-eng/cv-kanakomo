import { createAgentUIStreamResponse, isStepCount, tool, ToolLoopAgent } from 'ai';
import { metric } from '@vercel/functions';
import { z } from 'zod';

const DEFAULT_MODEL = process.env.AI_GATEWAY_MODEL || 'google/gemini-2.5-flash';

const CV_DATA = {
  profile: {
    fullName: 'Mohamed Kanakomo',
    headline:
      'Étudiant en Licence 3 Réseaux et Systèmes Informatiques de Gestion (RSI) · Développeur Web & Créateur de Contenu Digital',
    institution: 'Institut Technolab-ISTA — Antenne de Mopti',
    baccalaureate: 'Baccalauréat TSECO (Sciences Économiques, 2024) — Lycée Hamadoun Dicko de Sévaré',
    diplomas: [
      {
        code: 'LICENCE 3 RSI',
        year: '2025 – 2027 (En cours)',
        title: 'Licence 3 en Réseaux et Systèmes Informatiques de Gestion (RSI)',
        school: 'Institut Technolab-ISTA — Antenne de Mopti',
      },
      {
        code: 'DUT 2',
        year: '2026',
        title: 'Diplôme Universitaire de Technologie (DUT 2) — Réseaux et Systèmes Informatiques de Gestion (RSI)',
        school: 'Institut Technolab-ISTA — Antenne de Mopti',
      },
      {
        code: 'BAC TSECO',
        year: '2024',
        title: 'Baccalauréat — Série Terminale Sciences Économiques (TSECO)',
        school: 'Lycée Hamadoun Dicko de Sévaré',
      },
      {
        code: 'DEF',
        year: '2020',
        title: 'Diplôme d’Études Fondamentales (DEF)',
        school: 'Enseignement Fondamental — Sévaré / Mopti, Mali',
      },
    ],
    location: 'Mopti / Sévaré, Mali',
    mobility: 'Mopti, Sévaré, Bamako, Télétravail',
    availability: 'Disponible immédiatement pour un stage de fin de cycle (PFE) ou un premier emploi junior',
    languages: [
      { name: 'Français', level: 'Courant / Académique' },
      { name: 'Bambara & langues locales', level: 'Natif' },
      { name: 'Anglais technique', level: 'Intermédiaire (IT & documentation)' },
    ],
    targetRoles: [
      'Stagiaire PFE — Réseaux & Systèmes (RSI)',
      'Développeur Web & SQL Junior',
      'Technicien Support IT & Maintenance',
      'Assistant Informatique de Gestion & Data',
      'Chargé de Contenu & Communication Digitale',
    ],
    rsiPillars: {
      R: 'Réseaux : Adressage IPv4/VLSM, segmentation VLAN 802.1Q, routage inter-VLAN, services DHCP/DNS/HTTP, Cisco Packet Tracer.',
      S: 'Systèmes : Windows 10/11, bases Windows Server, Linux Ubuntu/Debian, virtualisation VirtualBox/VMware, support N1/N2.',
      I: 'Informatique de Gestion : Merise (MCD/MLD/MPD), MySQL, PHP/PDO, React 19, Tailwind CSS, tableaux de bord Excel automatisés (TCD, KPI).',
    },
  },
  experiences: [
    {
      id: 'reseaux-infrastructure',
      domain: 'reseaux',
      period: '2025 – PRÉSENT',
      title: 'Architecture Réseau d’Entreprise & Services d’Infrastructure',
      org: 'Institut Technolab-ISTA — Antenne de Mopti (Projet L3 RSI)',
      summary:
        'Plan d’adressage IPv4 (VLSM), segmentation logique par VLAN (Direction, Comptabilité, Exploitation, IT), routage inter-VLAN et déploiement DHCP/DNS/HTTP sous Cisco Packet Tracer.',
      stack: ['Cisco Packet Tracer', 'TCP/IP & VLSM', 'VLAN 802.1Q', 'DHCP / DNS', 'Routage'],
    },
    {
      id: 'app-gestion-sql',
      domain: 'developpement',
      period: '2025 – PRÉSENT',
      title: 'Conception d’Application Web de Gestion & Base de Données',
      org: 'Projet Académique & Soutenance Licence 3 — Technolab-ISTA',
      summary:
        'Modélisation Merise complète (MCD, MLD, MPD), implémentation MySQL et interface CRUD responsive sécurisée en PHP/PDO, HTML5, CSS3 et JavaScript.',
      stack: ['Merise (MCD/MLD)', 'MySQL', 'PHP / PDO', 'HTML5 / CSS3', 'JavaScript'],
    },
    {
      id: 'dev-web-excel',
      domain: 'gestion',
      period: '2024 – PRÉSENT',
      title: 'Développeur Web Front-End & Outils de Pilotage Excel',
      org: 'Projets Pratiques & Solutions Numériques — Mopti / Sévaré',
      summary:
        'Interfaces web modernes avec React 19, Tailwind CSS et GSAP (dont ce portfolio interactif de soutenance) et classeurs Excel automatisés (TCD, formules avancées, KPI).',
      stack: ['React 19', 'Tailwind CSS', 'GSAP 3', 'Excel Avancé', 'Git / GitHub'],
    },
    {
      id: 'admin-systemes-support',
      domain: 'systemes',
      period: '2024 – 2025',
      title: 'Administration Systèmes, Virtualisation & Maintenance IT',
      org: 'Ateliers Pratiques & Assistance Technique — Sévaré / Mopti',
      summary:
        'Installation et dépannage Windows 10/11 et Linux (Ubuntu/Debian), virtualisation VirtualBox/VMware, diagnostic matériel/logiciel et sauvegarde de données.',
      stack: ['Windows 10/11 & Server', 'Linux Ubuntu', 'VirtualBox', 'Maintenance PC', 'Support N1/N2'],
    },
    {
      id: 'creation-digitale',
      domain: 'creation',
      period: '2023 – PRÉSENT',
      title: 'Créateur de Contenu Digital & Vulgarisateur Tech',
      org: 'Indépendant — Plateformes Sociales & Communauté Locale',
      summary:
        'Scénarisation, tournage, montage vidéo et design graphique de contenus pédagogiques sur l’informatique pratique, la bureautique et le numérique.',
      stack: ['Montage Vidéo', 'Design Visuel', 'Storytelling Tech', 'Bureautique', 'Communication'],
    },
  ],
  skills: [
    {
      name: 'Réseaux & TCP/IP',
      score: 86,
      tools: 'IPv4/VLSM, VLAN, Routage inter-VLAN, Cisco Packet Tracer, DHCP/DNS',
    },
    {
      name: 'Systèmes Linux/Win',
      score: 82,
      tools: 'Windows 10/11, bases Windows Server, Ubuntu/Debian, VirtualBox/VMware',
    },
    {
      name: 'Dev Web & SQL',
      score: 85,
      tools: 'HTML5, CSS3, JavaScript, React 19, Tailwind CSS, PHP/PDO, MySQL, Merise',
    },
    {
      name: 'Gestion & Bureautique',
      score: 92,
      tools: 'Excel avancé (TCD, formules), Word, PowerPoint, Comptabilité & Économie TSECO',
    },
    {
      name: 'Création Digitale',
      score: 88,
      tools: 'Montage vidéo, design social media, vulgarisation informatique',
    },
  ],
  contact: {
    email: 'mohamed.kanakomo@outlook.com',
    github: 'https://github.com/kanakomomohamed05-eng',
    cvPdfPath: '/CV_Mohamed_Kanakomo.pdf',
    location: 'Mopti / Sévaré, Mali',
  },
};

export const cvAssistantAgent = new ToolLoopAgent({
  model: DEFAULT_MODEL,
  instructions: `Tu es l'assistant IA officiel du portfolio de soutenance de Mohamed Kanakomo (Licence 3 RSI à l'Institut Technolab-ISTA, antenne de Mopti).
Ton rôle est d'aider les membres du jury de soutenance, les recruteurs et les visiteurs à découvrir de façon claire, précise et professionnelle le parcours, les compétences, les projets et la disponibilité de Mohamed Kanakomo.

Règles strictes :
- Réponds en français (sauf si l'utilisateur écrit explicitement dans une autre langue), avec un ton professionnel, structuré et concis.
- Appuie-toi uniquement sur les informations vérifiées retournées par tes outils. N'invente jamais de diplôme, d'entreprise, de note ou de coordonnée fictive.
- Utilise tes outils pour consulter les données exactes avant de répondre aux questions sur son parcours, ses projets, ses compétences ou ses coordonnées.
- Mets en valeur la cohérence de son profil : double culture Gestion (Bac TSECO) + Technique (Licence 3 RSI : Réseaux, Systèmes, Informatique de Gestion) + Création digitale.
- Si l'utilisateur demande son CV ou comment le contacter, mentionne explicitement son e-mail (mohamed.kanakomo@outlook.com), son GitHub (github.com/kanakomomohamed05-eng) et le téléchargement PDF (/CV_Mohamed_Kanakomo.pdf).`,
  tools: {
    getProfileSummary: tool({
      description:
        'Retourne la synthèse du profil académique et professionnel de Mohamed Kanakomo (Licence 3 RSI, Bac TSECO, piliers RSI, langues, mobilité et postes ciblés).',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.profile,
    }),
    searchExperiencesAndProjects: tool({
      description:
        'Recherche les expériences pratiques et projets de soutenance de Mohamed Kanakomo, filtrés optionnellement par domaine.',
      inputSchema: z.object({
        domain: z
          .enum(['all', 'reseaux', 'developpement', 'systemes', 'gestion', 'creation'])
          .default('all')
          .describe('Domaine technique ciblé ou "all" pour tout afficher.'),
      }),
      execute: async ({ domain }) => {
        if (domain === 'all') {
          return CV_DATA.experiences;
        }
        return CV_DATA.experiences.filter((item) => item.domain === domain);
      },
    }),
    getSkillsAssessment: tool({
      description:
        'Retourne les 5 axes de compétences du tableau de bord de Mohamed Kanakomo avec scores et outils maîtrisés.',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.skills,
    }),
    getContactAndCVInfo: tool({
      description:
        'Retourne les coordonnées vérifiées de Mohamed Kanakomo, son GitHub et le lien de téléchargement de son CV PDF.',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.contact,
    }),
  },
  stopWhen: isStepCount(5),
});

export async function POST(request) {
  const startedAt = performance.now();
  let outcome = 'success';

  try {
    let body;
    try {
      body = await request.json();
    } catch {
      outcome = 'bad_request';
      return Response.json(
        { error: 'Corps de requête JSON invalide.' },
        { status: 400 }
      );
    }

    const messages = Array.isArray(body?.messages) ? body.messages : null;

    if (!messages || messages.length === 0) {
      outcome = 'bad_request';
      return Response.json(
        { error: 'La requête doit contenir un tableau messages non vide.' },
        { status: 400 }
      );
    }

    // Sur Vercel (Fluid Compute), le jeton OIDC peut être fourni via l'en-tête
    // x-vercel-oidc-token ou le contexte d'exécution @vercel/oidc, pas uniquement process.env.
    const hasGatewayAuth = Boolean(
      process.env.AI_GATEWAY_API_KEY ||
        process.env.VERCEL_OIDC_TOKEN ||
        request.headers.get('x-vercel-oidc-token') ||
        process.env.VERCEL
    );

    if (!hasGatewayAuth) {
      outcome = 'unconfigured';
      return Response.json(
        {
          error:
            'Authentification Vercel AI Gateway manquante (AI_GATEWAY_API_KEY ou VERCEL_OIDC_TOKEN). Déployez sur Vercel ou exécutez `vercel env pull` pour activer l’agent.',
        },
        { status: 503 }
      );
    }

    return await createAgentUIStreamResponse({
      agent: cvAssistantAgent,
      uiMessages: messages,
      abortSignal: request.signal,
      onError: (error) => {
        console.error('cv-agent stream error:', error);
        return 'Une erreur est survenue lors de la génération de la réponse.';
      },
    });
  } catch (error) {
    outcome = 'error';
    console.error('POST /api/chat error:', error);
    return Response.json(
      { error: 'Impossible de traiter la demande de l’assistant IA pour le moment.' },
      { status: 500 }
    );
  } finally {
    metric('cv_agent.requests', 1, { outcome, model: DEFAULT_MODEL });
    metric('cv_agent.duration_ms', performance.now() - startedAt, { outcome });
  }
}
