import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import gsap from 'gsap';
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
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  List,
  Compass,
  Wifi,
  HardDrive,
  Sliders,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Search,
  Bookmark,
  Share2,
  UserPlus,
  QrCode,
  ClipboardCheck,
  SlidersHorizontal,
} from 'lucide-react';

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

const TOTAL_PAGES = 15;

// Index éditorial des 15 pages du livre + mots-clés de recherche rapide
const BOOK_PAGES_META = [
  { num: 1, act: 'COUVERTURE', title: 'Couverture — Monographie L3 RSI', short: 'Couverture', dark: true, keywords: 'couverture mohamed kanakomo licence 3 rsi dut2 bac def mopti sevare' },
  { num: 2, act: 'ACTE I · IDENTITÉ', title: 'Sommaire & Architecture du Livre', short: 'Sommaire', dark: false, keywords: 'sommaire index chapitres pages actes navigation' },
  { num: 3, act: 'ACTE I · IDENTITÉ', title: 'Manifeste & Parcours Personnel', short: 'À propos', dark: false, keywords: 'a propos manifeste identite technolab ista tseco bac dut2 mopti sevare mobilite' },
  { num: 4, act: 'ACTE I · IDENTITÉ', title: 'L’Équation RSI : Réseaux, Systèmes, Gestion', short: 'Piliers RSI', dark: true, keywords: 'rsi reseaux systemes informatique gestion piliers couche infrastructure' },
  { num: 5, act: 'ACTE II · PROJETS', title: 'Projet 01 — Architecture Réseau & VLAN', short: 'Réseaux', dark: false, keywords: 'reseau cisco packet tracer vlan 802.1q ipv4 vlsm dhcp dns routage topologie' },
  { num: 6, act: 'ACTE II · PROJETS', title: 'Projet 02 — Application Web & Merise/SQL', short: 'Web & SQL', dark: false, keywords: 'merise mcd mld mpd mysql sql php pdo crud base de donnees sgbd' },
  { num: 7, act: 'ACTE II · PROJETS', title: 'Projet 03 — Front-End React & Pilotage Excel', short: 'React & Excel', dark: false, keywords: 'react tailwind gsap frontend excel tcd kpi tableau de bord vercel' },
  { num: 8, act: 'ACTE II · PROJETS', title: 'Projet 04 — Systèmes, Virtualisation & Support', short: 'Systèmes IT', dark: true, keywords: 'windows server linux ubuntu debian virtualbox vmware support n1 n2 maintenance' },
  { num: 9, act: 'ACTE II · PROJETS', title: 'Projet 05 — Création Digitale & Vulgarisation', short: 'Création', dark: false, keywords: 'creation contenu montage video design storytelling vulgarisation youtube' },
  { num: 10, act: 'ACTE III · MAÎTRISE', title: 'Tableau de Bord — Radar de Compétences', short: 'Radar', dark: true, keywords: 'radar competences scores tcp ip linux web sql gestion bureautique' },
  { num: 11, act: 'ACTE III · MAÎTRISE', title: 'Stack Technique & Matrice des Outils', short: 'Stack & Outils', dark: false, keywords: 'stack outils matrice vscode phpmyadmin looping git github office' },
  { num: 12, act: 'ACTE III · MAÎTRISE', title: 'Diplômes : DEF, BAC, DUT 2 & Licence 3 RSI', short: 'Diplômes', dark: true, keywords: 'diplome diplomes formation def bac baccalaureat tseco dut dut2 licence 3 rsi technolab ista lycee hamadoun dicko' },
  { num: 13, act: 'ACTE IV · HORIZON', title: 'Savoir-être, Langues & Veille Tech', short: 'Soft Skills', dark: false, keywords: 'savoir etre soft skills langues francais bambara anglais veille cybersecurite ia' },
  { num: 14, act: 'ACTE IV · HORIZON', title: 'Postes Ciblés & Valeur Recruteur', short: 'Objectifs', dark: false, keywords: 'postes stage pfe emploi junior recruteur objectifs cv pdf' },
  { num: 15, act: 'ACTE IV · HORIZON', title: 'Contact Direct & Quatrième de Couverture', short: 'Contact', dark: true, keywords: 'contact email message formulaire github linkedin youtube imprimer' },
];

const RSI_PILLARS = [
  {
    code: 'R · RÉSEAUX',
    layer: 'COUCHE 01 — INFRASTRUCTURE',
    title: 'Connectivité & Sécurité',
    summary:
      'Conception de plans d’adressage IPv4 (VLSM), segmentation VLAN 802.1Q, routage inter-VLAN, déploiement DHCP/DNS/HTTP et contrôle d’accès pour des réseaux fiables.',
    tags: ['IPv4 / VLSM', 'VLAN 802.1Q', 'Cisco Packet Tracer', 'DHCP / DNS'],
  },
  {
    code: 'S · SYSTÈMES',
    layer: 'COUCHE 02 — EXPLOITATION',
    title: 'Administration & Support IT',
    summary:
      'Installation, administration et maintenance de postes Windows 10/11, bases Windows Server et Linux (Ubuntu/Debian), virtualisation VirtualBox/VMware et gestion des incidents N1/N2.',
    tags: ['Windows 10/11 & Server', 'Linux Ubuntu', 'VirtualBox', 'Support N1/N2'],
  },
  {
    code: 'I · INFORMATIQUE GESTION',
    layer: 'COUCHE 03 — DONNÉES & MÉTIERS',
    title: 'Applications & Pilotage',
    summary:
      'Analyse des besoins métiers, modélisation Merise (MCD/MLD/MPD), bases relationnelles SQL/MySQL, interfaces web modernes et tableaux de bord automatisés sous Excel.',
    tags: ['Merise MCD/MLD', 'MySQL & PHP/PDO', 'React 19', 'Excel KPI / TCD'],
  },
];

const NETWORK_VLANS = [
  { id: 'VLAN 10', name: 'Direction', subnet: '192.168.10.0/26', hosts: '62 hôtes', services: 'Accès complet, DNS, HTTP interne' },
  { id: 'VLAN 20', name: 'Comptabilité', subnet: '192.168.10.64/26', hosts: '62 hôtes', services: 'Isolé ACL, Serveur SGBD, Sauvegarde' },
  { id: 'VLAN 30', name: 'Exploitation', subnet: '192.168.10.128/25', hosts: '126 hôtes', services: 'DHCP dynamique, Applications métiers' },
  { id: 'VLAN 40', name: 'Administration IT', subnet: '192.168.11.0/28', hosts: '14 hôtes', services: 'Supervision, SSH, Routage inter-VLAN' },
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
    items: ['TCP/IP & VLSM', 'VLAN & Routage', 'Cisco Packet Tracer', 'DHCP / DNS'],
  },
  {
    icon: Cpu,
    title: 'Systèmes & Support IT',
    level: 'Opérationnel',
    items: ['Windows 10/11 & Server', 'Linux Ubuntu/Debian', 'VirtualBox / VMware', 'Maintenance PC'],
  },
  {
    icon: Code2,
    title: 'Développement & Données',
    level: 'Avancé',
    items: ['HTML5 / CSS3 / JS', 'React 19 & Tailwind', 'PHP & MySQL (PDO)', 'Merise MCD/MLD'],
  },
  {
    icon: Database,
    title: 'Informatique de Gestion',
    level: 'Avancé',
    items: ['Excel avancé (TCD)', 'Suite Office', 'Comptabilité TSECO', 'Reporting KPI'],
  },
  {
    icon: Video,
    title: 'Création & Communication',
    level: 'Avancé',
    items: ['Montage vidéo', 'Design social media', 'Vulgarisation tech', 'Outils IA'],
  },
];

const TOOL_MATRIX = [
  {
    category: 'Réseaux & Simulation',
    icon: Server,
    tools: ['Cisco Packet Tracer', 'Ping / Traceroute / Netstat', 'Modèle OSI & TCP/IP', 'DHCP / DNS / HTTP'],
  },
  {
    category: 'Développement & SGBD',
    icon: Layers,
    tools: ['VS Code', 'MySQL / phpMyAdmin', 'Looping / Merise', 'React 19 & Vite', 'GSAP 3 & Git'],
  },
  {
    category: 'Systèmes, Gestion & Création',
    icon: ShieldCheck,
    tools: ['VirtualBox / VMware', 'Ubuntu / Windows', 'Excel / Word / PPT', 'Montage & Design', 'Workflow IA'],
  },
];

const FORMATIONS = [
  {
    code: 'L3 RSI',
    year: '2025 – 2027 (En cours)',
    degree: 'Licence 3 en Réseaux et Systèmes Informatiques de Gestion (RSI)',
    school: 'Institut Technolab-ISTA — Antenne de Mopti',
    badge: 'SOUTENANCE LICENCE 3',
    details:
      'Spécialisation avancée en administration réseaux, systèmes informatiques, développement applicatif, bases de données et management des systèmes d’information.',
    modules: ['Réseaux & TCP/IP', 'Windows / Linux', 'Merise & SQL', 'Dev Web', 'SI de Gestion'],
  },
  {
    code: 'DUT 2',
    year: '2026',
    degree: 'Diplôme Universitaire de Technologie (DUT 2) — Option RSI',
    school: 'Institut Technolab-ISTA — Antenne de Mopti',
    badge: 'DIPLÔME BAC+2 · TECHNIQUE',
    details:
      'Validation complète du premier cycle technologique supérieur : architectures réseaux locales, systèmes d’exploitation, programmation web, bases relationnelles et informatique de gestion.',
    modules: ['VLAN & Routage', 'Administration Systèmes', 'Algorithmique & PHP', 'SGBD MySQL', 'Gestion SI'],
  },
  {
    code: 'BAC',
    year: '2024',
    degree: 'Baccalauréat — Terminale Sciences Économiques (TSECO)',
    school: 'Lycée Hamadoun Dicko de Sévaré',
    badge: 'DIPLÔME D’ÉTAT · ÉCONOMIE',
    details:
      'Solides bases en économie générale, gestion d’entreprise, comptabilité et mathématiques financières pour concevoir des outils informatiques adaptés aux réalités économiques.',
    modules: ['Comptabilité Générale', 'Économie d’Entreprise', 'Maths Appliquées', 'Analyse Quantitative'],
  },
  {
    code: 'DEF',
    year: '2020',
    degree: 'Diplôme d’Études Fondamentales (DEF)',
    school: 'Enseignement Fondamental — Sévaré / Mopti, Mali',
    badge: 'SOCLE FONDAMENTAL',
    details:
      'Parcours scolaire fondamental validé avec sérieux, ouvrant l’orientation vers les sciences économiques et les technologies numériques.',
    modules: ['Culture Scientifique', 'Expression Française', 'Méthodologie'],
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
  {
    title: 'Stagiaire PFE — Réseaux & Systèmes (RSI)',
    focus: 'Administration réseau, VLAN, postes Windows/Linux, support utilisateurs',
  },
  {
    title: 'Développeur Web & SQL Junior',
    focus: 'Interfaces React/Tailwind, backends PHP/PDO, bases relationnelles MySQL',
  },
  {
    title: 'Technicien Support IT & Maintenance',
    focus: 'Diagnostic N1/N2, déploiement matériel/logiciel, sauvegarde & sécurité',
  },
  {
    title: 'Assistant Informatique de Gestion & Data',
    focus: 'Tableaux de bord Excel (TCD/KPI), reporting comptable et suivi opérationnel',
  },
  {
    title: 'Chargé de Contenu & Communication Digitale',
    focus: 'Capsules vidéo pédagogiques, design visuel et vulgarisation numérique',
  },
];

const MATCH_CRITERIA = [
  {
    id: 'reseaux',
    label: 'Réseaux, VLAN & TCP/IP',
    weight: 92,
    proof: 'Projet L3 RSI : IPv4/VLSM, VLAN 802.1Q, routage inter-VLAN, DHCP/DNS (Cisco Packet Tracer)',
    page: 5,
  },
  {
    id: 'sql',
    label: 'Bases de données SQL & Merise',
    weight: 90,
    proof: 'Modélisation MCD/MLD/MPD, MySQL, requêtes préparées PHP/PDO, interface CRUD',
    page: 6,
  },
  {
    id: 'web',
    label: 'Développement Web (React / JS)',
    weight: 88,
    proof: 'React 19, Tailwind CSS, GSAP 3, livre-portfolio 3D déployé sur Vercel',
    page: 7,
  },
  {
    id: 'systemes',
    label: 'Systèmes Windows / Linux & Support',
    weight: 86,
    proof: 'Windows 10/11 & Server, Ubuntu/Debian, VirtualBox/VMware, support N1/N2',
    page: 8,
  },
  {
    id: 'gestion',
    label: 'Gestion, Comptabilité & Excel KPI',
    weight: 95,
    proof: 'Bac TSECO + DUT 2 RSI + classeurs Excel automatisés (TCD, formules, reporting)',
    page: 12,
  },
  {
    id: 'creation',
    label: 'Création Digitale & Communication',
    weight: 90,
    proof: 'Montage vidéo, design social media, storytelling & vulgarisation informatique',
    page: 9,
  },
];

// Calcul géométrique des sommets du radar SVG
function getRadarPoint(index, total, ratio, centerX = 190, centerY = 165, maxRadius = 96) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = maxRadius * ratio;
  return {
    x: centerX + r * Math.cos(angle),
    y: centerY + r * Math.sin(angle),
  };
}

// Convertit un numéro de page (1..15) en index de double-page (0..7)
// Spread 0 = Couverture seule (Page 1), Spread 1 = Pages 2-3, ..., Spread 7 = Pages 14-15
function pageToSpread(pageNum) {
  if (pageNum <= 1) return 0;
  return Math.floor(pageNum / 2);
}

function spreadToPages(spreadIdx) {
  if (spreadIdx === 0) return [1];
  const left = spreadIdx * 2;
  return [left, left + 1];
}

// Effet sonore subtil de page tournée synthétisé via Web Audio API (0 dépendance)
function playPageTurnSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.14;
    const sampleRate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((Math.PI * i) / data.length);
      data[i] = (Math.random() * 2 - 1) * env * 0.16;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + duration);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    source.onended = () => ctx.close().catch(() => {});
  } catch {
    // Ignore si l'audio est bloqué par le navigateur
  }
}

function getInitialPageFromHash() {
  if (typeof window === 'undefined') return 1;
  const match = window.location.hash.match(/^#page-(\d+)$/);
  if (!match) return 1;
  const num = Number(match[1]);
  return num >= 1 && num <= TOTAL_PAGES ? num : 1;
}

export default function App() {
  const rootRef = useRef(null);
  const bookRef = useRef(null);
  const chatEndRef = useRef(null);
  const searchInputRef = useRef(null);
  const touchStartX = useRef(null);
  const wheelLockRef = useRef(false);

  // Détection responsive pour basculer automatiquement entre double-page (desktop) et page unique (mobile)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [viewMode, setViewMode] = useState('spread'); // 'spread' | 'single'
  const [currentPage, setCurrentPage] = useState(getInitialPageFromHash); // 1..15
  const [flipState, setFlipState] = useState(null); // { dir: 'next' | 'prev', key: number }
  const [tocOpen, setTocOpen] = useState(false);

  // Nouvelles fonctionnalités pro du livre
  const [autoPlay, setAutoPlay] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sharedToast, setSharedToast] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [recruiterTab, setRecruiterTab] = useState('match'); // 'match' | 'card'
  const [selectedCriteria, setSelectedCriteria] = useState(['reseaux', 'sql', 'gestion']);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [tocFilterBookmarks, setTocFilterBookmarks] = useState(false);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('cv-book-bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // États interactifs internes aux pages
  const [imgError, setImgError] = useState(false);
  const [activeVlanIdx, setActiveVlanIdx] = useState(0);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [activeDiplomaIdx, setActiveDiplomaIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Proposition de Stage PFE — Licence 3 RSI',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Assistant IA Soutenance (Vercel AI SDK)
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
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen]);

  const effectiveMode = isDesktop ? viewMode : 'single';
  const currentSpread = pageToSpread(currentPage);

  const visiblePages = useMemo(() => {
    if (effectiveMode === 'single') return [currentPage];
    return spreadToPages(currentSpread);
  }, [effectiveMode, currentPage, currentSpread]);

  const canGoPrev = effectiveMode === 'single' ? currentPage > 1 : currentSpread > 0;
  const canGoNext = effectiveMode === 'single' ? currentPage < TOTAL_PAGES : currentSpread < 7;

  const triggerFlip = useCallback(
    (targetPage, explicitDir) => {
      const clamped = Math.max(1, Math.min(TOTAL_PAGES, targetPage));
      setCurrentPage((prev) => {
        if (clamped === prev) return prev;
        const dir = explicitDir || (clamped > prev ? 'next' : 'prev');
        setFlipState({ dir, key: Date.now() });
        if (soundEnabled) playPageTurnSound();
        return clamped;
      });
    },
    [soundEnabled]
  );

  const goNext = useCallback(() => {
    if (effectiveMode === 'single') {
      if (currentPage < TOTAL_PAGES) triggerFlip(currentPage + 1, 'next');
    } else {
      if (currentSpread < 7) {
        const nextSpreadFirstPage = currentSpread === 0 ? 2 : (currentSpread + 1) * 2;
        triggerFlip(nextSpreadFirstPage, 'next');
      }
    }
  }, [effectiveMode, currentPage, currentSpread, triggerFlip]);

  const goPrev = useCallback(() => {
    if (effectiveMode === 'single') {
      if (currentPage > 1) triggerFlip(currentPage - 1, 'prev');
    } else {
      if (currentSpread > 0) {
        const prevSpreadFirstPage = currentSpread === 1 ? 1 : (currentSpread - 1) * 2;
        triggerFlip(prevSpreadFirstPage, 'prev');
      }
    }
  }, [effectiveMode, currentPage, currentSpread, triggerFlip]);

  const goToPage = useCallback(
    (pageNum) => {
      triggerFlip(pageNum);
      setTocOpen(false);
    },
    [triggerFlip]
  );

  // Fin de l'animation de feuilletage
  useEffect(() => {
    if (!flipState) return undefined;
    const timer = setTimeout(() => setFlipState(null), 580);
    return () => clearTimeout(timer);
  }, [flipState]);

  // Synchronisation URL hash (#page-N) pour partage direct
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#page-${currentPage}`);
    }
  }, [currentPage]);

  // Sauvegarde locale des marque-pages
  useEffect(() => {
    try {
      localStorage.setItem('cv-book-bookmarks', JSON.stringify(bookmarks));
    } catch {
      // Ignore si localStorage indisponible
    }
  }, [bookmarks]);

  // Mode Présentation Automatique (Auto-Flip toutes les 7 secondes)
  useEffect(() => {
    if (!autoPlay) return undefined;
    const id = setInterval(() => {
      if (canGoNext) {
        goNext();
      } else {
        setAutoPlay(false);
      }
    }, 7000);
    return () => clearInterval(id);
  }, [autoPlay, canGoNext, goNext]);

  // Suivi de l'état Plein Écran
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Focus automatique sur le champ de recherche
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Plein écran non supporté
    }
  }, []);

  const toggleBookmark = useCallback((pageNum) => {
    setBookmarks((prev) =>
      prev.includes(pageNum) ? prev.filter((p) => p !== pageNum) : [...prev, pageNum].sort((a, b) => a - b)
    );
  }, []);

  const handleSharePage = useCallback(async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#page-${currentPage}`;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
      setSharedToast(true);
      setTimeout(() => setSharedToast(false), 2400);
    } catch {
      setSharedToast(false);
    }
  }, [currentPage]);

  // Téléchargement direct d'une carte de contact vCard (.vcf) compatible iOS / Android / Outlook
  const handleDownloadVCard = useCallback(() => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Kanakomo;Mohamed;;;',
      'FN:Mohamed Kanakomo',
      'TITLE:Licence 3 RSI · DUT 2 · Dev Web & Création Digitale',
      'ORG:Institut Technolab-ISTA Mopti',
      `EMAIL;TYPE=INTERNET:${CONTACT_CONFIG.email}`,
      'ADR;TYPE=WORK:;;Mopti / Sévaré;;;Mali',
      'URL:https://www.cv-mohamedkanakomo.com',
      `NOTE:Diplômes : DEF, BAC TSECO, DUT 2, Licence 3 RSI. GitHub : ${CONTACT_CONFIG.github}`,
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mohamed_Kanakomo.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, []);

  const handleCopyRecruiterSummary = useCallback(async () => {
    const summary = [
      'MOHAMED KANAKOMO — Licence 3 RSI (Réseaux, Systèmes & Informatique de Gestion)',
      'Diplômes : DEF (2020) · BAC TSECO (2024) · DUT 2 RSI (2026) · Licence 3 RSI (Technolab-ISTA Mopti)',
      'Compétences : Réseaux (IPv4/VLSM, VLAN, Cisco), Systèmes (Windows/Linux), Dev Web & SQL (React, PHP/PDO, MySQL, Merise), Excel KPI & Création Digitale.',
      'Disponibilité : Immédiate (Stage PFE / Emploi Junior — Mopti, Sévaré, Bamako, Télétravail)',
      `Contact : ${CONTACT_CONFIG.email} | Portfolio : https://www.cv-mohamedkanakomo.com`,
    ].join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      }
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  }, []);

  const matchScore = useMemo(() => {
    if (selectedCriteria.length === 0) return 0;
    const picked = MATCH_CRITERIA.filter((c) => selectedCriteria.includes(c.id));
    const avg = picked.reduce((acc, item) => acc + item.weight, 0) / picked.length;
    return Math.round(avg);
  }, [selectedCriteria]);

  // Navigation au clavier (Flèches, Home, End, Ctrl+K, Escape)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        if (e.key === 'Escape') {
          setSearchOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setAutoPlay(false);
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setAutoPlay(false);
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setAutoPlay(false);
        goToPage(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        setAutoPlay(false);
        goToPage(TOTAL_PAGES);
      } else if (e.key === 'Escape') {
        setTocOpen(false);
        setSearchOpen(false);
        setRecruiterOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, goToPage]);

  // Navigation à la molette (défilement = feuilletage fluide du livre)
  const handleBookWheel = useCallback(
    (e) => {
      if (tocOpen || chatOpen) return;
      if (Math.abs(e.deltaY) < 28) return;

      // Ne pas bloquer le scroll interne si la page active déborde verticalement
      const scrollable = e.target.closest?.('.book-scroll, .book-scroll-dark');
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }

      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) goNext();
      else goPrev();
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 620);
    },
    [tocOpen, chatOpen, goNext, goPrev]
  );

  // Animations GSAP sur changement de page (respect de gsap.context())
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !bookRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.page-anim', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const radarPoly = bookRef.current?.querySelector('.radar-polygon');
      if (radarPoly) {
        gsap.fromTo(
          radarPoly,
          { strokeDasharray: 900, strokeDashoffset: 900, fillOpacity: 0 },
          { strokeDashoffset: 0, fillOpacity: 0.25, duration: 0.9, ease: 'power2.inOut' }
        );
      }
    }, bookRef);

    return () => ctx.revert();
  }, [currentPage, effectiveMode]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const radarPolygonPoints = RADAR_SKILLS.map((skill, idx) => {
    const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  const activeSkill = RADAR_SKILLS[activeSkillIdx];
  const activeVlan = NETWORK_VLANS[activeVlanIdx];
  const activeDiploma = FORMATIONS[activeDiplomaIdx];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BOOK_PAGES_META;
    return BOOK_PAGES_META.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.act.toLowerCase().includes(q) ||
        m.keywords.toLowerCase().includes(q) ||
        String(m.num) === q
    );
  }, [searchQuery]);

  // En-tête et pied de folio standardisés pour chaque page intérieure (pages 02 à 15)
  const renderPageChrome = (pageNum, isDark, children) => {
    const meta = BOOK_PAGES_META[pageNum - 1];
    const isBookmarked = bookmarks.includes(pageNum);
    return (
      <div
        className={`relative h-full w-full flex flex-col justify-between p-4 sm:p-6 lg:p-7 xl:p-8 overflow-y-auto ${
          isDark
            ? 'bg-ink text-offwhite book-scroll-dark'
            : 'bg-offwhite text-ink book-scroll'
        }`}
      >
        {/* Running Header */}
        <div
          className={`flex items-center justify-between gap-2 pb-3 mb-4 border-b text-[10px] font-mono uppercase tracking-widest shrink-0 ${
            isDark ? 'border-offwhite/12 text-paper/65' : 'border-ink/12 text-ink/55'
          }`}
        >
          <span className="truncate">{meta.act}</span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleBookmark(pageNum)}
              title={isBookmarked ? 'Retirer des marque-pages' : 'Ajouter aux marque-pages'}
              aria-label={isBookmarked ? 'Retirer des marque-pages' : 'Ajouter aux marque-pages'}
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors no-print ${
                isBookmarked
                  ? 'bg-signal text-offwhite'
                  : isDark
                  ? 'hover:bg-offwhite/10 text-paper/60'
                  : 'hover:bg-paper text-ink/50'
              }`}
            >
              <Bookmark className={`w-3 h-3 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
            <span className="text-signal font-bold">
              FOLIO {String(pageNum).padStart(2, '0')} / {TOTAL_PAGES}
            </span>
          </div>
        </div>

        {/* Contenu principal de la page */}
        <div className="flex-1 flex flex-col justify-between min-h-0">{children}</div>

        {/* Running Footer */}
        <div
          className={`flex items-center justify-between gap-2 pt-3 mt-4 border-t text-[10px] font-mono shrink-0 ${
            isDark ? 'border-offwhite/10 text-paper/50' : 'border-ink/10 text-ink/45'
          }`}
        >
          <span className="truncate">MOHAMED KANAKOMO · L3 RSI</span>
          <span className="shrink-0">P.{String(pageNum).padStart(2, '0')}</span>
        </div>
      </div>
    );
  };

  // Rendu bespoke de chacune des 15 pages du livre
  const renderPageContent = (pageNum) => {
    switch (pageNum) {
      // ================================================================
      // PAGE 01 — COUVERTURE (HARDCOVER MONOGRAPH)
      // ================================================================
      case 1:
        return (
          <div className="relative h-full w-full bg-ink text-offwhite flex flex-col justify-between p-6 sm:p-9 lg:p-10 overflow-hidden">
            {/* Image texture infrastructure + gradient profond */}
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-signal/25"
            />
            {/* Grille architecturale */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #F5F3EE 1px, transparent 1px), linear-gradient(to bottom, #F5F3EE 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
            {/* Ruban de reliure gauche */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-2.5 sm:w-3.5 bg-gradient-to-b from-signal via-signal/80 to-ink border-r border-offwhite/15"
            />

            {/* Top Edition Metadata */}
            <div className="relative z-10 flex items-center justify-between gap-3 pl-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-offwhite/10 border border-offwhite/15 font-mono text-[10px] uppercase tracking-widest text-paper/90">
                <Award className="w-3.5 h-3.5 text-signal" />
                <span>ÉDITION SOUTENANCE · L3 RSI</span>
              </div>
              <span className="font-mono text-[11px] text-paper/65">15 PAGES · 2026</span>
            </div>

            {/* Centerpiece Portrait + Titre Massif */}
            <div className="relative z-10 flex flex-col items-center text-center my-auto py-2 sm:py-4 pl-2">
              <div className="page-anim relative mb-4 sm:mb-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full p-1 border-2 border-signal bg-ink shadow-2xl shadow-signal/30">
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Portrait de Mohamed Kanakomo"
                      onError={() => setImgError(true)}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-paper/10 flex items-center justify-center font-sans font-bold text-2xl sm:text-3xl text-offwhite">
                      MK
                    </div>
                  )}
                </div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded-full bg-ink border border-signal/70 font-mono text-[8.5px] sm:text-[9px] text-offwhite whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot-active" />
                  DISPONIBLE STAGE PFE / EMPLOI
                </span>
              </div>

              <span className="page-anim font-mono text-[9.5px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.28em] text-signal mb-1.5 sm:mb-2">
                MONOGRAPHIE &amp; PORTFOLIO INTERACTIF
              </span>
              <h1 className="page-anim font-sans font-bold text-3xl sm:text-5xl lg:text-[3.4rem] uppercase tracking-tight leading-[0.94] text-offwhite">
                Mohamed{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-paper to-signal">
                  Kanakomo
                </span>
              </h1>
              <p className="page-anim mt-3 sm:mt-4 font-serif italic text-base sm:text-xl text-paper/90 max-w-md">
                Réseaux, Systèmes &amp; Informatique de Gestion
              </p>
              <p className="page-anim mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-paper/65">
                Développeur Web · SQL · Créateur de Contenu Digital
              </p>

              {/* Stats bande */}
              <div className="page-anim mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 sm:py-2 rounded-full bg-offwhite/5 border border-offwhite/15 font-mono text-[9.5px] sm:text-[10px] text-paper/85">
                <span>DEF · BAC · DUT 2 · L3 RSI</span>
                <span className="text-signal">|</span>
                <span>5 Projets Clés</span>
                <span className="text-signal">|</span>
                <span>Mopti / Sévaré, Mali</span>
              </div>
            </div>

            {/* Bottom Cover Action */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-offwhite/15 pl-3">
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 font-mono text-[10px] text-paper/90 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot-active" />
                <Bot className="w-3.5 h-3.5 text-signal" />
                <span>Poser une question à l’IA</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="btn-magnetic inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-signal text-offwhite font-medium text-xs sm:text-sm shadow-lg shadow-signal/35"
              >
                <BookOpen className="w-4 h-4" />
                <span>Ouvrir le livre</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );

      // ================================================================
      // PAGE 02 — SOMMAIRE INTERACTIF (TABLE OF CONTENTS)
      // ================================================================
      case 2: {
        const acts = [
          { label: 'Acte I — Identité & Vision', pages: [2, 3, 4] },
          { label: 'Acte II — Expériences & Projets', pages: [5, 6, 7, 8, 9] },
          { label: 'Acte III — Maîtrise & Formation', pages: [10, 11, 12] },
          { label: 'Acte IV — Horizon & Contact', pages: [13, 14, 15] },
        ];
        return renderPageChrome(
          2,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                INDEX ÉDITORIAL
              </span>
              <h2 className="font-serif italic text-3xl sm:text-4xl text-ink leading-none mt-1">
                Sommaire du Livre
              </h2>
              <p className="text-xs text-ink/65 mt-2">
                Cliquez sur n’importe quel chapitre pour feuilleter directement vers la page correspondante.
              </p>
            </div>

            <div className="space-y-3">
              {acts.map((act) => (
                <div key={act.label} className="page-anim">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-signal font-bold mb-1.5">
                    {act.label}
                  </div>
                  <div className="space-y-1">
                    {act.pages.map((pNum) => {
                      const meta = BOOK_PAGES_META[pNum - 1];
                      return (
                        <button
                          key={pNum}
                          type="button"
                          onClick={() => goToPage(pNum)}
                          className="w-full group flex items-center justify-between gap-2 px-3 py-1.5 rounded-full bg-paper/75 hover:bg-signal hover:text-offwhite border border-ink/8 transition-colors text-left"
                        >
                          <span className="text-xs font-medium truncate">{meta.title}</span>
                          <span className="flex items-center gap-1.5 font-mono text-[10px] shrink-0 opacity-75 group-hover:opacity-100">
                            <span>{String(pNum).padStart(2, '0')}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // ================================================================
      // PAGE 03 — MANIFESTE & IDENTITÉ (À PROPOS)
      // ================================================================
      case 3:
        return renderPageChrome(
          3,
          false,
          <div className="space-y-5">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                CHAPITRE 01 · MANIFESTE
              </span>
              <h2 className="font-serif italic text-3xl sm:text-4xl text-ink leading-tight mt-1">
                À propos de Mohamed
              </h2>
            </div>

            {/* Citation éditoriale avec filet accent */}
            <blockquote className="page-anim border-l-2 border-signal pl-4 py-1">
              <p className="font-serif italic text-base sm:text-lg text-ink leading-snug">
                « Relier la rigueur de l’infrastructure réseau, l’intelligence de la gestion économique et la clarté du numérique moderne. »
              </p>
            </blockquote>

            <div className="page-anim space-y-3 text-xs sm:text-sm text-ink/85 leading-relaxed">
              <p>
                Diplômé du <strong className="text-ink">DEF</strong>, du <strong className="text-ink">Baccalauréat TSECO</strong>{' '}
                (Lycée Hamadoun Dicko de Sévaré) et du <strong className="text-ink">DUT 2 RSI</strong>, je poursuis en{' '}
                <strong className="text-ink">Licence 3 Réseaux et Systèmes Informatiques de Gestion (RSI)</strong> à
                l’Institut <strong className="text-ink">Technolab-ISTA (antenne de Mopti)</strong>.
              </p>
              <p>
                Issu d’un Baccalauréat en <strong className="text-ink">Sciences Économiques (TSECO)</strong> obtenu au
                Lycée Hamadoun Dicko de Sévaré, j’allie compréhension des réalités comptables et organisationnelles aux
                compétences techniques en réseaux, systèmes, bases de données et développement web.
              </p>
              <p>
                Également <strong className="text-ink">créateur de contenu tech</strong>, je sais vulgariser des concepts
                complexes et présenter des projets avec impact devant un jury comme en entreprise.
              </p>
            </div>

            {/* Fiche Identité Express */}
            <div className="page-anim grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="bg-paper rounded-[1.5rem] p-3.5 border border-ink/10">
                <div className="font-mono text-[10px] uppercase text-signal font-bold">Localisation</div>
                <div className="text-xs font-semibold text-ink mt-1">Mopti / Sévaré, Mali</div>
                <div className="text-[11px] text-ink/60 mt-0.5">Mobilité Bamako &amp; Remote</div>
              </div>
              <div className="bg-paper rounded-[1.5rem] p-3.5 border border-ink/10">
                <div className="font-mono text-[10px] uppercase text-signal font-bold">Disponibilité</div>
                <div className="text-xs font-semibold text-ink mt-1">Immédiate (2026)</div>
                <div className="text-[11px] text-ink/60 mt-0.5">Stage PFE L3 / Emploi Junior</div>
              </div>
            </div>
          </div>
        );

      // ================================================================
      // PAGE 04 — L'ÉQUATION RSI (ARCHITECTURE 3 COUCHES)
      // ================================================================
      case 4:
        return renderPageChrome(
          4,
          true,
          <div className="space-y-4">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                CHAPITRE 02 · DOUBLE CULTURE TECH + GESTION
              </span>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-offwhite mt-1">
                L’Équation <span className="font-serif italic text-signal">RSI</span> en Entreprise
              </h2>
              <p className="text-xs text-paper/70 mt-1.5 leading-relaxed">
                Trois couches complémentaires qui me permettent d’intervenir de l’infrastructure physique jusqu’au tableau de bord décisionnel.
              </p>
            </div>

            <div className="space-y-3">
              {RSI_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.code}
                  className="page-anim bg-offwhite/5 border border-offwhite/12 rounded-[1.5rem] p-4 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold text-signal">{pillar.code}</span>
                    <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-offwhite/10 text-paper/75">
                      {pillar.layer}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-sm sm:text-base text-offwhite">{pillar.title}</h3>
                  <p className="text-xs text-paper/75 mt-1 leading-relaxed">{pillar.summary}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {pillar.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-signal/15 border border-signal/35 font-mono text-[10px] text-offwhite"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {idx < 2 && (
                    <div
                      aria-hidden="true"
                      className="absolute right-4 bottom-2 font-mono text-[10px] text-signal/50"
                    >
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 05 — PROJET 01 : ARCHITECTURE RÉSEAU & TOPOLOGIE VLAN SVG
      // ================================================================
      case 5:
        return renderPageChrome(
          5,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PROJET 01 · 2025 – PRÉSENT
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-paper font-mono text-[10px] text-ink/75">
                  INFRASTRUCTURE &amp; RÉSEAUX
                </span>
              </div>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-ink mt-1.5 leading-snug">
                Architecture Réseau d’Entreprise &amp; Services IP
              </h2>
              <p className="text-xs text-ink/60 font-medium">
                Institut Technolab-ISTA — Antenne de Mopti (Projet L3 RSI)
              </p>
            </div>

            {/* Schéma interactif de topologie VLAN */}
            <div className="page-anim bg-ink text-offwhite rounded-[1.5rem] p-4 border border-ink/15">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-paper/70 uppercase">
                  TOPOLOGIE_VLSM_802.1Q.SVG
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-signal">
                  <Wifi className="w-3 h-3" />
                  INTERACTIF
                </span>
              </div>

              <svg viewBox="0 0 360 118" className="w-full h-auto" role="img" aria-label="Schéma réseau multi-VLAN">
                {/* Routeur cœur */}
                <rect x="132" y="6" width="96" height="28" rx="14" fill="#2563EB" />
                <text x="180" y="24" textAnchor="middle" fill="#F5F3EE" fontSize="9.5" fontFamily="Space Mono" fontWeight="700">
                  CORE ROUTER
                </text>
                {/* Liens Trunk vers 4 VLANs */}
                {[45, 135, 225, 315].map((x, idx) => (
                  <g key={x} onClick={() => setActiveVlanIdx(idx)} className="cursor-pointer">
                    <line
                      x1="180"
                      y1="34"
                      x2={x}
                      y2="72"
                      stroke={activeVlanIdx === idx ? '#2563EB' : 'rgba(245,243,238,0.28)'}
                      strokeWidth={activeVlanIdx === idx ? '2.5' : '1.2'}
                    />
                    <rect
                      x={x - 38}
                      y="72"
                      width="76"
                      height="38"
                      rx="12"
                      fill={activeVlanIdx === idx ? '#2563EB' : 'rgba(245,243,238,0.08)'}
                      stroke={activeVlanIdx === idx ? '#F5F3EE' : 'rgba(245,243,238,0.22)'}
                      strokeWidth="1.2"
                    />
                    <text x={x} y="88" textAnchor="middle" fill="#F5F3EE" fontSize="8.5" fontFamily="Space Mono" fontWeight="700">
                      {NETWORK_VLANS[idx].id}
                    </text>
                    <text x={x} y="101" textAnchor="middle" fill="rgba(245,243,238,0.85)" fontSize="7.5" fontFamily="Space Grotesk">
                      {NETWORK_VLANS[idx].name}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Détail du VLAN sélectionné */}
              <div className="mt-2.5 pt-2.5 border-t border-offwhite/12 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <span className="text-signal font-bold">
                  {activeVlan.id} · {activeVlan.name}
                </span>
                <span className="text-paper/85">{activeVlan.subnet} ({activeVlan.hosts})</span>
                <span className="w-full text-paper/65 text-[10px]">Services : {activeVlan.services}</span>
              </div>
            </div>

            <p className="page-anim text-xs sm:text-sm text-ink/80 leading-relaxed">
              Conception complète d’une topologie multi-services pour PME : découpage IPv4/VLSM, segmentation par
              département, routage inter-VLAN et déploiement des services DHCP, DNS et HTTP validés sous Cisco Packet
              Tracer.
            </p>

            <div className="page-anim flex flex-wrap gap-1.5">
              {['Cisco Packet Tracer', 'TCP/IP & VLSM', 'VLAN 802.1Q', 'DHCP / DNS', 'Routage'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/85"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 06 — PROJET 02 : APPLICATION WEB DE GESTION & MERISE/SQL
      // ================================================================
      case 6:
        return renderPageChrome(
          6,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PROJET 02 · 2025 – PRÉSENT
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-paper font-mono text-[10px] text-ink/75">
                  GÉNIE LOGICIEL &amp; SGBD
                </span>
              </div>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-ink mt-1.5 leading-snug">
                Application Web de Gestion &amp; Base de Données SQL
              </h2>
              <p className="text-xs text-ink/60 font-medium">
                Projet Académique &amp; Soutenance Licence 3 — Technolab-ISTA
              </p>
            </div>

            {/* Pipeline d'ingénierie Merise -> Web */}
            <div className="page-anim bg-paper rounded-[1.5rem] p-4 border border-ink/10">
              <div className="font-mono text-[10px] uppercase tracking-wider text-signal font-bold mb-3">
                PIPELINE DE CONCEPTION MERISE → PRODUCTION
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { step: '01', name: 'Analyse', desc: 'Dictionnaire & règles' },
                  { step: '02', name: 'MCD / MLD', desc: 'Entités & relations' },
                  { step: '03', name: 'MPD / SQL', desc: 'Base MySQL normalisée' },
                  { step: '04', name: 'PHP / PDO', desc: 'Requêtes préparées' },
                  { step: '05', name: 'UI CRUD', desc: 'HTML5 / CSS3 / JS' },
                  { step: '06', name: 'Sécurité', desc: 'Contrôle des accès' },
                ].map((item) => (
                  <div key={item.step} className="bg-offwhite rounded-[1rem] p-2.5 border border-ink/8">
                    <span className="font-mono text-[10px] font-bold text-signal">{item.step}</span>
                    <div className="font-sans font-bold text-xs text-ink mt-0.5">{item.name}</div>
                    <div className="text-[10px] text-ink/65 leading-tight mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="page-anim space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ink/60">Livrables vérifiés</div>
              {[
                'Schémas MCD/MLD normalisés (3FN) et script SQL complet de création de base',
                'Interface web CRUD responsive avec requêtes préparées PDO contre les injections SQL',
                'Génération d’états et suivi structuré des opérations de gestion',
              ].map((d) => (
                <div key={d} className="flex items-start gap-2 text-xs text-ink/85">
                  <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            <div className="page-anim flex flex-wrap gap-1.5">
              {['Merise (MCD/MLD)', 'MySQL', 'PHP / PDO', 'HTML5 / CSS3', 'JavaScript'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/85"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 07 — PROJET 03 : DÉVELOPPEMENT WEB FRONT-END & PILOTAGE EXCEL
      // ================================================================
      case 7:
        return renderPageChrome(
          7,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PROJET 03 · 2024 – PRÉSENT
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-paper font-mono text-[10px] text-ink/75">
                  WEB &amp; PILOTAGE DATA
                </span>
              </div>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-ink mt-1.5 leading-snug">
                Développement Web Front-End &amp; Outils Excel
              </h2>
              <p className="text-xs text-ink/60 font-medium">
                Projets Pratiques &amp; Solutions Numériques — Mopti / Sévaré
              </p>
            </div>

            {/* Double carte comparative Web vs Gestion */}
            <div className="page-anim grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-ink text-offwhite rounded-[1.5rem] p-4 border border-ink/15 space-y-2">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-signal text-offwhite">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="font-sans font-bold text-sm">Interfaces React 19 &amp; GSAP</h3>
                <p className="text-xs text-paper/75 leading-relaxed">
                  Conception d’applications web modernes, rapides et mobile-first, incluant ce livre-CV interactif 3D
                  déployé sur Vercel avec assistant IA intégré.
                </p>
                <div className="font-mono text-[10px] text-signal">React 19 · Tailwind · GSAP 3</div>
              </div>

              <div className="bg-paper rounded-[1.5rem] p-4 border border-ink/10 space-y-2">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-ink text-offwhite">
                  <Sliders className="w-4 h-4 text-signal" />
                </div>
                <h3 className="font-sans font-bold text-sm text-ink">Pilotage &amp; KPI Excel</h3>
                <p className="text-xs text-ink/75 leading-relaxed">
                  Création de classeurs automatisés (TCD, formules avancées, graphiques dynamiques) pour le suivi
                  commercial, comptable et opérationnel.
                </p>
                <div className="font-mono text-[10px] text-signal">TCD · Formules · Reporting KPI</div>
              </div>
            </div>

            {/* Indicateurs clés */}
            <div className="page-anim grid grid-cols-3 gap-2">
              {[
                { kpi: '100%', label: 'Responsive Mobile-First' },
                { kpi: '15 P.', label: 'Architecture Livre 3D' },
                { kpi: 'KPI', label: 'Tableaux Automatisés' },
              ].map((stat) => (
                <div key={stat.label} className="bg-paper/80 rounded-[1.25rem] p-3 text-center border border-ink/8">
                  <div className="font-mono font-bold text-base text-signal">{stat.kpi}</div>
                  <div className="text-[10px] text-ink/70 mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="page-anim flex flex-wrap gap-1.5">
              {['React 19', 'Tailwind CSS', 'GSAP 3', 'Excel Avancé', 'Git / GitHub', 'Vercel'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/85"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 08 — PROJET 04 : SYSTÈMES, VIRTUALISATION & SUPPORT IT (DARK)
      // ================================================================
      case 8:
        return renderPageChrome(
          8,
          true,
          <div className="space-y-4">
            <div className="page-anim">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PROJET 04 · 2024 – 2025
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-offwhite/10 font-mono text-[10px] text-paper/80">
                  SYSTÈMES &amp; SUPPORT IT
                </span>
              </div>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-offwhite mt-1.5 leading-snug">
                Administration Systèmes, Virtualisation &amp; Maintenance
              </h2>
              <p className="text-xs text-paper/65">
                Ateliers Pratiques &amp; Assistance Technique — Sévaré / Mopti
              </p>
            </div>

            {/* Console Sysadmin stylisée */}
            <div className="page-anim rounded-[1.5rem] bg-black/55 border border-offwhite/15 p-4 font-mono text-[11px] space-y-2">
              <div className="flex items-center gap-1.5 pb-2 border-b border-offwhite/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[10px] text-paper/55">sysadmin@kanakomo-lab:~</span>
              </div>
              <div className="text-emerald-400">$ systemctl status lab-virtualization</div>
              <div className="text-paper/80 pl-2">
                ● OS : Windows 10/11, Windows Server, Ubuntu/Debian
              </div>
              <div className="text-paper/80 pl-2">
                ● Hyperviseurs : VirtualBox &amp; VMware Workstation
              </div>
              <div className="text-emerald-400">$ run-checklist --support N1/N2</div>
              <div className="text-paper/80 pl-2">
                [OK] Comptes, permissions NTFS/POSIX &amp; partages réseau
              </div>
              <div className="text-paper/80 pl-2">
                [OK] Diagnostic matériel/logiciel, sauvegarde &amp; sécurité
              </div>
            </div>

            <div className="page-anim grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-offwhite/5 rounded-[1.25rem] p-3.5 border border-offwhite/10">
                <HardDrive className="w-4 h-4 text-signal mb-1.5" />
                <div className="font-sans font-bold text-xs text-offwhite">Maintenance Préventive</div>
                <p className="text-[11px] text-paper/70 mt-1">
                  Dépannage poste utilisateur, mises à jour, sauvegardes et hygiène sécurité.
                </p>
              </div>
              <div className="bg-offwhite/5 rounded-[1.25rem] p-3.5 border border-offwhite/10">
                <Terminal className="w-4 h-4 text-signal mb-1.5" />
                <div className="font-sans font-bold text-xs text-offwhite">Environnements Lab</div>
                <p className="text-[11px] text-paper/70 mt-1">
                  Création de VMs isolées pour tester services réseaux, scripts et SGBD.
                </p>
              </div>
            </div>
          </div>
        );

      // ================================================================
      // PAGE 09 — PROJET 05 : CRÉATION DE CONTENU DIGITAL & VULGARISATION
      // ================================================================
      case 9:
        return renderPageChrome(
          9,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PROJET 05 · 2023 – PRÉSENT
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-paper font-mono text-[10px] text-ink/75">
                  CRÉATION &amp; COMMUNICATION
                </span>
              </div>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-ink mt-1.5 leading-snug">
                Créateur de Contenu Digital &amp; Vulgarisateur Tech
              </h2>
              <p className="text-xs text-ink/60 font-medium">
                Indépendant — Plateformes Sociales &amp; Communauté Locale
              </p>
            </div>

            {/* Carte Studio Editorial */}
            <div className="page-anim bg-paper rounded-[1.75rem] p-5 border border-ink/10 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-signal text-offwhite shrink-0">
                  <Play className="w-4 h-4 ml-0.5" />
                </span>
                <div>
                  <div className="font-sans font-bold text-sm text-ink">Studio Pédagogique &amp; Storytelling</div>
                  <div className="font-mono text-[10px] text-ink/60">SCÉNARIO → TOURNAGE → MONTAGE → DIFFUSION</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">
                Scénarisation, tournage, montage vidéo et design graphique de contenus pédagogiques consacrés au
                numérique, à la bureautique et à l’informatique pratique.
              </p>
            </div>

            {/* Ce que cela apporte à un employeur */}
            <div className="page-anim space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-signal font-bold">
                ATOUT DIFFÉRENCIANT EN ENTREPRISE
              </div>
              {[
                'Capacité à expliquer un sujet technique à des non-techniciens (direction, clients, utilisateurs)',
                'Production de supports visuels, tutoriels internes et présentations à forte valeur ajoutée',
                'Veille active sur les outils numériques, réseaux sociaux et productivité IA',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-xs text-ink/85">
                  <Sparkles className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="page-anim flex flex-wrap gap-1.5">
              {['Montage Vidéo', 'Design Visuel', 'Storytelling Tech', 'Bureautique', 'Communication'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/85"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 10 — RADAR DE COMPÉTENCES INTERACTIF (SVG ANIMÉ)
      // ================================================================
      case 10:
        return renderPageChrome(
          10,
          true,
          <div className="space-y-3">
            <div className="page-anim flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  TABLEAU DE BORD · 5 AXES
                </span>
                <h2 className="font-sans font-bold text-xl sm:text-2xl text-offwhite mt-0.5">
                  Radar de Compétences
                </h2>
              </div>
              <span className="font-mono text-[10px] text-signal px-2.5 py-1 rounded-full bg-signal/15 border border-signal/35">
                CLIQUEZ UN AXE
              </span>
            </div>

            <div className="page-anim flex justify-center">
              <svg
                viewBox="0 0 380 320"
                className="w-full max-w-[245px] sm:max-w-[290px] overflow-visible"
                role="img"
                aria-label="Radar des 5 compétences principales de Mohamed Kanakomo"
              >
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
                {RADAR_SKILLS.map((skill, idx) => {
                  const end = getRadarPoint(idx, RADAR_SKILLS.length, 1);
                  return (
                    <line
                      key={skill.label}
                      x1="190"
                      y1="165"
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(245, 243, 238, 0.22)"
                      strokeWidth="1"
                    />
                  );
                })}
                <polygon
                  className="radar-polygon"
                  points={radarPolygonPoints}
                  fill="#2563EB"
                  fillOpacity="0.25"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {RADAR_SKILLS.map((skill, idx) => {
                  const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
                  const labelPt = getRadarPoint(idx, RADAR_SKILLS.length, 1.24);
                  const anchor = labelPt.x < 170 ? 'end' : labelPt.x > 210 ? 'start' : 'middle';
                  const isActive = idx === activeSkillIdx;
                  return (
                    <g key={skill.label} onClick={() => setActiveSkillIdx(idx)} className="cursor-pointer">
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? '6' : '4'}
                        fill={isActive ? '#2563EB' : '#F5F3EE'}
                        stroke={isActive ? '#F5F3EE' : '#2563EB'}
                        strokeWidth="2"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor={anchor}
                        dominantBaseline="middle"
                        className={`font-mono text-[9.5px] uppercase ${
                          isActive ? 'fill-signal font-bold' : 'fill-offwhite/85'
                        }`}
                      >
                        {skill.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Sélecteur rapide + fiche détail */}
            <div className="page-anim flex flex-wrap gap-1.5">
              {RADAR_SKILLS.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActiveSkillIdx(idx)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] border transition-colors ${
                    idx === activeSkillIdx
                      ? 'bg-signal text-offwhite border-signal'
                      : 'bg-offwhite/5 text-paper/80 border-offwhite/15 hover:bg-offwhite/10'
                  }`}
                >
                  {s.label} · {s.value}%
                </button>
              ))}
            </div>

            <div className="page-anim bg-offwhite/5 border border-offwhite/12 rounded-[1.25rem] p-3.5 space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-signal uppercase">
                <span>Focus : {activeSkill.label}</span>
                <span className="font-bold">{activeSkill.value}%</span>
              </div>
              <p className="text-xs text-paper/85 leading-snug">{activeSkill.detail}</p>
              <p className="text-[11px] font-mono text-paper/60">Usage : {activeSkill.application}</p>
            </div>
          </div>
        );

      // ================================================================
      // PAGE 11 — STACK TECHNIQUE & MATRICE DES OUTILS
      // ================================================================
      case 11:
        return renderPageChrome(
          11,
          false,
          <div className="space-y-3.5">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                INVENTAIRE OPÉRATIONNEL
              </span>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-ink mt-0.5">
                Stack &amp; Matrice des Outils
              </h2>
            </div>

            {/* 5 Piliers compacts */}
            <div className="page-anim grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SKILL_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`bg-paper rounded-[1.25rem] p-3 border border-ink/10 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-signal text-offwhite shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <h3 className="font-sans font-bold text-xs text-ink">{pillar.title}</h3>
                      </div>
                      <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-offwhite border border-ink/10 text-ink/70">
                        {pillar.level}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pillar.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 rounded-full bg-offwhite font-mono text-[10px] text-ink/80 border border-ink/8"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Matrice Outils */}
            <div className="page-anim grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              {TOOL_MATRIX.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.category} className="bg-ink text-offwhite rounded-[1.25rem] p-2.5">
                    <Icon className="w-3.5 h-3.5 text-signal mb-1" />
                    <div className="font-mono text-[9px] uppercase font-bold text-paper/90 leading-tight">
                      {group.category}
                    </div>
                    <div className="text-[10px] text-paper/65 mt-1 leading-snug">
                      {group.tools.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 12 — DIPLÔMES : DEF, BAC, DUT 2 & LICENCE 3 RSI (DARK)
      // ================================================================
      case 12:
        return renderPageChrome(
          12,
          true,
          <div className="space-y-3.5">
            <div className="page-anim flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  PARCOURS DIPLÔMANT · 4 ÉTAPES
                </span>
                <h2 className="font-sans font-bold text-2xl sm:text-3xl text-offwhite mt-0.5">
                  DEF · BAC · DUT 2 · L3 RSI
                </h2>
              </div>
              <GraduationCap className="w-6 h-6 text-signal shrink-0" />
            </div>

            {/* Frise interactive des 4 diplômes */}
            <div className="page-anim grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {FORMATIONS.map((item, idx) => {
                const isSelected = idx === activeDiplomaIdx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setActiveDiplomaIdx(idx)}
                    className={`px-2 py-2 rounded-[1rem] border text-center transition-all ${
                      isSelected
                        ? 'bg-signal text-offwhite border-signal shadow-lg shadow-signal/30'
                        : 'bg-offwhite/5 text-paper/80 border-offwhite/12 hover:bg-offwhite/10'
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold">{item.code}</div>
                    <div className="font-mono text-[9px] opacity-75 mt-0.5 truncate">{item.year.split(' ')[0]}</div>
                  </button>
                );
              })}
            </div>

            {/* Fiche détaillée du diplôme sélectionné */}
            <div className="page-anim bg-signal/12 border border-signal/40 rounded-[1.5rem] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-signal">{activeDiploma.year}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-signal text-offwhite font-mono text-[9px] uppercase font-bold">
                  {activeDiploma.badge}
                </span>
              </div>
              <h3 className="font-sans font-bold text-sm sm:text-base text-offwhite leading-snug">
                {activeDiploma.degree}
              </h3>
              <div className="font-mono text-[10px] text-paper/75">{activeDiploma.school}</div>
              <p className="text-xs text-paper/85 leading-relaxed">{activeDiploma.details}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDiploma.modules.map((mod) => (
                  <span
                    key={mod}
                    className="px-2.5 py-0.5 rounded-full bg-ink/70 border border-offwhite/15 font-mono text-[9.5px] text-offwhite"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Synthèse compacte des 4 diplômes */}
            <div className="page-anim space-y-1.5">
              {FORMATIONS.map((item, idx) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setActiveDiplomaIdx(idx)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[1rem] border text-left transition-colors ${
                    idx === activeDiplomaIdx
                      ? 'bg-offwhite/12 border-signal/60'
                      : 'bg-offwhite/4 border-offwhite/10 hover:bg-offwhite/8'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] font-bold text-signal shrink-0 w-12">{item.code}</span>
                    <span className="text-xs text-offwhite/90 truncate">{item.degree}</span>
                  </div>
                  <span className="font-mono text-[10px] text-paper/60 shrink-0">{item.year.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 13 — SAVOIR-ÊTRE, LANGUES & VEILLE TECHNOLOGIQUE
      // ================================================================
      case 13:
        return renderPageChrome(
          13,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                POSTURE &amp; CULTURE
              </span>
              <h2 className="font-serif italic text-3xl text-ink leading-none mt-1">
                Savoir-être &amp; Langues
              </h2>
            </div>

            {/* Soft Skills */}
            <div className="page-anim bg-paper rounded-[1.5rem] p-4 border border-ink/10 space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-signal font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>Compétences Transversales</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 bg-offwhite rounded-[1rem] px-3 py-2 border border-ink/6 text-xs text-ink/85"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-signal shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Langues avec jauges minimalistes */}
            <div className="page-anim bg-paper/75 rounded-[1.5rem] p-4 border border-ink/10 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-signal font-bold">
                <Languages className="w-3.5 h-3.5" />
                <span>Langues Parlées &amp; Techniques</span>
              </div>
              {[
                { name: 'Français', level: 'Courant / Académique', pct: 95 },
                { name: 'Bambara & langues locales', level: 'Natif', pct: 100 },
                { name: 'Anglais technique', level: 'Intermédiaire (IT & Docs)', pct: 72 },
              ].map((lang) => (
                <div key={lang.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-ink">{lang.name}</span>
                    <span className="font-mono text-[10px] text-ink/65">{lang.level}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-offwhite overflow-hidden border border-ink/10">
                    <div className="h-full rounded-full bg-signal" style={{ width: `${lang.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Veille */}
            <div className="page-anim flex flex-wrap gap-1.5">
              {[
                'Réseaux & Cybersécurité',
                'Dev Web Moderne',
                'IA & Productivité IT',
                'Création Vidéo & Tech',
                'Transformation Digitale Mali',
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/85"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        );

      // ================================================================
      // PAGE 14 — POSTES CIBLÉS & PROPOSITION DE VALEUR RECRUTEUR
      // ================================================================
      case 14:
        return renderPageChrome(
          14,
          false,
          <div className="space-y-4">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                OBJECTIFS PROFESSIONNELS
              </span>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl text-ink mt-0.5 leading-tight">
                Postes &amp; Stages Ciblés
              </h2>
              <p className="text-xs text-ink/65 mt-1">
                Mobilité : <strong className="text-ink">{CONTACT_CONFIG.mobility}</strong>
              </p>
            </div>

            <div className="space-y-2">
              {TARGET_ROLES.map((role, idx) => (
                <div
                  key={role.title}
                  className="page-anim flex items-start gap-3 bg-paper rounded-[1.25rem] p-3 border border-ink/10"
                >
                  <span className="font-mono text-[10px] font-bold text-offwhite bg-signal w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-sans font-bold text-xs sm:text-sm text-ink">{role.title}</div>
                    <div className="text-[11px] text-ink/70 mt-0.5 leading-snug">{role.focus}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Encart Valeur Ajoutée */}
            <div className="page-anim bg-ink text-offwhite rounded-[1.5rem] p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase text-signal font-bold">
                  PRÊT POUR LA SOUTENANCE &amp; L’ENTREPRISE
                </div>
                <p className="text-xs text-paper/80 mt-1">
                  Téléchargez la version PDF imprimable ou passez à la page 15 pour envoyer un message direct.
                </p>
              </div>
              <a
                href={CONTACT_CONFIG.cvFile}
                download={CONTACT_CONFIG.cvDownloadName}
                className="btn-magnetic inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-signal text-offwhite font-mono text-[11px] shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>
        );

      // ================================================================
      // PAGE 15 — CONTACT DIRECT & QUATRIÈME DE COUVERTURE (BACK COVER)
      // ================================================================
      case 15:
      default:
        return renderPageChrome(
          15,
          true,
          <div className="space-y-4">
            <div className="page-anim">
              <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                QUATRIÈME DE COUVERTURE · LE PONT
              </span>
              <h2 className="font-serif italic text-3xl sm:text-4xl text-offwhite leading-none mt-1">
                Travaillons ensemble
              </h2>
            </div>

            {/* Coordonnées rapides */}
            <div className="page-anim grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="bg-offwhite/8 border border-offwhite/15 rounded-[1.25rem] p-3 flex items-center justify-between gap-2">
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="min-w-0 flex items-center gap-2 text-xs">
                  <Mail className="w-4 h-4 text-signal shrink-0" />
                  <span className="truncate font-medium">{CONTACT_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copier l'e-mail"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-offwhite/10 hover:bg-signal transition-colors shrink-0"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={CONTACT_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                className="bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 rounded-[1.25rem] p-3 flex items-center gap-2 text-xs transition-colors"
              >
                <Github className="w-4 h-4 text-signal shrink-0" />
                <span className="truncate font-medium">@kanakomomohamed05-eng</span>
              </a>
            </div>

            {/* Formulaire direct intégré */}
            <div className="page-anim bg-offwhite text-ink rounded-[1.5rem] p-4">
              {submitted ? (
                <div className="text-center py-3 space-y-2.5">
                  <CheckCircle2 className="w-8 h-8 text-signal mx-auto" />
                  <div className="font-sans font-bold text-sm">Message prêt pour Mohamed</div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                        formData.subject
                      )}&body=${encodeURIComponent(
                        `Bonjour Mohamed,\n\nNom : ${formData.name}\nEmail : ${formData.email}\n\n${formData.message}`
                      )}`}
                      className="btn-magnetic inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-signal text-offwhite text-xs font-medium"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Ouvrir messagerie</span>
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
                      className="px-3.5 py-2 rounded-full border border-ink/20 text-xs"
                    >
                      Nouveau
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-2.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nom / Entreprise"
                      className="w-full px-3 py-2 rounded-full bg-paper/80 border border-ink/15 text-xs focus:outline-none focus:border-signal"
                    />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Votre e-mail"
                      className="w-full px-3 py-2 rounded-full bg-paper/80 border border-ink/15 text-xs focus:outline-none focus:border-signal"
                    />
                  </div>
                  <textarea
                    rows="2"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Proposez un stage PFE, un entretien ou une collaboration..."
                    className="w-full px-3 py-2 rounded-[1rem] bg-paper/80 border border-ink/15 text-xs focus:outline-none focus:border-signal resize-none"
                  />
                  <button
                    type="submit"
                    className="btn-magnetic w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-signal text-offwhite font-semibold text-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Envoyer un message direct</span>
                  </button>
                </form>
              )}
            </div>

            {/* Liens sociaux + Actions + Statut En ligne */}
            <div className="page-anim flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <a
                  href={CONTACT_CONFIG.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-offwhite/10 hover:bg-signal inline-flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONTACT_CONFIG.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-offwhite/10 hover:bg-signal inline-flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Imprimer"
                  className="w-8 h-8 rounded-full bg-offwhite/10 hover:bg-signal inline-flex items-center justify-center transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(1)}
                  className="px-3 py-1.5 rounded-full bg-offwhite/10 hover:bg-offwhite/20 font-mono text-[10px] transition-colors"
                >
                  ↺ Couverture
                </button>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-offwhite/8 border border-offwhite/15 font-mono text-[10px] text-paper/90">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot-active" />
                <span>En ligne · {new Date().getFullYear()}</span>
              </div>
            </div>
          </div>
        );
    }
  };

  const activeMeta = BOOK_PAGES_META[currentPage - 1];
  const isSpreadView = effectiveMode === 'spread' && visiblePages.length === 2;
  const maxVisiblePage = visiblePages[visiblePages.length - 1];
  const progressPct = Math.round((maxVisiblePage / TOTAL_PAGES) * 100);
  const pageLabel =
    visiblePages.length === 2
      ? `${String(visiblePages[0]).padStart(2, '0')}–${String(visiblePages[1]).padStart(2, '0')} / ${TOTAL_PAGES}`
      : `${String(visiblePages[0]).padStart(2, '0')} / ${TOTAL_PAGES}`;

  return (
    <div
      ref={rootRef}
      onWheel={handleBookWheel}
      className="relative h-[100dvh] w-full bg-[#0d0e12] text-offwhite flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Overlay de bruit CSS global à 0.05 d'opacité */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Halo subtil d'ambiance atelier haut de gamme */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(37,99,235,0.22),transparent_58%),radial-gradient(ellipse_at_85%_85%,rgba(37,99,235,0.12),transparent_50%)]"
      />

      {/* A. NAVBAR FLOTTANTE — Fine & Élégante pour laisser un maximum de hauteur au livre */}
      <header className="relative z-30 px-2.5 sm:px-4 pt-2 pb-1 flex justify-center shrink-0 no-print">
        <nav
          aria-label="Barre de contrôle du livre"
          className="flex items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-1.5 rounded-full bg-ink/85 backdrop-blur-xl border border-offwhite/15 shadow-2xl max-w-[1400px] w-full"
        >
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="flex items-center gap-2 text-left link-lift shrink-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-signal text-offwhite font-mono text-xs font-bold shrink-0">
              MK
            </span>
            <div className="hidden md:block leading-tight">
              <div className="font-sans font-bold text-xs lg:text-sm text-offwhite">Mohamed Kanakomo</div>
              <div className="font-mono text-[9.5px] text-paper/65 uppercase">Livre Portfolio · 15 Pages</div>
            </div>
          </button>

          {/* Indicateur central chapitre + folio */}
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-offwhite/6 border border-offwhite/10 min-w-0">
            <BookOpen className="w-3.5 h-3.5 text-signal shrink-0" />
            <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-offwhite whitespace-nowrap">
              {pageLabel}
            </span>
            <span className="hidden sm:inline text-offwhite/30">|</span>
            <span className="hidden sm:inline font-mono text-[10px] text-paper/75 truncate max-w-[140px] lg:max-w-[210px]">
              {activeMeta.short}
            </span>
          </div>

          {/* Actions droite : Recherche, Auto-Flip, Son, Partage, Plein Écran, Mode 1/2 Pages, Sommaire, CV */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title="Rechercher dans le livre (Ctrl+K)"
              aria-label="Rechercher dans le livre"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 text-paper/90 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-signal" />
            </button>

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              title={autoPlay ? 'Arrêter la lecture automatique' : 'Mode présentation automatique (7s/page)'}
              aria-label={autoPlay ? 'Arrêter la lecture automatique' : 'Lancer la lecture automatique'}
              className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full border font-mono text-[10px] transition-colors ${
                autoPlay
                  ? 'bg-signal text-offwhite border-signal'
                  : 'bg-offwhite/8 hover:bg-offwhite/15 border-offwhite/15 text-paper/90'
              }`}
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 text-signal" />}
              <span className="hidden lg:inline">{autoPlay ? 'Pause' : 'Auto'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              title={soundEnabled ? 'Couper le son de feuilletage' : 'Activer le son de feuilletage'}
              aria-label={soundEnabled ? 'Couper le son' : 'Activer le son'}
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 text-paper/90 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-signal" /> : <VolumeX className="w-3.5 h-3.5 text-paper/50" />}
            </button>

            <button
              type="button"
              onClick={handleSharePage}
              title="Copier le lien direct vers cette page"
              aria-label="Partager cette page"
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 text-paper/90 transition-colors"
            >
              {sharedToast ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-signal" />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Quitter le plein écran' : 'Mode plein écran soutenance'}
              aria-label={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
              className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 text-paper/90 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 text-signal" /> : <Maximize2 className="w-3.5 h-3.5 text-signal" />}
            </button>

            {/* Toggle Double-Page / Page Unique sur desktop */}
            {isDesktop && (
              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'spread' ? 'single' : 'spread'))}
                title={viewMode === 'spread' ? 'Passer en vue page unique' : 'Passer en vue livre ouvert'}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 font-mono text-[10px] text-paper/90 transition-colors"
              >
                {viewMode === 'spread' ? <FileText className="w-3.5 h-3.5 text-signal" /> : <BookOpen className="w-3.5 h-3.5 text-signal" />}
                <span className="hidden xl:inline">{viewMode === 'spread' ? '1 Page' : '2 Pages'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setRecruiterOpen(true)}
              title="Espace Recruteur : Simulateur d'adéquation, vCard & QR Code"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-offwhite/8 hover:bg-signal border border-signal/50 font-mono text-[10px] text-offwhite transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-signal group-hover:text-offwhite" />
              <span className="hidden lg:inline">Recruteur</span>
            </button>

            <button
              type="button"
              onClick={() => setTocOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-offwhite/8 hover:bg-offwhite/15 border border-offwhite/15 font-mono text-[10px] text-paper/90 transition-colors"
            >
              <List className="w-3.5 h-3.5 text-signal" />
              <span className="hidden sm:inline">Sommaire</span>
              {bookmarks.length > 0 && (
                <span className="px-1.5 rounded-full bg-signal text-offwhite text-[9px] font-bold">
                  {bookmarks.length}
                </span>
              )}
            </button>

            <a
              href={CONTACT_CONFIG.cvFile}
              download={CONTACT_CONFIG.cvDownloadName}
              className="btn-magnetic inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-signal text-offwhite text-xs font-medium shadow-md shadow-signal/30 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CV PDF</span>
            </a>
          </div>
        </nav>
      </header>

      {/* B. SCÈNE 3D DU LIVRE GRAND FORMAT — HAUTEUR MAXIMISÉE SUR TOUS LES ÉCRANS */}
      <main className="relative z-20 flex-1 min-h-0 flex items-center justify-center px-2 sm:px-4 lg:px-6 py-1 sm:py-1.5">
        {/* Bouton Précédent flottant (Tablette & Desktop) */}
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Page précédente"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-ink/85 hover:bg-signal border border-offwhite/15 text-offwhite mr-2.5 lg:mr-4 transition-all disabled:opacity-25 disabled:pointer-events-none btn-magnetic shrink-0 no-print"
        >
          <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Conteneur 3D Perspective du Livre Grand Format */}
        <div
          ref={bookRef}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (deltaX < -45) goNext();
            else if (deltaX > 45) goPrev();
          }}
          className={`book-stage relative w-full h-full flex items-center justify-center transition-all duration-500 ${
            isSpreadView ? 'max-w-[1320px] xl:max-w-[1400px]' : 'max-w-[680px]'
          }`}
        >
          <div className="book-shell relative w-full h-full max-h-[920px] rounded-[1.5rem] sm:rounded-[2rem] lg:rounded-[2.25rem] overflow-hidden bg-ink flex flex-col">
            {/* Barre de progression fine en haut du livre */}
            <div className="h-[3px] w-full bg-offwhite/10 shrink-0 no-print" aria-hidden="true">
              <div
                className="h-full bg-signal transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="relative flex-1 min-h-0 flex">
            {/* Tranche de pages empilées à gauche (quand le livre est ouvert) */}
            {isSpreadView && (
              <div
                aria-hidden="true"
                className="paper-edge-left w-2.5 shrink-0 border-r border-ink/20 opacity-90"
              />
            )}

            {/* Corps du Livre : Double-Page ou Page Unique */}
            <div
              key={`${visiblePages.join('-')}-${effectiveMode}`}
              className={`relative flex-1 grid ${isSpreadView ? 'grid-cols-2' : 'grid-cols-1'} ${
                flipState?.dir === 'next'
                  ? 'page-reveal-next'
                  : flipState?.dir === 'prev'
                  ? 'page-reveal-prev'
                  : ''
              }`}
            >
              {visiblePages.map((pNum, idx) => {
                const isDark = BOOK_PAGES_META[pNum - 1]?.dark;
                const isLeftSide = isSpreadView && idx === 0;
                const isRightSide = isSpreadView && idx === 1;
                const spineShadowClass = isLeftSide
                  ? isDark
                    ? 'book-page-dark-left'
                    : 'book-page-left'
                  : isRightSide
                  ? isDark
                    ? 'book-page-dark-right'
                    : 'book-page-right'
                  : '';

                return (
                  <article
                    key={pNum}
                    aria-label={`Page ${pNum} sur ${TOTAL_PAGES} : ${BOOK_PAGES_META[pNum - 1].title}`}
                    className={`relative h-full overflow-hidden ${spineShadowClass} ${
                      isLeftSide ? 'border-r border-ink/15' : ''
                    }`}
                  >
                    {renderPageContent(pNum)}

                    {/* Zones de coin cliquables pour feuilleter comme un vrai livre */}
                    {canGoPrev && (isLeftSide || !isSpreadView) && (
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Tourner vers la page précédente"
                        className="page-corner-prev absolute bottom-0 left-0 w-14 h-14 opacity-0 hover:opacity-100 cursor-pointer z-20 no-print"
                        title="Page précédente (←)"
                      />
                    )}
                    {canGoNext && (isRightSide || !isSpreadView) && (
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Tourner vers la page suivante"
                        className="page-corner-next absolute bottom-0 right-0 w-14 h-14 opacity-0 hover:opacity-100 cursor-pointer z-20 no-print"
                        title="Page suivante (→)"
                      />
                    )}
                  </article>
                );
              })}

              {/* Pliure centrale réaliste en mode livre ouvert */}
              {isSpreadView && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r from-black/15 via-black/30 to-black/15 z-10"
                />
              )}

              {/* Feuillet 3D animé pendant la transition de page */}
              {flipState && (
                <div
                  key={flipState.key}
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 z-30 ${
                    isSpreadView ? 'w-1/2' : 'w-full'
                  } ${
                    flipState.dir === 'next'
                      ? `${isSpreadView ? 'right-0' : 'left-0'} flip-leaf-next bg-gradient-to-l from-paper via-offwhite to-paper/90`
                      : 'left-0 flip-leaf-prev bg-gradient-to-r from-paper via-offwhite to-paper/90'
                  }`}
                />
              )}
            </div>

            {/* Tranche de pages empilées à droite */}
            {canGoNext && (
              <div
                aria-hidden="true"
                className="paper-edge-right w-1.5 sm:w-2.5 shrink-0 border-l border-ink/20 opacity-90"
              />
            )}
            </div>
          </div>
        </div>

        {/* Bouton Suivant flottant (Tablette & Desktop) */}
        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Page suivante"
          className="hidden md:inline-flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-ink/85 hover:bg-signal border border-offwhite/15 text-offwhite ml-3 lg:ml-5 transition-all disabled:opacity-25 disabled:pointer-events-none btn-magnetic shrink-0 no-print"
        >
          <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>
      </main>

      {/* C. BARRE DE FEUILLETAGE BASSE — 15 PAGES + ASSISTANT IA INTÉGRÉ (ZÉRO CHEVAUCHEMENT) */}
      <footer className="relative z-30 px-2.5 sm:px-4 pb-safe pt-1 flex flex-col items-center gap-1.5 shrink-0 no-print">
        <div className="max-w-5xl w-full flex items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-ink/85 backdrop-blur-xl border border-offwhite/12 shadow-xl">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Page précédente"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-offwhite/8 hover:bg-signal text-offwhite font-mono text-[11px] transition-colors disabled:opacity-30 shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Préc.</span>
          </button>

          {/* 15 pastilles de pages cliquables (scroll horizontal fluide sur petit écran) */}
          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5 min-w-0">
            {BOOK_PAGES_META.map((meta) => {
              const isVisible = visiblePages.includes(meta.num);
              const isMarked = bookmarks.includes(meta.num);
              return (
                <button
                  key={meta.num}
                  type="button"
                  onClick={() => goToPage(meta.num)}
                  title={`Page ${String(meta.num).padStart(2, '0')} — ${meta.title}`}
                  aria-label={`Aller à la page ${meta.num}`}
                  className={`relative h-6 min-w-[24px] sm:min-w-[26px] px-1 rounded-full font-mono text-[10px] transition-all shrink-0 ${
                    isVisible
                      ? 'bg-signal text-offwhite font-bold shadow-md shadow-signal/40 scale-105'
                      : 'bg-offwhite/8 text-paper/65 hover:bg-offwhite/20 hover:text-offwhite'
                  }`}
                >
                  {String(meta.num).padStart(2, '0')}
                  {isMarked && !isVisible && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-signal" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label="Page suivante"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-offwhite/8 hover:bg-signal text-offwhite font-mono text-[11px] transition-colors disabled:opacity-30"
            >
              <span className="hidden sm:inline">Suiv.</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setChatOpen((prev) => !prev)}
              aria-expanded={chatOpen}
              title="Ouvrir l'Assistant CV IA"
              className={`btn-magnetic inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full border font-mono text-[11px] transition-colors ${
                chatOpen
                  ? 'bg-signal text-offwhite border-signal'
                  : 'bg-offwhite/10 hover:bg-signal text-offwhite border-signal/60'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{chatOpen ? 'Fermer IA' : 'IA'}</span>
            </button>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3 font-mono text-[10px] text-paper/45">
          <span className="inline-flex items-center gap-1">
            <Compass className="w-3 h-3 text-signal" />
            Molette, flèches ← →, glisser ou Ctrl+K pour explorer les 15 pages
          </span>
        </div>
      </footer>

      {/* D. TIROIR SOMMAIRE GLOBAL (15 PAGES) */}
      {tocOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end no-print"
          onClick={() => setTocOpen(false)}
        >
          <aside
            aria-label="Sommaire des 15 pages"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-offwhite text-ink p-6 flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 border-b border-ink/10">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  NAVIGATION RAPIDE · 15 PAGES
                </span>
                <h2 className="font-serif italic text-3xl text-ink leading-none mt-1">Sommaire</h2>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                aria-label="Fermer le sommaire"
                className="w-9 h-9 rounded-full bg-paper hover:bg-ink hover:text-offwhite inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Outils rapides accessibles sur mobile dans le tiroir Sommaire */}
            <div className="flex sm:hidden items-center justify-between gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-paper text-ink font-mono text-[10px]"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-signal" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundEnabled ? 'Son ON' : 'Son OFF'}</span>
              </button>
              <button
                type="button"
                onClick={handleSharePage}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-paper text-ink font-mono text-[10px]"
              >
                <Share2 className="w-3.5 h-3.5 text-signal" />
                <span>Partager</span>
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full bg-paper text-ink font-mono text-[10px]"
              >
                <Maximize2 className="w-3.5 h-3.5 text-signal" />
                <span>Plein écran</span>
              </button>
            </div>

            <div className="flex items-center gap-2 pt-3">
              <button
                type="button"
                onClick={() => setTocFilterBookmarks(false)}
                className={`flex-1 py-1.5 rounded-full font-mono text-[11px] transition-colors ${
                  !tocFilterBookmarks ? 'bg-ink text-offwhite' : 'bg-paper text-ink/70 hover:bg-paper/80'
                }`}
              >
                Toutes (15)
              </button>
              <button
                type="button"
                onClick={() => setTocFilterBookmarks(true)}
                className={`flex-1 py-1.5 rounded-full font-mono text-[11px] inline-flex items-center justify-center gap-1.5 transition-colors ${
                  tocFilterBookmarks ? 'bg-signal text-offwhite' : 'bg-paper text-ink/70 hover:bg-paper/80'
                }`}
              >
                <Bookmark className="w-3 h-3" />
                <span>Favoris ({bookmarks.length})</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-1.5 book-scroll">
              {BOOK_PAGES_META.filter((m) => !tocFilterBookmarks || bookmarks.includes(m.num)).map((meta) => {
                const isActive = visiblePages.includes(meta.num);
                const isMarked = bookmarks.includes(meta.num);
                return (
                  <button
                    key={meta.num}
                    type="button"
                    onClick={() => goToPage(meta.num)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-[1.25rem] border text-left transition-all ${
                      isActive
                        ? 'bg-signal text-offwhite border-signal shadow-md'
                        : 'bg-paper/75 hover:bg-paper border-ink/8 text-ink'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`font-mono text-[9px] uppercase tracking-wider ${
                          isActive ? 'text-offwhite/80' : 'text-signal font-bold'
                        }`}
                      >
                        {meta.act}
                      </div>
                      <div className="font-sans font-semibold text-xs sm:text-sm truncate">{meta.title}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isMarked && <Bookmark className="w-3 h-3 fill-current" />}
                      <span className="font-mono text-xs font-bold">{String(meta.num).padStart(2, '0')}</span>
                    </div>
                  </button>
                );
              })}
              {tocFilterBookmarks && bookmarks.length === 0 && (
                <div className="text-center py-8 text-xs text-ink/60 font-mono">
                  Aucun marque-page enregistré. Cliquez sur l’icône marque-page en haut d’une page pour l’épingler.
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* D2. MODALE RECHERCHE RAPIDE DANS LES 15 PAGES (Ctrl+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4 no-print"
          onClick={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Recherche rapide dans le livre"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-offwhite text-ink rounded-[2rem] shadow-2xl border border-ink/15 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-ink/10">
              <Search className="w-4 h-4 text-signal shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher : DUT 2, BAC, DEF, VLAN, Merise, React, Excel..."
                className="flex-1 bg-transparent text-sm text-ink focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="w-7 h-7 rounded-full bg-paper hover:bg-ink hover:text-offwhite inline-flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-3 space-y-1.5 book-scroll">
              {searchResults.map((meta) => (
                <button
                  key={meta.num}
                  type="button"
                  onClick={() => {
                    goToPage(meta.num);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-[1.25rem] bg-paper/70 hover:bg-signal hover:text-offwhite text-left transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase opacity-70">{meta.act}</div>
                    <div className="font-sans font-semibold text-xs sm:text-sm truncate">{meta.title}</div>
                  </div>
                  <span className="font-mono text-xs font-bold shrink-0">
                    P.{String(meta.num).padStart(2, '0')}
                  </span>
                </button>
              ))}
              {searchResults.length === 0 && (
                <div className="text-center py-6 font-mono text-xs text-ink/60">
                  Aucune page ne correspond à « {searchQuery} ».
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* D3. MODALE ESPACE RECRUTEUR : SIMULATEUR D'ADÉQUATION + VCARD + QR CODE */}
      {recruiterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setRecruiterOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Espace Recruteur et Fiche Express CV"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[86dvh] flex flex-col bg-offwhite text-ink rounded-[2rem] shadow-2xl border border-ink/15 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-ink text-offwhite px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal font-bold">
                  ESPACE RECRUTEUR &amp; JURY
                </span>
                <h2 className="font-sans font-bold text-base sm:text-lg text-offwhite mt-0.5">
                  Simulateur de Match &amp; Carte vCard
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRecruiterOpen(false)}
                aria-label="Fermer l'espace recruteur"
                className="w-8 h-8 rounded-full border border-offwhite/20 hover:bg-offwhite/10 inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Onglets */}
            <div className="flex gap-2 px-5 pt-4">
              <button
                type="button"
                onClick={() => setRecruiterTab('match')}
                className={`flex-1 py-2 rounded-full font-mono text-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                  recruiterTab === 'match'
                    ? 'bg-signal text-offwhite font-bold shadow-md'
                    : 'bg-paper text-ink/75 hover:bg-paper/80'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Simulateur Poste</span>
              </button>
              <button
                type="button"
                onClick={() => setRecruiterTab('card')}
                className={`flex-1 py-2 rounded-full font-mono text-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                  recruiterTab === 'card'
                    ? 'bg-signal text-offwhite font-bold shadow-md'
                    : 'bg-paper text-ink/75 hover:bg-paper/80'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>vCard &amp; QR Code</span>
              </button>
            </div>

            {/* Corps */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 book-scroll">
              {recruiterTab === 'match' ? (
                <>
                  <div className="bg-ink text-offwhite rounded-[1.5rem] p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-paper/70">
                        ADÉQUATION DU PROFIL MOHAMED KANAKOMO
                      </div>
                      <p className="text-xs text-paper/80 mt-1">
                        Cochez vos critères clés pour évaluer l’alignement avec son parcours DEF · BAC · DUT 2 · L3 RSI.
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-3xl font-bold text-signal">{matchScore}%</div>
                      <div className="font-mono text-[9px] uppercase text-emerald-400">
                        {matchScore >= 85 ? 'MATCH FORT' : matchScore > 0 ? 'COMPATIBLE' : 'SÉLECTIONNEZ'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {MATCH_CRITERIA.map((item) => {
                      const active = selectedCriteria.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setSelectedCriteria((prev) =>
                              prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                            )
                          }
                          className={`px-3 py-1.5 rounded-full font-mono text-[11px] border transition-colors ${
                            active
                              ? 'bg-signal text-offwhite border-signal font-bold'
                              : 'bg-paper text-ink/80 border-ink/10 hover:bg-paper/80'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {item.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink/60">
                      Preuves concrètes dans le livre
                    </div>
                    {MATCH_CRITERIA.filter((c) => selectedCriteria.includes(c.id)).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-start justify-between gap-3 bg-paper rounded-[1.25rem] p-3 border border-ink/10"
                      >
                        <div className="min-w-0">
                          <div className="font-sans font-bold text-xs text-ink">
                            {c.label} <span className="font-mono text-signal">({c.weight}%)</span>
                          </div>
                          <p className="text-[11px] text-ink/75 mt-0.5 leading-snug">{c.proof}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            goToPage(c.page);
                            setRecruiterOpen(false);
                          }}
                          className="px-2.5 py-1 rounded-full bg-offwhite hover:bg-signal hover:text-offwhite border border-ink/10 font-mono text-[10px] shrink-0 transition-colors"
                        >
                          P.{String(c.page).padStart(2, '0')} →
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="bg-paper rounded-[1.5rem] p-4 border border-ink/10 flex flex-col sm:flex-row items-center gap-4">
                    <div className="bg-white p-2.5 rounded-[1.25rem] border border-ink/10 shrink-0 shadow-sm">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=https://www.cv-mohamedkanakomo.com"
                        alt="QR Code vers le livre-CV de Mohamed Kanakomo"
                        width="128"
                        height="128"
                        className="w-32 h-32 rounded-lg"
                      />
                    </div>
                    <div className="text-center sm:text-left space-y-1.5">
                      <span className="font-mono text-[10px] uppercase text-signal font-bold">
                        PARTAGE INSTANTANÉ SOUTENANCE
                      </span>
                      <h3 className="font-sans font-bold text-base text-ink">Mohamed Kanakomo</h3>
                      <p className="text-xs text-ink/75 leading-relaxed">
                        Scannez ce QR Code pour ouvrir le livre-CV sur téléphone ou enregistrez la fiche contact
                        directement dans votre répertoire.
                      </p>
                      <div className="font-mono text-[10px] text-ink/60">www.cv-mohamedkanakomo.com</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadVCard}
                      className="btn-magnetic inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-signal text-offwhite font-semibold text-xs shadow-md"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Enregistrer Contact (.vcf)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyRecruiterSummary}
                      className="btn-magnetic inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-ink text-offwhite font-semibold text-xs"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Résumé CV copié !</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCheck className="w-4 h-4 text-signal" />
                          <span>Copier résumé CV texte</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast confirmation partage lien direct */}
      {sharedToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-ink text-offwhite border border-signal font-mono text-xs shadow-2xl no-print">
          Lien direct vers la page {String(currentPage).padStart(2, '0')} copié !
        </div>
      )}

      {/* E. PANNEAU ASSISTANT IA SOUTENANCE — DESIGN PRO & RÉPONSES INSTANTANÉES */}
      {chatOpen && (
        <div className="fixed bottom-16 right-3 sm:right-5 z-40 no-print">
          <section
            aria-label="Assistant IA du CV de Mohamed Kanakomo"
            className="w-[calc(100vw-1.5rem)] sm:w-[420px] max-h-[76dvh] flex flex-col bg-offwhite text-ink border border-signal/35 rounded-[2rem] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            <div className="bg-ink text-offwhite px-5 py-4 flex items-center justify-between gap-3 border-b border-offwhite/10">
              <div className="flex items-center gap-3 min-w-0">
                <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-signal text-offwhite shrink-0 shadow-md shadow-signal/40">
                  <Bot className="w-4 h-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-ink" />
                </span>
                <div className="min-w-0">
                  <div className="font-sans font-bold text-sm truncate">Assistant CV · Soutenance</div>
                  <div className="font-mono text-[10px] text-emerald-400 uppercase tracking-wider truncate">
                    En ligne · DEF · BAC · DUT 2 · L3 RSI
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {chatMessages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setChatMessages([])}
                    title="Réinitialiser"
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

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-paper/55 min-h-[240px] book-scroll">
              {chatMessages.length === 0 ? (
                <div className="space-y-3">
                  <div className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/10 text-xs sm:text-sm text-ink/85 leading-relaxed shadow-sm">
                    Bonjour ! Je suis l&apos;assistant IA officiel du livre-CV de <strong>Mohamed Kanakomo</strong>.
                    Posez-moi une question sur ses diplômes (<strong>DEF, BAC, DUT 2, Licence 3 RSI</strong>), ses
                    projets techniques ou ses coordonnées.
                  </div>
                  <div className="space-y-1.5">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink/55 px-1">
                      Questions rapides
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Présente Mohamed en 30s',
                        'Quels sont ses diplômes (DEF, BAC, DUT 2, L3) ?',
                        'Quels sont ses projets réseaux et SQL ?',
                        'Comment le contacter ou télécharger le CV ?',
                      ].map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          disabled={isChatBusy}
                          onClick={() => sendMessage({ text: suggestion })}
                          className="text-left px-3 py-1.5 rounded-full bg-offwhite hover:bg-signal hover:text-offwhite border border-ink/10 text-xs font-medium transition-colors disabled:opacity-50 shadow-sm"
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
                    <div key={message.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink/55 mb-1 px-1">
                        {isUser ? 'Vous' : 'Agent IA'}
                      </span>
                      <div
                        className={`max-w-[88%] rounded-[1.5rem] px-3.5 py-2.5 text-xs leading-relaxed space-y-1.5 ${
                          isUser ? 'bg-signal text-offwhite' : 'bg-offwhite text-ink border border-ink/10'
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
                            return (
                              <div
                                key={part.toolCallId || idx}
                                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-paper border border-ink/10 font-mono text-[10px] text-ink/75"
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    part.state === 'output-available' ? 'bg-emerald-500' : 'bg-signal animate-pulse'
                                  }`}
                                />
                                <span>{part.type.replace('tool-', '')}</span>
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

              {isChatBusy && (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[1.25rem] bg-offwhite border border-ink/10 font-mono text-[11px] text-ink/70">
                  <span>{chatStatus === 'submitted' ? 'Connexion...' : 'Réponse en cours...'}</span>
                  <button
                    type="button"
                    onClick={() => stopChat()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink text-offwhite text-[10px]"
                  >
                    <Square className="w-2.5 h-2.5" />
                    <span>Stop</span>
                  </button>
                </div>
              )}

              {chatError && (
                <div className="rounded-[1.25rem] bg-offwhite border border-red-500/30 p-3 text-xs text-ink/85 space-y-2">
                  <p className="font-medium text-red-600">Assistant IA momentanément indisponible.</p>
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
                placeholder="Question sur le CV..."
                className="flex-1 px-3.5 py-2 rounded-full bg-paper/70 border border-ink/15 text-xs text-ink focus:outline-none focus:border-signal disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isChatBusy || !chatInput.trim()}
                aria-label="Envoyer"
                className="btn-magnetic inline-flex items-center justify-center w-9 h-9 rounded-full bg-signal text-offwhite shrink-0 disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
