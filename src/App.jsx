import { useEffect, useRef, useState } from 'react';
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
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Coordonnées et liens configurables en un seul endroit
const CONTACT_CONFIG = {
  email: 'mohamed.kanakomo@outlook.com',
  phoneDisplay: '+223 70 00 00 00',
  location: 'Mopti / Sévaré, Mali',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  youtube: 'https://www.youtube.com',
  cvFile: '/CV_Mohamed_Kanakomo.pdf',
  cvDownloadName: 'CV_Mohamed_Kanakomo.pdf',
};

const EXPERIENCES = [
  {
    period: '2025 – PRÉSENT',
    role: 'Projets Réseaux, Systèmes & Bases de Données (RSI)',
    org: 'Institut Technolab-ISTA — Antenne de Mopti',
    tag: 'INFRASTRUCTURE & SYSTÈMES',
    description:
      'Conception de topologies réseau locales (adressage IP, VLAN, routage statique/dynamique, DHCP/DNS), administration de postes Windows et Linux, et modélisation de bases de données de gestion (Merise, SQL).',
  },
  {
    period: '2024 – PRÉSENT',
    role: 'Développeur Web & Outils de Gestion',
    org: 'Projets Pratiques & Solutions Numériques — Mopti / Sévaré',
    tag: 'DÉVELOPPEMENT & GESTION',
    description:
      'Développement de sites et d’applications web responsives (HTML5, CSS3, JavaScript, PHP/MySQL) et création de tableaux de bord automatisés sous Excel pour le suivi d’activités et l’aide à la décision.',
  },
  {
    period: '2023 – PRÉSENT',
    role: 'Créateur de Contenu Digital & Vulgarisateur Tech',
    org: 'Indépendant — Plateformes Sociales & Communauté Locale',
    tag: 'CRÉATION & COMMUNICATION',
    description:
      'Production de contenus vidéo et graphiques autour du numérique, de la bureautique et de l’informatique pratique. Capacité à transformer des concepts techniques complexes en messages clairs et engageants.',
  },
];

const RADAR_SKILLS = [
  { label: 'Réseaux & TCP/IP', value: 86, detail: 'VLAN, Routage, Cisco Packet Tracer, DHCP/DNS' },
  { label: 'Systèmes Linux/Win', value: 82, detail: 'Administration postes, Windows Server, Ubuntu, VirtualBox' },
  { label: 'Dev Web & SQL', value: 85, detail: 'HTML5, CSS3, JavaScript, PHP, MySQL, Merise' },
  { label: 'Gestion & Bureautique', value: 92, detail: 'Excel avancé, Word, PowerPoint, Base éco TSECO' },
  { label: 'Création Digitale', value: 88, detail: 'Montage vidéo, Design visuel, Communication tech' },
];

const SKILL_PILLARS = [
  {
    icon: Network,
    title: 'Réseaux & Infrastructures',
    items: ['Architecture TCP/IP', 'VLAN & Routage', 'Cisco Packet Tracer', 'Diagnostic réseau'],
  },
  {
    icon: Cpu,
    title: 'Systèmes & Support IT',
    items: ['Windows 10/11 & Server', 'Linux Ubuntu / Debian', 'VirtualBox / VMware', 'Maintenance matérielle'],
  },
  {
    icon: Code2,
    title: 'Développement & Données',
    items: ['HTML5 / CSS3 / JS', 'PHP & MySQL', 'Modélisation Merise', 'Algorithmique & SQL'],
  },
  {
    icon: Database,
    title: 'Informatique de Gestion',
    items: ['Excel avancé (TCD, formules)', 'Suite Microsoft Office', 'Comptabilité & Gestion (TSECO)', 'Reporting opérationnel'],
  },
  {
    icon: Video,
    title: 'Création de Contenu',
    items: ['Montage vidéo & Storytelling', 'Design social media', 'Vulgarisation IT', 'Gestion de communauté'],
  },
];

const FORMATIONS = [
  {
    year: '2025 – 2027 (En cours · Licence 3)',
    degree: 'Licence en Réseaux et Systèmes Informatiques de Gestion (RSI)',
    school: 'Institut Technolab-ISTA — Antenne de Mopti',
    details:
      'Formation pluridisciplinaire alliant administration des réseaux, gestion des systèmes informatiques, développement applicatif, bases de données et management des systèmes d’information.',
  },
  {
    year: '2024',
    degree: 'Baccalauréat — Série Terminale Sciences Économiques (TSECO)',
    school: 'Lycée Hamadoun Dicko de Sévaré',
    details:
      'Acquisition de solides bases en économie, gestion d’entreprise, comptabilité et analyse quantitative — un atout majeur pour l’informatique de gestion.',
  },
  {
    year: '2020',
    degree: 'Diplôme d’Études Fondamentales (DEF)',
    school: 'Enseignement Fondamental — Sévaré / Mopti, Mali',
    details:
      'Parcours scolaire général validé avec rigueur et orientation vers les filières économiques et numériques.',
  },
];

// Calcul géométrique des sommets du radar SVG (centre 160,160, rayon max 108)
function getRadarPoint(index, total, ratio, center = 160, maxRadius = 108) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  const r = maxRadius * ratio;
  return {
    x: center + r * Math.cos(angle),
    y: center + r * Math.sin(angle),
  };
}

export default function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  // État du formulaire de contact interactif
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Proposition de Stage — Licence 3 RSI',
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
    const ctx = gsap.context(() => {
      // B. Hero — Stagger fade-up à l'entrée
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // C. À propos — Fade-up au scroll
      gsap.from('.about-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#apropos',
          start: 'top 80%',
          once: true,
        },
      });

      // D. Expérience — Cartes alternées + pulse sur les points de timeline
      const expCards = gsap.utils.toArray('.exp-card');
      expCards.forEach((card, index) => {
        const fromX = index % 2 === 0 ? -48 : 48;
        gsap.from(card, {
          x: fromX,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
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
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // E. Compétences — Radar SVG animé (axes puis polygone stroke-dashoffset)
      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 78%',
          once: true,
        },
      });

      radarTl
        .from('.radar-axis', {
          scale: 0,
          transformOrigin: '160px 160px',
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
        })
        .fromTo(
          '.radar-polygon',
          { strokeDasharray: 1000, strokeDashoffset: 1000, fillOpacity: 0 },
          {
            strokeDashoffset: 0,
            fillOpacity: 0.22,
            duration: 1.2,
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
          },
          '-=0.4'
        );

      gsap.from('.skill-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skill-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // F. Formation — Stagger vertical
      gsap.from('.formation-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 80%',
          once: true,
        },
      });

      // G. Contact — Stagger icônes & liens
      gsap.from('.contact-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 80%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const radarPolygonPoints = RADAR_SKILLS.map((skill, idx) => {
    const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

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

  return (
    <div ref={rootRef} className="relative min-h-screen bg-offwhite text-ink overflow-x-hidden">
      {/* Overlay de bruit CSS global via filtre SVG inline feTurbulence à 0.05 d'opacité */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — "La Signature Flottante" */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 flex justify-center pointer-events-none">
        <nav
          aria-label="Navigation principale"
          className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-7 px-4 md:px-6 py-2.5 rounded-full border transition-all duration-500 max-w-4xl w-full md:w-auto ${navScrolled
            ? 'bg-offwhite/80 backdrop-blur-xl text-ink border-ink/15 shadow-lg shadow-ink/5'
            : 'bg-ink/40 backdrop-blur-md text-offwhite border-offwhite/15'
            }`}
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-sans font-bold tracking-tight text-sm md:text-base link-lift"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-signal text-offwhite font-mono text-xs font-bold">
              MK
            </span>
            <span className="hidden sm:inline">Mohamed Kanakomo</span>
            <span className="hidden sm:inline">Informaticiens</span>
          </a>

          {/* Liens Desktop */}
          <ul className="hidden md:flex items-center gap-5 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-lift link-underline py-1">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT_CONFIG.cvFile}
              download={CONTACT_CONFIG.cvDownloadName}
              className="btn-magnetic inline-flex items-center gap-2 px-4 py-2 rounded-full bg-signal text-offwhite text-xs md:text-sm font-medium shadow-md shadow-signal/25"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-current/20"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Menu Mobile Déroulant */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden absolute top-16 left-4 right-4 bg-offwhite/95 backdrop-blur-xl text-ink border border-ink/10 rounded-[2rem] p-5 shadow-2xl">
            <ul className="flex flex-col gap-3 font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-full hover:bg-paper transition-colors"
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
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink border border-signal/60 font-mono text-[11px] text-offwhite whitespace-nowrap shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot-active" />
              DISPONIBLE STAGE / EMPLOI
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
          <p className="hero-stagger mt-5 font-mono text-xs sm:text-sm md:text-base tracking-wider uppercase text-paper/85 max-w-3xl">
            Étudiant en Licence 3 RSI (Informatique de Gestion) · Développeur &amp; Créateur de Contenu
          </p>

          {/* 3 Indicateurs en monospace */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 py-3 rounded-full bg-offwhite/5 border border-offwhite/10 font-mono text-xs sm:text-sm text-paper/90">
            <span className="inline-flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-signal" />
              L3 Technolab-ISTA Mopti
            </span>
            <span className="text-signal" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-signal" />
              3+ Pôles d&apos;Expertise
            </span>
            <span className="text-signal" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-signal" />
              Mopti / Sévaré, Mali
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
              <span>Télécharger CV</span>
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

      {/* C. À PROPOS — "Le Manifeste Personnel" + Explication RSI */}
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
              <p className="mt-5 font-mono text-xs text-ink/60 leading-relaxed">
                POLYVALENCE TECHNIQUE · VISION GESTION · COMMUNICATION DIGITALE
              </p>
            </div>

            {/* Ligne verticale accent fine (2px) sur desktop */}
            <div className="hidden lg:flex lg:col-span-1 justify-center self-stretch">
              <div className="w-[2px] bg-signal rounded-full opacity-80" />
            </div>

            {/* Colonne droite : Parcours + Explication RSI détaillée */}
            <div className="lg:col-span-7 space-y-8">
              <div className="about-reveal space-y-5 text-lg md:text-xl leading-relaxed text-ink/90">
                <p>
                  Je suis <strong className="font-semibold text-ink">Mohamed Kanakomo</strong>, étudiant en troisième
                  année de <strong className="font-semibold text-ink">Licence en Informatique de Gestion (RSI)</strong>{' '}
                  à l&apos;Institut <strong className="font-semibold text-ink">Technolab-ISTA, antenne de Mopti</strong>
                  , basé entre Mopti et Sévaré.
                </p>
                <p>
                  Titulaire d&apos;un Baccalauréat en <strong className="font-semibold text-ink">Sciences Économiques (TSECO)</strong>{' '}
                  au Lycée Hamadoun Dicko de Sévaré, je combine rigueur de gestion, compétences en développement et
                  créativité de <strong className="font-semibold text-ink">créateur de contenu</strong>. Motivé et
                  désireux d&apos;apprendre sur le terrain, je recherche un{' '}
                  <span className="underline decoration-signal decoration-2 underline-offset-4 font-medium">
                    stage ou premier emploi
                  </span>{' '}
                  pour apporter des solutions fiables et modernes à votre entreprise.
                </p>
              </div>

              {/* Explication claire de la filière RSI appliquée au profil */}
              <div className="about-reveal bg-paper rounded-[2rem] p-6 md:p-8 border border-ink/10">
                <div className="flex items-center gap-2.5 mb-4">
                  <Sparkles className="w-5 h-5 text-signal" />
                  <h3 className="font-sans font-bold text-lg md:text-xl text-ink">
                    Ce que ma Licence RSI m&apos;apporte concrètement en entreprise
                  </h3>
                </div>
                <p className="text-sm md:text-base text-ink/75 mb-5 leading-relaxed">
                  La spécialité <strong>RSI (Réseaux, Systèmes &amp; Informatique de Gestion)</strong> me forme à être le
                  trait d&apos;union entre l&apos;infrastructure technique et les besoins métiers d&apos;une organisation :
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/5">
                    <span className="font-mono text-xs font-bold text-signal">R · RÉSEAUX</span>
                    <p className="mt-1.5 text-sm text-ink/80 leading-snug">
                      Connecter, configurer et sécuriser les postes, routeurs et échanges de données internes.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/5">
                    <span className="font-mono text-xs font-bold text-signal">S · SYSTÈMES</span>
                    <p className="mt-1.5 text-sm text-ink/80 leading-snug">
                      Installer, administrer et maintenir les environnements Windows, Linux et logiciels métiers.
                    </p>
                  </div>
                  <div className="bg-offwhite rounded-[1.5rem] p-4 border border-ink/5">
                    <span className="font-mono text-xs font-bold text-signal">I · INFORMATIQUE GESTION</span>
                    <p className="mt-1.5 text-sm text-ink/80 leading-snug">
                      Développer des outils web/SQL et automatiser les tableaux de suivi pour optimiser la gestion.
                    </p>
                  </div>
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
                    <li className="flex justify-between">
                      <span className="font-medium">Français</span>
                      <span className="font-mono text-xs text-ink/60">Courant / Académique</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="font-medium">Bambara &amp; Langues locales</span>
                      <span className="font-mono text-xs text-ink/60">Natif</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="font-medium">Anglais technique</span>
                      <span className="font-mono text-xs text-ink/60">Intermédiaire (IT)</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-paper/70 rounded-[2rem] p-5 border border-ink/10">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal mb-3">
                    <Globe className="w-4 h-4" />
                    <span>Centres d&apos;intérêt</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Veille Cybersécurité & Réseaux',
                      'Développement Web',
                      'Création Vidéo & Tech',
                      'Innovation Digitale au Mali',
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
              02 // EXPÉRIENCES &amp; PROJETS CLÉS
            </span>
            <h2 className="mt-3 font-sans font-bold text-3xl md:text-5xl text-ink">
              Parcours pratique &amp; réalisations
            </h2>
            <p className="mt-3 text-ink/70 max-w-2xl md:mx-auto">
              Une combinaison opérationnelle d&apos;ateliers RSI, de développement applicatif et de création de contenu numérique.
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
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                  >
                    {/* Point accent sur la timeline */}
                    <div
                      aria-hidden="true"
                      className="timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-signal border-4 border-paper z-10"
                    />

                    {/* Carte d'expérience */}
                    <div
                      className={`w-full md:w-[46%] pl-12 md:pl-0 ${isLeft ? 'md:pr-10' : 'md:pl-10'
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
              Visualisation des 5 domaines clés acquis en Licence RSI, développement web et production digitale.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Pattern 1 : Graphique Radar SVG Animé */}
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
                  viewBox="0 0 320 320"
                  className="w-full max-w-[330px] overflow-visible"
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
                        x1="160"
                        y1="160"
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
                    fillOpacity="0.22"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Sommets & pourcentages */}
                  {RADAR_SKILLS.map((skill, idx) => {
                    const pt = getRadarPoint(idx, RADAR_SKILLS.length, skill.value / 100);
                    const labelPt = getRadarPoint(idx, RADAR_SKILLS.length, 1.24);
                    const anchor =
                      labelPt.x < 140 ? 'end' : labelPt.x > 180 ? 'start' : 'middle';

                    return (
                      <g key={skill.label}>
                        <circle
                          className="radar-vertex"
                          cx={pt.x}
                          cy={pt.y}
                          r="4.5"
                          fill="#F5F3EE"
                          stroke="#2563EB"
                          strokeWidth="2.5"
                        />
                        <text
                          x={labelPt.x}
                          y={labelPt.y}
                          textAnchor={anchor}
                          dominantBaseline="middle"
                          className="fill-offwhite font-mono text-[9.5px] uppercase tracking-tight"
                        >
                          {skill.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 pt-4 border-t border-offwhite/10 space-y-2">
                {RADAR_SKILLS.map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-xs font-mono">
                    <span className="text-paper/85">{s.label}</span>
                    <span className="text-signal font-bold">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Détails concrets des 5 compétences */}
            <div className="lg:col-span-7 skill-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`skill-card card-interactive bg-paper rounded-[2rem] p-6 border border-ink/10 ${index === 4 ? 'sm:col-span-2' : ''
                      }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-signal text-offwhite">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="font-sans font-bold text-lg text-ink">
                        {pillar.title}
                      </h3>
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
          </div>

          <div className="space-y-6">
            {FORMATIONS.map((item) => (
              <div
                key={item.degree}
                className="formation-card card-interactive bg-offwhite/5 border border-offwhite/10 rounded-[2rem] p-7 md:p-9"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs md:text-sm font-bold text-signal">
                    <GraduationCap className="w-4 h-4" />
                    {item.year}
                  </span>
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
                  05 // RECRUTEMENT &amp; COLLABORATIONS
                </span>
                <h2 className="mt-3 font-serif italic text-5xl md:text-6xl text-offwhite leading-none">
                  Travaillons ensemble
                </h2>
                <p className="mt-5 text-base md:text-lg text-offwhite/90 leading-relaxed">
                  Vous recherchez un stagiaire ou un collaborateur motivé en{' '}
                  <strong>Réseaux, Systèmes, Informatique de Gestion</strong> ou{' '}
                  <strong>Développement &amp; Création Digitale</strong> à Mopti, Sévaré, Bamako ou à distance ?
                  Échangeons directement.
                </p>
              </div>

              {/* Liens interactifs avec lift + underline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="contact-stagger link-lift bg-ink/20 hover:bg-ink/35 border border-offwhite/20 rounded-[2rem] p-5 flex items-center gap-3.5 transition-colors"
                >
                  <Mail className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-offwhite/70 uppercase">E-mail</div>
                    <div className="link-underline font-medium text-sm truncate">
                      {CONTACT_CONFIG.email}
                    </div>
                  </div>
                </a>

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
                    <div className="link-underline font-medium text-sm">Projets &amp; Dépôts</div>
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
                            subject: 'Proposition de Stage — Licence 3 RSI',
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
                          placeholder="Ex : Direction IT / Entreprise"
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
                        <option>Proposition de Stage — Licence 3 RSI</option>
                        <option>Opportunité Emploi Junior — IT / Gestion</option>
                        <option>Projet Développement Web / Création de Contenu</option>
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
              Mohamed Kanakomo
            </p>
            <p className="font-mono text-xs text-paper/65 mt-1">
              Fait avec le vibe coding · {new Date().getFullYear()} · Mopti / Sévaré, Mali
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-offwhite/5 border border-offwhite/10 font-mono text-xs text-paper/90">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-dot-active" />
            <span>En ligne — Disponible Stage &amp; Emploi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
