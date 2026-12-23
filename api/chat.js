import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  isStepCount,
  tool,
  ToolLoopAgent,
} from 'ai';
import { metric } from '@vercel/functions';
import { z } from 'zod';

const DEFAULT_MODEL = process.env.AI_GATEWAY_MODEL || 'google/gemini-2.5-flash';

const CV_DATA = {
  profile: {
    fullName: 'Mohamed Kanakomo',
    headline:
      'Étudiant en Licence 3 Réseaux et Systèmes Informatiques de Gestion (RSI) · Diplômé DUT 2, BAC TSECO & DEF · Développeur Web & Créateur de Contenu Digital',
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
        title: 'Diplôme Universitaire de Technologie (DUT 2) — Option RSI',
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
        'Interfaces web modernes avec React 19, Tailwind CSS et GSAP (dont ce livre-portfolio interactif 3D) et classeurs Excel automatisés (TCD, formules avancées, KPI).',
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
    { name: 'Réseaux & TCP/IP', score: 86, tools: 'IPv4/VLSM, VLAN, Routage inter-VLAN, Cisco Packet Tracer, DHCP/DNS' },
    { name: 'Systèmes Linux/Win', score: 82, tools: 'Windows 10/11, bases Windows Server, Ubuntu/Debian, VirtualBox/VMware' },
    { name: 'Dev Web & SQL', score: 85, tools: 'HTML5, CSS3, JavaScript, React 19, Tailwind CSS, PHP/PDO, MySQL, Merise' },
    { name: 'Gestion & Bureautique', score: 92, tools: 'Excel avancé (TCD, formules), Word, PowerPoint, Comptabilité & Économie TSECO' },
    { name: 'Création Digitale', score: 88, tools: 'Montage vidéo, design social media, vulgarisation informatique' },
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
  instructions: `Tu es l'assistant IA officiel du livre-portfolio de soutenance de Mohamed Kanakomo (Licence 3 RSI à l'Institut Technolab-ISTA, antenne de Mopti).
Réponds en français, avec un ton professionnel, structuré et concis. Appuie-toi uniquement sur tes outils (DEF, BAC TSECO, DUT 2, Licence 3 RSI, projets, compétences, coordonnées).`,
  tools: {
    getProfileSummary: tool({
      description: 'Retourne la synthèse du profil, les diplômes (DEF, BAC, DUT 2, L3 RSI), langues et postes ciblés.',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.profile,
    }),
    searchExperiencesAndProjects: tool({
      description: 'Recherche les expériences et projets de Mohamed Kanakomo par domaine.',
      inputSchema: z.object({
        domain: z.enum(['all', 'reseaux', 'developpement', 'systemes', 'gestion', 'creation']).default('all'),
      }),
      execute: async ({ domain }) =>
        domain === 'all' ? CV_DATA.experiences : CV_DATA.experiences.filter((item) => item.domain === domain),
    }),
    getSkillsAssessment: tool({
      description: 'Retourne les 5 axes de compétences avec scores et outils.',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.skills,
    }),
    getContactAndCVInfo: tool({
      description: 'Retourne les coordonnées, GitHub et lien CV PDF.',
      inputSchema: z.object({}),
      execute: async () => CV_DATA.contact,
    }),
  },
  stopWhen: isStepCount(5),
});

function extractLastUserText(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg?.role !== 'user') continue;
    if (typeof msg.content === 'string' && msg.content.trim()) return msg.content.trim();
    if (Array.isArray(msg.parts)) {
      const text = msg.parts
        .filter((p) => p?.type === 'text' && typeof p.text === 'string')
        .map((p) => p.text)
        .join(' ')
        .trim();
      if (text) return text;
    }
  }
  return '';
}

function normalizeQuery(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

// Moteur intelligent local basé uniquement sur les données vérifiées du CV
// Garantit un fonctionnement 100% fiable même si AI Gateway est en attente d'activation
function buildLocalCvResponse(rawQuestion) {
  const q = normalizeQuery(rawQuestion);

  if (/\b(diplome|diplomes|formation|etude|etudes|def|bac|baccalaureat|dut|dut2|licence|ecole|lycee|technolab|parcours scolaire)\b/.test(q)) {
    const lines = CV_DATA.profile.diplomas.map(
      (d) => `• ${d.code} (${d.year}) — ${d.title}\n  Établissement : ${d.school}`
    );
    return `Voici le parcours académique et les diplômes de Mohamed Kanakomo (Page 12 du livre) :\n\n${lines.join(
      '\n\n'
    )}\n\nAtout clé : ce parcours combine une base économique solide (BAC TSECO) et une spécialisation technique complète (DUT 2 & Licence 3 RSI).`;
  }

  if (/\b(contact|email|mail|joindre|telephone|github|linkedin|pdf|telecharger|cv|recruter|stage|pfe|emploi|disponibilite|mobilite)\b/.test(q)) {
    return `Coordonnées et disponibilité de Mohamed Kanakomo (Pages 14 & 15 du livre) :\n\n• E-mail : ${CV_DATA.contact.email}\n• GitHub : ${CV_DATA.contact.github}\n• Localisation : ${CV_DATA.contact.location}\n• Mobilité : ${CV_DATA.profile.mobility}\n• CV PDF : disponible via le bouton « CV PDF » (${CV_DATA.contact.cvPdfPath})\n\nPostes ciblés :\n${CV_DATA.profile.targetRoles
      .map((r) => `• ${r}`)
      .join('\n')}`;
  }

  if (/\b(reseau|reseaux|vlan|vlsm|cisco|packet|dhcp|dns|routage|tcp|ip|sql|merise|mcd|mld|php|mysql|projet|projets|experience|experiences)\b/.test(q)) {
    const matching = CV_DATA.experiences.filter((exp) => {
      if (/\b(reseau|reseaux|vlan|vlsm|cisco|dhcp|dns|routage)\b/.test(q) && exp.domain === 'reseaux') return true;
      if (/\b(sql|merise|mcd|mld|php|mysql|base|sgbd)\b/.test(q) && exp.domain === 'developpement') return true;
      if (/\b(react|excel|tailwind|gsap|frontend)\b/.test(q) && exp.domain === 'gestion') return true;
      if (/\b(systeme|linux|windows|virtualbox|vmware|support)\b/.test(q) && exp.domain === 'systemes') return true;
      if (/\b(video|contenu|creation|design|youtube)\b/.test(q) && exp.domain === 'creation') return true;
      return false;
    });
    const list = matching.length > 0 ? matching : CV_DATA.experiences;
    return `Principaux projets et réalisations de Mohamed Kanakomo (Pages 05 à 09) :\n\n${list
      .map((e, i) => `${i + 1}. ${e.title} (${e.period})\n   ${e.summary}\n   Stack : ${e.stack.join(' · ')}`)
      .join('\n\n')}`;
  }

  if (/\b(competence|competences|radar|skill|skills|niveau|outil|outils|stack|excel|linux|windows|react)\b/.test(q)) {
    return `Tableau de bord des 5 axes de compétences de Mohamed Kanakomo (Pages 10 & 11) :\n\n${CV_DATA.skills
      .map((s) => `• ${s.name} — ${s.score}%\n  Outils : ${s.tools}`)
      .join('\n\n')}\n\nLangues : ${CV_DATA.profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}.`;
  }

  if (/\b(tseco|atout|double|pourquoi|rsi|valeur|difference|profil|30s|presente|presentation)\b/.test(q)) {
    return `Présentation express de Mohamed Kanakomo (Soutenance L3 RSI) :\n\n• Parcours diplômant : DEF (2020) → BAC TSECO (2024) → DUT 2 RSI (2026) → Licence 3 RSI (en cours à Technolab-ISTA Mopti).\n• Double culture rare : grâce au Bac TSECO, il comprend les enjeux de comptabilité et de gestion d'entreprise ; grâce à sa filière RSI, il conçoit les infrastructures réseaux (VLAN/VLSM), administre les systèmes Windows/Linux et développe des applications web & SQL.\n• Valeur ajoutée : créateur de contenu tech, il sait aussi vulgariser et documenter clairement ses projets.\n• Disponibilité : immédiate pour un stage PFE ou un poste junior (${CV_DATA.profile.mobility}).`;
  }

  return `Mohamed Kanakomo est étudiant en Licence 3 Réseaux et Systèmes Informatiques de Gestion (RSI) à l'Institut Technolab-ISTA (Mopti), titulaire du DEF, du Baccalauréat TSECO et du DUT 2 RSI.\n\nLes 3 piliers de son profil :\n• ${CV_DATA.profile.rsiPillars.R}\n• ${CV_DATA.profile.rsiPillars.S}\n• ${CV_DATA.profile.rsiPillars.I}\n\nVous pouvez me demander ses diplômes (DEF, BAC, DUT 2, L3), ses projets réseaux/SQL/React, son radar de compétences ou ses coordonnées (${CV_DATA.contact.email}).`;
}

export async function POST(request) {
  const startedAt = performance.now();
  let outcome = 'success';
  let mode = 'gateway';

  try {
    let body;
    try {
      body = await request.json();
    } catch {
      outcome = 'bad_request';
      return Response.json({ error: 'Corps de requête JSON invalide.' }, { status: 400 });
    }

    const messages = Array.isArray(body?.messages) ? body.messages : null;
    if (!messages || messages.length === 0) {
      outcome = 'bad_request';
      return Response.json(
        { error: 'La requête doit contenir un tableau messages non vide.' },
        { status: 400 }
      );
    }

    const lastUserText = extractLastUserText(messages);
    const hasGatewayAuth = Boolean(
      process.env.AI_GATEWAY_API_KEY ||
        process.env.VERCEL_OIDC_TOKEN ||
        request.headers.get('x-vercel-oidc-token') ||
        process.env.VERCEL
    );

    const stream = createUIMessageStream({
      execute: async ({ writer }) => {
        let streamedFromGateway = false;

        if (hasGatewayAuth) {
          try {
            const modelMessages = await convertToModelMessages(messages);
            const result = await cvAssistantAgent.stream({
              messages: modelMessages,
              abortSignal: request.signal,
            });

            const textPartId = `gw-${Date.now()}`;
            let opened = false;
            for await (const delta of result.textStream) {
              if (!opened) {
                writer.write({ type: 'text-start', id: textPartId });
                opened = true;
              }
              writer.write({ type: 'text-delta', id: textPartId, delta });
              streamedFromGateway = true;
            }
            if (opened) {
              writer.write({ type: 'text-end', id: textPartId });
            }
          } catch (gatewayErr) {
            console.warn('AI Gateway unavailable, using structured CV fallback:', gatewayErr?.message || gatewayErr);
          }
        }

        if (!streamedFromGateway) {
          mode = 'local_fallback';
          const fallbackText = buildLocalCvResponse(lastUserText);
          const partId = `cv-${Date.now()}`;
          writer.write({ type: 'text-start', id: partId });

          // Diffusion fluide par petits blocs pour une lecture naturelle dans le livre
          const chunks = fallbackText.match(/.{1,32}(\s|$)|\S+/gs) || [fallbackText];
          for (const chunk of chunks) {
            writer.write({ type: 'text-delta', id: partId, delta: chunk });
          }
          writer.write({ type: 'text-end', id: partId });
        }
      },
      onError: (error) => {
        console.error('cv-agent stream error:', error);
        return 'Une erreur est survenue lors de la génération de la réponse.';
      },
    });

    return createUIMessageStreamResponse({ stream });
  } catch (error) {
    outcome = 'error';
    console.error('POST /api/chat error:', error);
    return Response.json(
      { error: 'Impossible de traiter la demande de l’assistant IA pour le moment.' },
      { status: 500 }
    );
  } finally {
    metric('cv_agent.requests', 1, { outcome, mode, model: DEFAULT_MODEL });
    metric('cv_agent.duration_ms', performance.now() - startedAt, { outcome, mode });
  }
}
