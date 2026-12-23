import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Download,
  Mail,
  MapPin,
  Briefcase,
  Code2,
  Network,
  Video,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Terminal,
  Database,
  Globe,
  Cpu,
  Send,
  Menu,
  X,
  Linkedin,
  Github,
  Youtube,
  Languages,
  Sparkles,
  ShieldCheck,
  Server,
  Layers,
  Copy,
  Check,
  Printer,
  Award,
  Target,
  Bot,
  Square,
  RotateCcw,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Coordonnées et liens configurables en un seul endroit
const CONTACT_CONFIG = {
  email: 'mohamed.kanakomo@outlook.com',
  location: 'Mopti / Sévaré, Mali',
  mobility: 'Mopti · Sévaré · Bamako · Télétravail',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com/kanakomomohamed05-eng',
  youtube: 'https://www.youtube.com',
  cvFile: '/CV_Mohamed_Kanakomo.pdf',
  cvDownloadName: 'CV_Mohamed_Kanakomo.pdf',
};

const HERO_METRICS = [
  { label: 'Filière', value: 'Licence 3 RSI · Technolab-ISTA' },
  { label: 'Pôles Techniques', value: 'Réseaux · Systèmes · Web & SQL' },
  { label: 'Base', value: 'Mopti / Sévaré, Mali' },
];

const RSI_PILLARS = [
  {
    code: 'R · RÉSEAUX',
    title: 'Connectivité & Sécurité',
    summary:
      'Conception de plans d’adressage IPv4, segmentation VLAN, routage inter-VLAN, déploiement DHCP/DNS et contrôle d’accès pour des réseaux fiables.',
  },
  {
    code: 'S · SYSTÈMES',
    title: 'Exploitation & Support',
    summary:
      'Installation, administration et maintenance de postes Windows 10/11, Windows Server et Linux (Ubuntu/Debian), virtualisation et gestion des incidents.',
  },
  {
    code: 'I · INFORMATIQUE GESTION',
    title: 'Données & Outils Métiers',
    summary:
      'Analyse des besoins métiers, modélisation Merise (MCD/MLD), bases SQL/MySQL, applications web et tableaux de bord automatisés sous Excel.',
  },
];

const SOFT_SKILLS = [
  'Analyse & résolution d’incidents techniques',
  'Modélisation & rédaction de cahiers des charges',
  'Rigueur économique & gestion (socle TSECO)',
  'Vulgarisation technique & pédagogie digitale',
  'Autonomie, esprit d’équipe & sens du service',
  'Veille technologique & adaptation rapide',
];

const TARGET_ROLES = [
  'Stagiaire PFE — Réseaux & Systèmes (RSI)',
  'Développeur Web & SQL Junior',
  'Technicien Support IT & Maintenance',
  'Assistant Informatique de Gestion & Data',
  'Chargé de Contenu & Communication Digitale',
];

const EXPERIENCES = [
  {
    period: '2025 – PRÉSENT',
    role: 'Architecture Réseau d’Entreprise & Services d’Infrastructure',
    org: 'Institut Technolab-ISTA — Antenne de Mopti (Projet L3 RSI)',
    tag: 'INFRASTRUCTURE & RÉSEAUX',
    description:
      'Conception complète d’une topologie réseau multi-services adaptée aux PME et institutions : élaboration du plan d’adressage IPv4 (VLSM), segmentation logique par VLAN (Direction, Comptabilité, Exploitation, IT), configuration du routage inter-VLAN et déploiement des services DHCP, DNS et HTTP.',
    deliverables: [
      'Simulation & validation de bout en bout sous Cisco Packet Tracer',
      'Rédaction de la documentation d’adressage et de test de connectivité',
    ],
    stack: ['Cisco Packet Tracer', 'TCP/IP & VLSM', 'VLAN 802.1Q', 'DHCP / DNS', 'Routage'],
  },
  {
    period: '2025 – PRÉSENT',
    role: 'Conception d’Application Web de Gestion & Base de Données',
    org: 'Projet Académique & Soutenance Licence 3 — Technolab-ISTA',
    tag: 'GÉNIE LOGICIEL & SGBD',
    description:
      'Analyse des besoins fonctionnels et modélisation complète du système d’information selon la méthode Merise (dictionnaire de données, MCD, MLD, MPD). Implémentation d’une base relationnelle MySQL sécurisée et développement d’une interface web dynamique pour le suivi des opérations et la génération d’états.',
    deliverables: [
      'Schémas MCD/MLD normalisés et script SQL de création de base',
      'Interface CRUD responsive avec requêtes préparées PDO & contrôle des accès',
    ],
    stack: ['Merise (MCD/MLD)', 'MySQL', 'PHP / PDO', 'HTML5 / CSS3', 'JavaScript'],
  },
  {
    period: '2024 – PRÉSENT',
    role: 'Développeur Web Front-End & Outils de Pilotage Excel',
    org: 'Projets Pratiques & Solutions Numériques — Mopti / Sévaré',
    tag: 'DÉVELOPPEMENT WEB & GESTION',
    description:
      'Développement d’interfaces web modernes, rapides et responsives avec React, Tailwind CSS et GSAP (dont ce portfolio interactif conçu pour la soutenance). Parallèlement, création d’outils de gestion et de tableaux de bord automatisés sous Microsoft Excel pour le suivi commercial, comptable et opérationnel.',
    deliverables: [
      'Portfolio web animé React 19 + GSAP + architecture responsive mobile-first',
      'Classeurs Excel automatisés (TCD, formules avancées, indicateurs KPI)',
    ],
    stack: ['React 19', 'Tailwind CSS', 'GSAP 3', 'Excel Avancé', 'Git / GitHub'],
  },
  {
    period: '2024 – 2025',
    role: 'Administration Systèmes, Virtualisation & Maintenance IT',
    org: 'Ateliers Pratiques & Assistance Technique — Sévaré / Mopti',
    tag: 'SYSTÈMES & SUPPORT IT',
    description:
      'Déploiement et configuration de postes de travail Windows 10/11 et Linux (Ubuntu/Debian), création de machines virtuelles de test sous VirtualBox/VMware, diagnostic matériel et logiciel, sauvegarde de données et sensibilisation aux bonnes pratiques de sécurité informatique.',
    deliverables: [
      'Installation multi-OS, gestion des comptes, permissions et partages réseau',
      'Procédures de maintenance préventive et dépannage poste utilisateur',
    ],
    stack: ['Windows 10/11 & Server', 'Linux Ubuntu', 'VirtualBox', 'Maintenance PC', 'Support N1/N2'],
  },
  {
    period: '2023 – PRÉSENT',
    role: 'Créateur de Contenu Digital & Vulgarisateur Tech',
    org: 'Indépendant — Plateformes Sociales & Communauté Locale',
    tag: 'CRÉATION & COMMUNICATION',
    description:
      'Scénarisation, tournage, montage vidéo et design graphique de contenus pédagogiques consacrés au numérique, à la bureautique et à l’informatique pratique. Capacité démontrée à traduire des notions techniques complexes en supports visuels clairs, structurés et accessibles.',
    deliverables: [
      'Capsules vidéo éducatives et visuels adaptés aux formats sociaux',
      'Animation de communauté, veille digitale et communication claire',
    ],
    stack: ['Montage Vidéo', 'Design Visuel', 'Storytelling Tech', 'Bureautique', 'Communication'],
  },
];

const RADAR_SKILLS = [
  {
    label: 'Réseaux & TCP/IP',
    value: 86,
    detail: 'Adressage IPv4/VLSM, VLAN, Routage inter-VLAN, Cisco Packet Tracer, DHCP/DNS',
    application: 'Conception et simulation de réseaux locaux segmentés pour PME.',
  },
  {
    label: 'Systèmes Linux/Win',
    value: 82,
    detail: 'Windows 10/11, bases Windows Server, Ubuntu/Debian, VirtualBox/VMware, CLI',
    application: 'Déploiement de postes, environnements virtualisés et support utilisateurs.',
  },
  {
    label: 'Dev Web & SQL',
    value: 85,
    detail: 'HTML5, CSS3, JavaScript, React 19, Tailwind CSS, PHP/PDO, MySQL, Merise',
    application: 'Applications de gestion web reliées à des bases relationnelles normalisées.',
  },
  {
    label: 'Gestion & Bureautique',
    value: 92,
    detail: 'Excel avancé (TCD, formules), Word, PowerPoint, Comptabilité & Économie TSECO',
    application: 'Tableaux de bord de suivi, reporting et traduction des besoins métiers.',
  },
  {
    label: 'Création Digitale',
    value: 88,
    detail: 'Montage vidéo, design social media, rédaction, vulgarisation informatique',
    application: 'Valorisation de projets techniques et communication digitale efficace.',
  },
];

const SKILL_PILLARS = [
  {
    icon: Network,
    title: 'Réseaux & Infrastructures',
    level: 'Opérationnel',
    items: ['Architecture TCP/IP & VLSM', 'VLAN & Routage', 'Cisco Packet Tracer', 'Services DHCP / DNS', 'Diagnostic réseau'],
  },
  {
    icon: Cpu,
    title: 'Systèmes & Support IT',
    level: 'Opérationnel',
    items: ['Windows 10/11 & Server', 'Linux Ubuntu / Debian', 'VirtualBox / VMware', 'Maintenance matérielle', 'Sauvegarde & sécurité'],
  },
  {
    icon: Code2,
    title: 'Développement & Données',
    level: 'Avancé',
    items: ['HTML5 / CSS3 / JS ES6', 'React 19 & Tailwind CSS', 'PHP & MySQL (PDO)', 'Modélisation Merise', 'Git & GitHub'],
  },
  {
    icon: Database,
    title: 'Informatique de Gestion',
    level: 'Avancé',
    items: ['Excel avancé (TCD, formules)', 'Suite Microsoft Office', 'Comptabilité & Gestion (TSECO)', 'Reporting & KPI', 'Cahier des charges'],
  },
  {
    icon: Video,
    title: 'Création de Contenu & Tech',
    level: 'Avancé',
    items: ['Montage vidéo & Storytelling', 'Design social media', 'Vulgarisation informatique', 'Outils IA & Productivité', 'Présentation orale'],
  },
];

const TOOL_MATRIX = [
  {
    category: 'Réseaux & Simulation',
    icon: Server,
    tools: ['Cisco Packet Tracer', 'Ping / Traceroute / Netstat', 'Modèle OSI & TCP/IP', 'DHCP / DNS / HTTP', 'Adressage IPv4 / VLSM'],
  },
  {
    category: 'Développement & SGBD',
    icon: Layers,
    tools: ['VS Code', 'MySQL / phpMyAdmin', 'Looping / Merise', 'React 19 & Vite', 'GSAP 3 & Tailwind CSS', 'Git & GitHub'],
  },
  {
    category: 'Systèmes, Gestion & Création',
    icon: ShieldCheck,
    tools: ['VirtualBox / VMware', 'Ubuntu / Windows', 'Microsoft Excel / Word / PPT', 'Outils de Montage & Design', 'Workflow IA & Prompting'],
  },
];

const FORMATIONS = [
  {
    year: '2025 – 2027 (En cours · Licence 3)',
    degree: 'Licence en Réseaux et Systèmes Informatiques de Gestion (RSI)',
    school: 'Institut Technolab-ISTA — Antenne de Mopti',
    badge: 'PARCOURS SUPÉRIEUR · SOUTENANCE L3',
    details:
      'Formation pluridisciplinaire alliant administration des réseaux, gestion des systèmes informatiques, développement applicatif, bases de données et management des systèmes d’information.',
    modules: [
      'Administration Réseaux & TCP/IP',
      'Systèmes d’Exploitation Windows / Linux',
      'Génie Logiciel & Merise',
      'SGBD & Langage SQL',
      'Développement Web',
      'Systèmes d’Information de Gestion',
    ],
  },
  {
    year: '2024',
    degree: 'Baccalauréat — Série Terminale Sciences Économiques (TSECO)',
    school: 'Lycée Hamadoun Dicko de Sévaré',
    badge: 'DIPLÔME D’ÉTAT · GESTION & ÉCONOMIE',
    details:
      'Acquisition de solides bases en économie générale, gestion d’entreprise, comptabilité et mathématiques financières — un avantage décisif pour concevoir des outils informatiques adaptés aux réalités économiques.',
    modules: [
      'Comptabilité Générale',
      'Économie & Organisation d’Entreprise',
      'Mathématiques Appliquées',
      'Analyse Quantitative',
    ],
  },
  {
    year: '2020',
    degree: 'Diplôme d’Études Fondamentales (DEF)',
    school: 'Enseignement Fondamental — Sévaré / Mopti, Mali',
    badge: 'SOCLE FONDAMENTAL',
    details:
      'Parcours scolaire général validé avec sérieux et orientation vers les sciences économiques, la gestion et les technologies numériques.',
    modules: ['Culture Scientifique', 'Expression Française', 'Méthodologie'],
  },
];

// Calcul géométrique des sommets du radar SVG (centre 190,170, rayon max 102)
function getRadarPoint(index, total, ratio, centerX = 190, centerY = 170, maxRadius = 102) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = maxRadius * ratio;
  return {
    x: centerX + r * Math.cos(angle),
    y: centerY + r * Math.sin(angle),
  };
}

export default function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const chatEndRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const {
    messages: chatMessages,
    sendMessage,
    status: chatStatus,
    stop: stopChat,
    regenerate: regenerateChat,
    setMessages: setChatMessages,
    error: chatError,
  } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });

  const isChatBusy = chatStatus === 'submitted' || chatStatus === 'streaming';

  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen]);

  // État du formulaire de contact interactif
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Proposition de Stage PFE — Licence 3 RSI',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Morphing de la Navbar via IntersectionObserver sur le Hero
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Animations GSAP centralisées dans gsap.context()
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // B. Hero — Stagger fade-up à l'entrée
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // C. À propos — Fade-up au scroll
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#apropos',
          start: 'top 84%',
          once: true,
        },
      });

      // D. Expérience — Cartes alternées + pulse sur les points de timeline
      const expCards = gsap.utils.toArray('.exp-card');
      expCards.forEach((card, index) => {
        const fromX = index % 2 === 0 ? -42 : 42;
        gsap.from(card, {
          x: fromX,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.timeline-dot').forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.6, boxShadow: '0 0 0 0 rgba(37, 99, 235, 0.7)' },
          {
            scale: 1,
            boxShadow: '0 0 0 12px rgba(37, 99, 235, 0)',
            duration: 1.1,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: dot,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // E. Compétences — Radar SVG animé (axes puis polygone stroke-dashoffset)
      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 82%',
          once: true,
        },
      });

      radarTl
        .from('.radar-axis', {
          scale: 0,
          transformOrigin: '190px 170px',
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'opacity',
        })
        .fromTo(
          '.radar-polygon',
          { strokeDasharray: 1000, strokeDashoffset: 1000, fillOpacity: 0 },
          {
            strokeDashoffset: 0,
            fillOpacity: 0.24,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          '-=0.2'
        )
        .from(
          '.radar-vertex',
          {
            scale: 0,
            transformOrigin: 'center center',
            opacity: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );

      gsap.from('.skill-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skill-grid',
          start: 'top 86%',
          once: true,
        },
      });

      // F. Formation — Stagger vertical
      gsap.from('.formation-card', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 84%',
          once: true,
        },
      });

      // G. Contact — Stagger icônes & liens
      gsap.from('.contact-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 84%',
          once: true,
        },
      });
    }, rootRef);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, []);

  const radarPolygonPoints = RADAR_SKILLS.map((skill, idx) => {
    const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const navLinks = [
    { label: 'À propos', href: '#apropos' },
    { label: 'Expérience', href: '#experience' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Formation', href: '#formation' },
    { label: 'Contact', href: '#contact' },
  ];

  const activeSkill = RADAR_SKILLS[activeSkillIdx];

  return (
    <div ref={rootRef} className="relative min-h-screen bg-offwhite text-ink overflow-x-hidden">
      {/* Overlay de bruit CSS global via filtre SVG inline feTurbulence à 0.05 d'opacité */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — "La Signature Flottante" */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none">
        <nav
          aria-label="Navigation principale"
          className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-7 px-4 md:px-6 py-2.5 rounded-full border transition-all duration-500 max-w-5xl w-full md:w-auto ${
            navScrolled
              ? 'bg-offwhite/85 backdrop-blur-xl text-ink border-ink/15 shadow-lg shadow-ink/5'
              : 'bg-ink/45 backdrop-blur-md text-offwhite border-offwhite/15'
          }`}
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-sans font-bold tracking-tight text-sm md:text-base link-lift"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-signal text-offwhite font-mono text-xs font-bold shrink-0">
              MK
            </span>
            <span className="hidden sm:inline whitespace-nowrap">Mohamed Kanakomo</span>
            <span
              className={`hidden lg:inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border ${
                navScrolled
                  ? 'border-ink/15 text-ink/70 bg-paper/70'
                  : 'border-offwhite/20 text-paper/80 bg-offwhite/10'
              }`}
            >
              L3 RSI
            </span>
          </a>

          {/* Liens Desktop */}
          <ul className="hidden md:flex items-center gap-5 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-lift link-underline py-1 whitespace-nowrap">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT_CONFIG.cvFile}
              download={CONTACT_CONFIG.cvDownloadName}
              className="btn-magnetic inline-flex items-center gap-2 px-4 py-2 rounded-full bg-signal text-offwhite text-xs md:text-sm font-medium shadow-md shadow-signal/25 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
                navScrolled ? 'border-ink/20' : 'border-offwhite/25'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Menu Mobile Déroulant */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden absolute top-16 left-4 right-4 bg-offwhite/95 backdrop-blur-xl text-ink border border-ink/10 rounded-[2rem] p-5 shadow-2xl">
            <ul className="flex flex-col gap-2 font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 rounded-full hover:bg-paper transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-signal" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* B. SECTION HERO — "La Première Impression" */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-[100dvh] flex items-center justify-center bg-ink text-offwhite px-6 py-28 overflow-hidden"
      >
        {/* Image d'ambiance tech / infrastructure réseau Unsplash avec overlay lourd */}
        <img
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1920&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink"
        />

        {/* Grille de contrôle subtile Preset C */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F5F3EE 1px, transparent 1px), linear-gradient(to bottom, #F5F3EE 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
          {/* Badge Soutenance */}
          <div className="hero-stagger mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-offwhite/5 border border-offwhite/15 font-mono text-[11px] uppercase tracking-widest text-paper/85">
            <Award className="w-3.5 h-3.5 text-signal" />
            <span>Dossier &amp; Portfolio de Soutenance · Licence 3 RSI</span>
          </div>

          {/* Photo de profil */}
          <div className="hero-stagger mb-7 relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 border-2 border-signal bg-ink/80 shadow-2xl shadow-signal/20">
              {!imgError ? (
                <img
                  src="/profile.jpg"
                  alt="Portrait professionnel de Mohamed Kanakomo"
                  onError={() => setImgError(true)}
                  className="w-full h-full rounded-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-paper/10 flex items-center justify-center font-sans font-bold text-3xl text-offwhite">
                  MK
                </div>
              )}
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ink border border-signal/70 font-mono text-[11px] text-offwhite whitespace-nowrap shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot-active" />
              DISPONIBLE STAGE PFE / EMPLOI
            </span>
          </div>

          {/* Nom massif Sans Gras */}
          <h1 className="hero-stagger font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] uppercase text-offwhite">
            Mohamed{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-offwhite to-signal">
              Kanakomo
            </span>
          </h1>

          {/* Pattern Hero Preset C : Titre pro en Monospace sous le nom */}
          <p className="hero-stagger mt-5 font-mono text-xs sm:text-sm md:text-base tracking-wider uppercase text-paper/85 max-w-3xl leading-relaxed">
            Licence 3 RSI (Réseaux, Systèmes &amp; Informatique de Gestion) · Développeur Web &amp; Créateur de Contenu
          </p>

          {/* 3 Indicateurs en monospace */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 py-3 rounded-full bg-offwhite/5 border border-offwhite/10 font-mono text-xs sm:text-sm text-paper/90">
            <span className="inline-flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-signal" />
              {HERO_METRICS[0].value}
            </span>
            <span className="text-signal" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-signal" />
              5 Projets &amp; Réalisations Clés
            </span>
            <span className="text-signal" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-signal" />
              {HERO_METRICS[2].value}
            </span>
          </div>

          {/* Deux boutons CTA */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CONTACT_CONFIG.cvFile}
              download={CONTACT_CONFIG.cvDownloadName}
              className="btn-magnetic inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-signal text-offwhite font-medium text-sm md:text-base shadow-xl shadow-signal/30"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger CV (PDF)</span>
            </a>
            <a
              href="#contact"
              className="btn-magnetic inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-offwhite/30 text-offwhite hover:border-offwhite hover:bg-offwhite/10 font-medium text-sm md:text-base"
            >
              <Mail className="w-4 h-4" />
              <span>Me contacter</span>
            </a>
          </div>
        </div>
      </section>

      {/* C. À PROPOS — "Le Manifeste Personnel" + Explication RSI + Soft Skills */}
      <section id="apropos" className="py-24 md:py-32 px-6 bg-offwhite">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Colonne gauche : Titre dramatique Serif Italique */}
            <div className="lg:col-span-4 about-reveal">
              <span className="inline-block font-mono text-xs uppercase tracking-widest text-signal mb-3">
                01 // MANIFESTE &amp; PROFIL RSI
              </span>
              <h2 className="font-serif italic text-5xl md:text-6xl text-ink leading-none">
                À propos
              </h2>
              <p className="mt-5 font-mono text-xs text-ink/60 leading-relaxed uppercase">
                Polyvalence Technique · Culture Gestion TSECO · Communication Digitale
              </p>

              {/* Carte Synthèse Soutenance */}
              <div className="mt-8 bg-paper rounded-[2rem] p-6 border border-ink/10 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal font-bold">
                  <Target className="w-4 h-4" />
                  <span>Postes &amp; Stages ciblés</span>
                </div>
                <ul className="space-y-2.5 text-sm text-ink/85">
                  {TARGET_ROLES.map((role) => (
                    <li key={role} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-ink/10 font-mono text-[11px] text-ink/65">
                  Mobilité : {CONTACT_CONFIG.mobility}
                </div>
              </div>
            </div>

            {/* Ligne verticale accent fine (2px) sur desktop */}
            <div className="hidden lg:flex lg:col-span-1 justify-center self-stretch">
              <div className="w-[2px] bg-signal rounded-full opacity-80" />
            </div>

            {/* Colonne droite : Parcours + Explication RSI détaillée + Soft skills */}
            <div className="lg:col-span-7 space-y-8">
              <div className="about-reveal space-y-5 text-lg md:text-xl leading-relaxed text-ink/90">
                <p>
                  Je suis <strong className="font-semibold text-ink">Mohamed Kanakomo</strong>, étudiant en troisième
                  année de <strong className="font-semibold text-ink">Licence en Réseaux et Systèmes Informatiques de Gestion (RSI)</strong>{' '}
                  à l&apos;Institut <strong className="font-semibold text-ink">Technolab-ISTA, antenne de Mopti</strong>,
                  basé entre Mopti et Sévaré.
                </p>
                <p>
                  Titulaire d&apos;un Baccalauréat en <strong className="font-semibold text-ink">Sciences Économiques (TSECO)</strong>{' '}
                  obtenu au Lycée Hamadoun Dicko de Sévaré, j&apos;associe la compréhension des enjeux de gestion, de
                  comptabilité et d&apos;organisation d&apos;entreprise aux compétences techniques en{' '}
                  <strong className="font-semibold text-ink">réseaux, systèmes, bases de données et développement web</strong>.
                </p>
                <p>
                  Curieux, rigoureux et actif en tant que <strong className="font-semibold text-ink">créateur de contenu tech</strong>,
                  je sais transformer des besoins opérationnels en solutions informatiques fiables et des sujets techniques
                  complexes en explications claires. Dans le cadre de ma <strong className="font-semibold text-ink">soutenance de Licence 3</strong>,
                  je recherche un{' '}
                  <span className="underline decoration-signal decoration-2 underline-offset-4 font-medium">
                    stage de fin de cycle (PFE) ou premier emploi junior
                  </span>{' '}
                  pour contribuer activement à la performance numérique de votre organisation.
                </p>
              </div>

              {/* Explication claire de la filière RSI appliquée au profil */}
              <div className="about-reveal bg-paper rounded-[2rem] p-6 md:p-8 border border-ink/10">
                <div className="flex items-center gap-2.5 mb-4">
                  <Sparkles className="w-5 h-5 text-signal shrink-0" />
                  <h3 className="font-sans font-bold text-lg md:text-xl text-ink">
                    Ce que ma Licence RSI m&apos;apporte concrètement en entreprise
                  </h3>
                </div>
                <p className="text-sm md:text-base text-ink/75 mb-5 leading-relaxed">
                  La spécialité <strong>RSI (Réseaux, Systèmes &amp; Informatique de Gestion)</strong> me forme à agir comme
                  trait d&apos;union entre l&apos;infrastructure technique et les objectifs métiers :
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {RSI_PILLARS.map((item) => (
                    <div key={item.code} className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/5">
                      <span className="font-mono text-xs font-bold text-signal block">{item.code}</span>
                      <div className="mt-1 font-sans font-semibold text-sm text-ink">{item.title}</div>
                      <p className="mt-1.5 text-xs sm:text-sm text-ink/75 leading-snug">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Savoir-être & Compétences transversales */}
              <div className="about-reveal bg-paper/70 rounded-[2rem] p-6 border border-ink/10">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal mb-4">
                  <Award className="w-4 h-4" />
                  <span>Posture Professionnelle &amp; Savoir-être</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SOFT_SKILLS.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2.5 bg-offwhite rounded-[1.25rem] px-4 py-2.5 border border-ink/5 text-sm text-ink/85"
                    >
                      <span className="w-2 h-2 rounded-full bg-signal shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Langues & Centres d'intérêt */}
              <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-paper/70 rounded-[2rem] p-5 border border-ink/10">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal mb-3">
                    <Languages className="w-4 h-4" />
                    <span>Langues</span>
                  </div>
                  <ul className="space-y-2 text-sm text-ink/85">
                    <li className="flex justify-between gap-2">
                      <span className="font-medium">Français</span>
                      <span className="font-mono text-xs text-ink/60">Courant / Académique</span>
                    </li>
                    <li className="flex justify-between gap-2">
                      <span className="font-medium">Bambara &amp; Langues locales</span>
                      <span className="font-mono text-xs text-ink/60">Natif</span>
                    </li>
                    <li className="flex justify-between gap-2">
                      <span className="font-medium">Anglais technique</span>
                      <span className="font-mono text-xs text-ink/60">Intermédiaire (IT &amp; Docs)</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-paper/70 rounded-[2rem] p-5 border border-ink/10">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal mb-3">
                    <Globe className="w-4 h-4" />
                    <span>Centres d&apos;intérêt &amp; Veille</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Réseaux & Cybersécurité',
                      'Développement Web Moderne',
                      'IA & Productivité IT',
                      'Création Vidéo & Tech',
                      'Transformation Digitale au Mali',
                    ].map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 rounded-full bg-offwhite border border-ink/10 font-mono text-xs text-ink/85"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — "La Timeline Vivante" */}
      <section id="experience" className="py-24 md:py-32 px-6 bg-paper">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              02 // EXPÉRIENCES, PROJETS &amp; RÉALISATIONS CLÉS
            </span>
            <h2 className="mt-3 font-sans font-bold text-3xl md:text-5xl text-ink">
              Parcours pratique &amp; réalisations
            </h2>
            <p className="mt-3 text-ink/70 max-w-2xl md:mx-auto">
              Une expérience construite sur le terrain académique et pratique : ingénierie réseau RSI, conception de bases de données, développement web et communication digitale.
            </p>
          </div>

          <div className="relative">
            {/* Ligne verticale fine (1px) — à gauche sur mobile, au centre sur desktop */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-[1px] bg-signal/40"
            />

            <div className="space-y-12">
              {EXPERIENCES.map((exp, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <div
                    key={exp.role}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Point accent sur la timeline */}
                    <div
                      aria-hidden="true"
                      className="timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-signal border-4 border-paper z-10"
                    />

                    {/* Carte d'expérience */}
                    <div
                      className={`w-full md:w-[46%] pl-12 md:pl-0 ${
                        isLeft ? 'md:pr-10' : 'md:pl-10'
                      }`}
                    >
                      <article className="exp-card card-interactive bg-offwhite rounded-[2rem] p-7 md:p-8 border border-ink/10 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-xs font-bold text-signal tracking-wider">
                            {exp.period}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-paper font-mono text-[11px] text-ink/75">
                            {exp.tag}
                          </span>
                        </div>
                        <h3 className="font-sans font-bold text-xl md:text-2xl text-ink leading-snug">
                          {exp.role}
                        </h3>
                        <p className="mt-1 font-sans text-sm font-medium text-ink/60">
                          {exp.org}
                        </p>
                        <p className="mt-4 text-sm md:text-base text-ink/80 leading-relaxed">
                          {exp.description}
                        </p>

                        {/* Livrables concrets */}
                        <ul className="mt-4 pt-4 border-t border-ink/10 space-y-2">
                          {exp.deliverables.map((deliv) => (
                            <li key={deliv} className="flex items-start gap-2 text-xs sm:text-sm text-ink/80">
                              <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Badges stack technique */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full bg-paper/90 border border-ink/10 font-mono text-[11px] text-ink/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — "Le Tableau de Bord" (Pattern 1 : Radar de Compétences) */}
      <section id="competences" className="py-24 md:py-32 px-6 bg-offwhite">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-signal">
                03 // TABLEAU DE BORD TECHNIQUE
              </span>
              <h2 className="mt-3 font-sans font-bold text-3xl md:text-5xl text-ink">
                Radar &amp; Stack de Compétences
              </h2>
            </div>
            <p className="font-mono text-xs md:text-sm text-ink/65 max-w-md">
              Cliquez sur un axe du radar pour explorer le niveau de maîtrise, les outils et les applications concrètes en entreprise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Pattern 1 : Graphique Radar SVG Animé & Interactif */}
            <div className="lg:col-span-5 bg-ink text-offwhite rounded-[2.5rem] p-6 sm:p-8 border border-ink/10 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-paper/70 uppercase tracking-wider">
                  INDICE_MAÎTRISE_RSI.SVG
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-signal">
                  <span className="w-2 h-2 rounded-full bg-signal" />
                  5 AXES ACTIFS
                </span>
              </div>

              <div className="relative flex justify-center">
                <svg
                  viewBox="0 0 380 340"
                  className="w-full max-w-[360px] overflow-visible"
                  role="img"
                  aria-label="Radar des 5 compétences principales de Mohamed Kanakomo"
                >
                  {/* Cercles concentriques de référence */}
                  {[0.25, 0.5, 0.75, 1].map((scale) => {
                    const ringPoints = RADAR_SKILLS.map((_, idx) => {
                      const pt = getRadarPoint(idx, RADAR_SKILLS.length, scale);
                      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                    }).join(' ');
                    return (
                      <polygon
                        key={scale}
                        points={ringPoints}
                        fill="none"
                        stroke="rgba(245, 243, 238, 0.14)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Axes radiaux */}
                  {RADAR_SKILLS.map((skill, idx) => {
                    const end = getRadarPoint(idx, RADAR_SKILLS.length, 1);
                    return (
                      <line
                        key={skill.label}
                        className="radar-axis"
                        x1="190"
                        y1="170"
                        x2={end.x}
                        y2={end.y}
                        stroke="rgba(245, 243, 238, 0.22)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Polygone des compétences animé via stroke-dashoffset */}
                  <polygon
                    className="radar-polygon"
                    points={radarPolygonPoints}
                    fill="#2563EB"
                    fillOpacity="0.24"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Sommets & labels interactifs */}
                  {RADAR_SKILLS.map((skill, idx) => {
                    const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
                    const labelPt = getRadarPoint(idx, RADAR_SKILLS.length, 1.24);
                    const anchor =
                      labelPt.x < 170 ? 'end' : labelPt.x > 210 ? 'start' : 'middle';
                    const isActive = idx === activeSkillIdx;

                    return (
                      <g
                        key={skill.label}
                        onClick={() => setActiveSkillIdx(idx)}
                        className="cursor-pointer"
                      >
                        <circle
                          className="radar-vertex"
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? '6.5' : '4.5'}
                          fill={isActive ? '#2563EB' : '#F5F3EE'}
                          stroke={isActive ? '#F5F3EE' : '#2563EB'}
                          strokeWidth="2.5"
                        />
                        <text
                          x={labelPt.x}
                          y={labelPt.y}
                          textAnchor={anchor}
                          dominantBaseline="middle"
                          className={`font-mono text-[10px] uppercase tracking-tight transition-colors ${
                            isActive ? 'fill-signal font-bold' : 'fill-offwhite/90'
                          }`}
                        >
                          {skill.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Liste interactive des axes */}
              <div className="mt-4 pt-4 border-t border-offwhite/10 space-y-1.5">
                {RADAR_SKILLS.map((s, idx) => {
                  const isActive = idx === activeSkillIdx;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setActiveSkillIdx(idx)}
                      className={`w-full flex items-center justify-between text-xs font-mono px-3 py-2 rounded-full transition-colors text-left ${
                        isActive ? 'bg-signal/20 text-offwhite border border-signal/50' : 'hover:bg-offwhite/5 text-paper/85'
                      }`}
                    >
                      <span>{s.label}</span>
                      <span className="text-signal font-bold">{s.value}%</span>
                    </button>
                  );
                })}
              </div>

              {/* Fiche détail dynamique de l'axe sélectionné */}
              <div className="mt-4 bg-offwhite/5 border border-offwhite/10 rounded-[1.5rem] p-4 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px] text-signal uppercase">
                  <span>Focus : {activeSkill.label}</span>
                  <span>{activeSkill.value}%</span>
                </div>
                <p className="text-xs text-paper/85 leading-relaxed">{activeSkill.detail}</p>
                <p className="text-[11px] font-mono text-paper/60 pt-1">
                  Usage : {activeSkill.application}
                </p>
              </div>
            </div>

            {/* Détails concrets des 5 compétences */}
            <div className="lg:col-span-7 skill-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`skill-card card-interactive bg-paper rounded-[2rem] p-6 border border-ink/10 ${
                      index === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-signal text-offwhite shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <h3 className="font-sans font-bold text-lg text-ink">
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-offwhite border border-ink/10 text-ink/70">
                        {pillar.level}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {pillar.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-full bg-offwhite font-mono text-xs text-ink/85 border border-ink/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Matrice complémentaire : Environnements, Outils & Protocoles */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TOOL_MATRIX.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.category}
                  className="skill-card card-interactive bg-paper/75 rounded-[2rem] p-6 border border-ink/10"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <Icon className="w-4 h-4 text-signal" />
                    <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-ink">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-offwhite text-xs font-mono text-ink/80 border border-ink/10"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. FORMATION — "Les Fondations" */}
      <section id="formation" className="py-24 md:py-32 px-6 bg-ink text-offwhite">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              04 // FONDATIONS ACADÉMIQUES
            </span>
            <h2 className="mt-3 font-sans font-bold text-3xl md:text-5xl text-offwhite">
              Formation &amp; Diplômes
            </h2>
            <p className="mt-3 text-paper/70 max-w-2xl">
              Un cursus progressif combinant formation en sciences économiques et spécialisation technique en Réseaux et Systèmes Informatiques de Gestion.
            </p>
          </div>

          <div className="space-y-6">
            {FORMATIONS.map((item) => (
              <div
                key={item.degree}
                className="formation-card card-interactive bg-offwhite/5 border border-offwhite/10 rounded-[2rem] p-7 md:p-9"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs md:text-sm font-bold text-signal">
                      <GraduationCap className="w-4 h-4" />
                      {item.year}
                    </span>
                    <span className="px-3 py-0.5 rounded-full bg-signal/15 border border-signal/35 font-mono text-[10px] uppercase tracking-wider text-offwhite">
                      {item.badge}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-paper/65">
                    {item.school}
                  </span>
                </div>
                <h3 className="font-sans font-bold text-xl md:text-2xl text-offwhite">
                  {item.degree}
                </h3>
                <p className="mt-3 text-sm md:text-base text-paper/75 leading-relaxed">
                  {item.details}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.modules.map((mod) => (
                    <span
                      key={mod}
                      className="px-3 py-1 rounded-full bg-offwhite/5 border border-offwhite/15 font-mono text-[11px] text-paper/85"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT — "Le Pont" */}
      <section id="contact" className="py-24 md:py-32 px-6 bg-signal text-offwhite">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Colonne gauche : Appel à l'action & Liens */}
            <div className="lg:col-span-6 space-y-8">
              <div className="contact-stagger">
                <span className="font-mono text-xs uppercase tracking-widest text-offwhite/80">
                  05 // RECRUTEMENT, STAGE PFE &amp; COLLABORATIONS
                </span>
                <h2 className="mt-3 font-serif italic text-5xl md:text-6xl text-offwhite leading-none">
                  Travaillons ensemble
                </h2>
                <p className="mt-5 text-base md:text-lg text-offwhite/90 leading-relaxed">
                  Vous recherchez un stagiaire PFE ou un collaborateur junior motivé en{' '}
                  <strong>Réseaux, Systèmes, Informatique de Gestion</strong> ou{' '}
                  <strong>Développement Web &amp; Création Digitale</strong> à Mopti, Sévaré, Bamako ou à distance ?
                  Échangeons directement.
                </p>
              </div>

              {/* Liens interactifs avec lift + underline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="contact-stagger bg-ink/20 border border-offwhite/20 rounded-[2rem] p-5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="link-lift flex items-center gap-3.5 min-w-0"
                  >
                    <Mail className="w-5 h-5 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-offwhite/70 uppercase">E-mail</div>
                      <div className="link-underline font-medium text-sm truncate">
                        {CONTACT_CONFIG.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copier l'adresse e-mail"
                    aria-label="Copier l'adresse e-mail"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-offwhite/15 hover:bg-offwhite/25 transition-colors shrink-0"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="contact-stagger bg-ink/20 border border-offwhite/20 rounded-[2rem] p-5 flex items-center gap-3.5">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="font-mono text-[11px] text-offwhite/70 uppercase">Localisation</div>
                    <div className="font-medium text-sm">{CONTACT_CONFIG.location}</div>
                  </div>
                </div>

                <a
                  href={CONTACT_CONFIG.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-stagger link-lift bg-ink/20 hover:bg-ink/35 border border-offwhite/20 rounded-[2rem] p-5 flex items-center gap-3.5 transition-colors"
                >
                  <Linkedin className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="font-mono text-[11px] text-offwhite/70 uppercase">LinkedIn</div>
                    <div className="link-underline font-medium text-sm">Profil Mohamed Kanakomo</div>
                  </div>
                </a>

                <a
                  href={CONTACT_CONFIG.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-stagger link-lift bg-ink/20 hover:bg-ink/35 border border-offwhite/20 rounded-[2rem] p-5 flex items-center gap-3.5 transition-colors"
                >
                  <Github className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="font-mono text-[11px] text-offwhite/70 uppercase">GitHub &amp; Code</div>
                    <div className="link-underline font-medium text-sm">@kanakomomohamed05-eng</div>
                  </div>
                </a>
              </div>

              <div className="contact-stagger flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={CONTACT_CONFIG.cvFile}
                  download={CONTACT_CONFIG.cvDownloadName}
                  className="btn-magnetic inline-flex items-center gap-3 px-8 py-4 rounded-full bg-ink text-offwhite font-semibold text-base shadow-2xl"
                >
                  <Download className="w-5 h-5 text-signal" />
                  <span>Télécharger mon CV (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-magnetic inline-flex items-center gap-2 px-5 py-4 rounded-full border border-offwhite/35 bg-ink/15 hover:bg-ink/30 text-offwhite font-medium text-sm"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer</span>
                </button>
                <a
                  href={CONTACT_CONFIG.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="link-lift link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-offwhite/90 py-2"
                >
                  <Youtube className="w-4 h-4" />
                  <span>Chaîne Créateur de Contenu</span>
                </a>
              </div>
            </div>

            {/* Colonne droite : Formulaire direct fonctionnel */}
            <div className="lg:col-span-6 contact-stagger">
              <div className="bg-offwhite text-ink rounded-[2.5rem] p-7 md:p-9 shadow-2xl border border-ink/10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-signal font-bold">
                      MESSAGE DIRECT
                    </span>
                    <h3 className="font-sans font-bold text-2xl text-ink mt-1">
                      Proposer un stage ou un entretien
                    </h3>
                  </div>
                </div>

                {submitted ? (
                  <div className="bg-paper rounded-[2rem] p-7 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-signal text-offwhite mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="font-sans font-bold text-xl text-ink">
                      Message prêt pour Mohamed Kanakomo
                    </h4>
                    <p className="text-sm text-ink/75 leading-relaxed">
                      Merci <strong>{formData.name || 'à vous'}</strong> ! Vous pouvez finaliser l&apos;envoi via votre
                      messagerie ou télécharger directement le CV PDF.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                          formData.subject
                        )}&body=${encodeURIComponent(
                          `Bonjour Mohamed,\n\nNom : ${formData.name}\nEmail : ${formData.email}\n\n${formData.message}`
                        )}`}
                        className="btn-magnetic inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal text-offwhite text-sm font-medium"
                      >
                        <Send className="w-4 h-4" />
                        <span>Ouvrir dans ma messagerie</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            subject: 'Proposition de Stage PFE — Licence 3 RSI',
                            message: '',
                          });
                        }}
                        className="px-5 py-2.5 rounded-full border border-ink/20 text-sm font-medium hover:bg-offwhite transition-colors"
                      >
                        Nouveau message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="recruiter-name" className="block font-mono text-xs text-ink/70 mb-1.5">
                          Nom / Entreprise
                        </label>
                        <input
                          id="recruiter-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ex : Direction IT / Jury Soutenance"
                          className="w-full px-4 py-3 rounded-[1.25rem] bg-paper/70 border border-ink/15 text-sm text-ink focus:outline-none focus:border-signal"
                        />
                      </div>
                      <div>
                        <label htmlFor="recruiter-email" className="block font-mono text-xs text-ink/70 mb-1.5">
                          Votre E-mail
                        </label>
                        <input
                          id="recruiter-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="recrutement@entreprise.com"
                          className="w-full px-4 py-3 rounded-[1.25rem] bg-paper/70 border border-ink/15 text-sm text-ink focus:outline-none focus:border-signal"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="recruiter-subject" className="block font-mono text-xs text-ink/70 mb-1.5">
                        Objet
                      </label>
                      <select
                        id="recruiter-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-[1.25rem] bg-paper/70 border border-ink/15 text-sm text-ink focus:outline-none focus:border-signal"
                      >
                        <option>Proposition de Stage PFE — Licence 3 RSI</option>
                        <option>Opportunité Emploi Junior — IT / Réseaux / Gestion</option>
                        <option>Projet Développement Web / Création de Contenu</option>
                        <option>Échange Jury Soutenance — Technolab-ISTA</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="recruiter-message" className="block font-mono text-xs text-ink/70 mb-1.5">
                        Votre message
                      </label>
                      <textarea
                        id="recruiter-message"
                        rows="4"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Précisez le poste, les missions ou vos disponibilités pour un entretien..."
                        className="w-full px-4 py-3 rounded-[1.25rem] bg-paper/70 border border-ink/15 text-sm text-ink focus:outline-none focus:border-signal resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-magnetic w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-signal text-offwhite font-semibold text-base shadow-lg shadow-signal/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Envoyer un message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. PIED DE PAGE */}
      <footer className="bg-ink text-offwhite rounded-t-[3rem] md:rounded-t-[4rem] px-6 py-12 -mt-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-sans font-bold text-lg text-offwhite">
              Mohamed Kanakomo · Licence 3 RSI
            </p>
            <p className="font-mono text-xs text-paper/65 mt-1">
              Fait avec le vibe coding · Soutenance {new Date().getFullYear()} · Technolab-ISTA Mopti / Sévaré, Mali
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#hero"
              className="link-lift px-4 py-2 rounded-full border border-offwhite/15 font-mono text-xs text-paper/80 hover:text-offwhite hover:border-offwhite/35 transition-colors"
            >
              Haut de page ↑
            </a>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-offwhite/5 border border-offwhite/10 font-mono text-xs text-paper/90">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-dot-active" />
              <span>En ligne — Disponible Stage &amp; Emploi</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ASSISTANT IA SOUTENANCE (Vercel AI SDK + AI Gateway) */}
      <div className="fixed bottom-5 right-5 z-40 print:hidden flex flex-col items-end gap-3">
        {chatOpen && (
          <section
            aria-label="Assistant IA du CV de Mohamed Kanakomo"
            className="w-[calc(100vw-2.5rem)] sm:w-[400px] max-h-[78vh] flex flex-col bg-offwhite text-ink border border-ink/15 rounded-[2rem] shadow-2xl overflow-hidden"
          >
            {/* En-tête du panneau chat */}
            <div className="bg-ink text-offwhite px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-signal text-offwhite shrink-0">
                  <Bot className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-sans font-bold text-sm truncate">
                    Assistant CV · Soutenance
                  </div>
                  <div className="font-mono text-[10px] text-paper/70 uppercase tracking-wider truncate">
                    Vercel AI SDK · AI Gateway
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {chatMessages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setChatMessages([])}
                    title="Réinitialiser la conversation"
                    aria-label="Réinitialiser la conversation"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-offwhite/20 text-paper/80 hover:text-offwhite hover:bg-offwhite/10 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Fermer l'assistant IA"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-offwhite/20 text-paper/80 hover:text-offwhite hover:bg-offwhite/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Fil de messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-paper/45 min-h-[260px]">
              {chatMessages.length === 0 ? (
                <div className="space-y-3">
                  <div className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/10 text-xs sm:text-sm text-ink/85 leading-relaxed">
                    Bonjour ! Je suis l&apos;agent IA du portfolio de <strong>Mohamed Kanakomo</strong>. Posez-moi une
                    question sur sa <strong>Licence 3 RSI</strong>, ses projets réseaux/SQL, ses compétences ou sa disponibilité.
                  </div>
                  <div className="space-y-1.5">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink/60 px-1">
                      Questions rapides jury / recruteur
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Présente le profil RSI de Mohamed en 30s',
                        'Quels sont ses projets réseaux et SQL ?',
                        'Quel est l’atout de son double profil TSECO + RSI ?',
                        'Comment le contacter ou télécharger son CV ?',
                      ].map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          disabled={isChatBusy}
                          onClick={() => sendMessage({ text: suggestion })}
                          className="text-left px-3 py-1.5 rounded-full bg-offwhite hover:bg-signal hover:text-offwhite border border-ink/10 text-xs transition-colors disabled:opacity-50"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                chatMessages.map((message) => {
                  const isUser = message.role === 'user';
                  return (
                    <div
                      key={message.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink/55 mb-1 px-1">
                        {isUser ? 'Vous' : 'Agent IA'}
                      </span>
                      <div
                        className={`max-w-[88%] rounded-[1.5rem] px-4 py-2.5 text-xs sm:text-sm leading-relaxed space-y-2 ${
                          isUser
                            ? 'bg-signal text-offwhite'
                            : 'bg-offwhite text-ink border border-ink/10'
                        }`}
                      >
                        {(message.parts || []).map((part, idx) => {
                          if (part.type === 'text') {
                            return (
                              <div key={idx} className="whitespace-pre-wrap">
                                {part.text}
                              </div>
                            );
                          }
                          if (part.type.startsWith('tool-')) {
                            const toolLabels = {
                              'tool-getProfileSummary': 'Consultation : Profil RSI',
                              'tool-searchExperiencesAndProjects': 'Consultation : Projets & Expériences',
                              'tool-getSkillsAssessment': 'Consultation : Radar Compétences',
                              'tool-getContactAndCVInfo': 'Consultation : Contact & CV PDF',
                            };
                            const label = toolLabels[part.type] || `Outil : ${part.type.replace('tool-', '')}`;
                            const done = part.state === 'output-available';
                            return (
                              <div
                                key={part.toolCallId || idx}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/75"
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    done ? 'bg-emerald-500' : 'bg-signal animate-pulse'
                                  }`}
                                />
                                <span>{label}</span>
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  );
                })
              )}

              {(chatStatus === 'submitted' || chatStatus === 'streaming') && (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[1.25rem] bg-offwhite border border-ink/10 font-mono text-[11px] text-ink/70">
                  <span>
                    {chatStatus === 'submitted' ? 'Connexion à l’agent IA...' : 'Réponse en cours...'}
                  </span>
                  <button
                    type="button"
                    onClick={() => stopChat()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink text-offwhite text-[10px] hover:bg-signal transition-colors"
                  >
                    <Square className="w-2.5 h-2.5" />
                    <span>Stop</span>
                  </button>
                </div>
              )}

              {chatError && (
                <div className="rounded-[1.5rem] bg-offwhite border border-red-500/30 p-3 text-xs text-ink/85 space-y-2">
                  <p className="font-medium text-red-600">
                    Impossible de joindre l&apos;agent IA (/api/chat).
                  </p>
                  <p className="text-[11px] text-ink/65 leading-snug">
                    En production sur Vercel, l&apos;API utilise automatiquement l&apos;authentification OIDC AI Gateway
                    (ou <code className="font-mono">AI_GATEWAY_API_KEY</code> en local via <code className="font-mono">vercel dev</code>).
                  </p>
                  <button
                    type="button"
                    onClick={() => regenerateChat()}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-signal text-offwhite font-mono text-[11px]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Réessayer</span>
                  </button>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Saisie utilisateur */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim() || isChatBusy) return;
                sendMessage({ text: chatInput.trim() });
                setChatInput('');
              }}
              className="p-3 bg-offwhite border-t border-ink/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatBusy}
                placeholder="Posez une question sur le CV..."
                className="flex-1 px-4 py-2.5 rounded-full bg-paper/70 border border-ink/15 text-xs sm:text-sm text-ink focus:outline-none focus:border-signal disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isChatBusy || !chatInput.trim()}
                aria-label="Envoyer la question à l'assistant IA"
                className="btn-magnetic inline-flex items-center justify-center w-10 h-10 rounded-full bg-signal text-offwhite shrink-0 disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </section>
        )}

        {/* Bouton flottant d'ouverture */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          className="btn-magnetic inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-ink text-offwhite border border-signal/70 shadow-2xl shadow-ink/30 text-sm font-medium"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-signal text-offwhite">
            <Bot className="w-3.5 h-3.5" />
          </span>
          <span>{chatOpen ? 'Fermer l’Assistant IA' : 'Assistant CV IA'}</span>
        </button>
      </div>
    </div>
  );
}
