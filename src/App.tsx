import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X, Code2, Layers3, Smartphone, Wrench, Mail, Clock3, Check } from 'lucide-react';
import { Link, Route, Switch } from 'wouter';

type Project = {
  title: string;
  type: string;
  image: string;
  url: string;
  description: string;
};

function getAllProjects(): Project[] {
  return [
  {
    title: 'Chateau Belle Vue',
    type: 'Web development',
    image: '/images/project-chateau.webp',
    url: 'https://chateau-belle-vue.netlify.app/',
    description: 'Luxury hotel and resort website designed to deliver an elegant booking experience through modern layouts and immersive visuals.',
  },
  {
    title: 'Aura',
    type: 'Shopify e-commerce',
    image: '/images/project-aura.webp',
    url: 'https://aura35.netlify.app/',
    description: 'A premium Shopify e-commerce storefront designed to showcase products through elegant layouts, seamless shopping experiences, and fully responsive design.',
  },
  {
    title: 'Auri Grand Hotel',
    type: 'Web development',
    image: '/images/project-auri-grand.jpg',
    url: 'https://auri-grand-hotel.netlify.app/',
    description: 'A premium hotel website designed to showcase rooms, amenities, and experiences while creating a polished digital presence that encourages visitors to explore and book.',
  },
  {
    title: "Shibumi",
    type: 'Web development',
    description: 'A modern ceramics e-commerce website featuring product showcases, smooth interactions, and responsive layouts.',
    image: '/images/project-shibumi.jpg',
    url: 'https://1daniel5.github.io/Shibumi/',
  },
  {
    title: "Aperture",
    type: 'Web development',
    description: 'Creative photography website focused on stunning imagery, storytelling, and responsive user experiences.',
    image: '/images/project-aperture.jpg',
    url: 'https://1daniel5.github.io/aperture/',
  },
  {
    title: "Airlens",
    type: 'Web development',
    description: 'Photography portfolio showcasing visual storytelling through immersive galleries and modern design.',
    image: '/images/project-airlens.jpg',
    url: 'https://airlens-studio.netlify.app/',
  },
  {
    title: "Kaleo Living",
    type: 'Web development',
    description: 'A clean lifestyle and interior design website built with elegant layouts and engaging visual presentation.',
    image: '/images/project-kaleo.jpg',
    url: 'https://1daniel5.github.io/Kaleo-Living/',
  },
  {
    title: "Burger Thick",
    type: 'Web development',
    description: 'A vibrant restaurant website designed to showcase menu offerings and create an engaging customer experience.',
    image: '/images/project-burger-thick.jpg',
    url: 'https://burger-thick.netlify.app/',
  },
  {
    title: "Modo",
    type: 'Web development',
    description: 'A modern business website featuring professional branding, clean design, and responsive user interfaces.',
    image: '/images/project-modo.jpg',
    url: 'https://modo-gallery.netlify.app/',
  },
  {
    title: "Exvia",
    type: 'Web development',
    description: 'A technology-focused website highlighting innovation through modern UI design and seamless user interaction.',
    image: '/images/project-exvia.jpg',
    url: 'https://1daniel5.github.io/exvia/',
  },
  ];
}

function getFeaturedProjects(): Project[] {
  return getAllProjects().slice(0, 3);
}

const allProjects = getAllProjects();
const featuredProjects = getFeaturedProjects();

// These lists are rendered into the skills and services sections on the homepage.
const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git', 'Responsive Design'];
const services = [
  { icon: Code2, title: 'Custom Website Development', detail: '(React/JS)' },
  { icon: Layers3, title: 'Single Page Applications', detail: '(SPA)' },
  { icon: Smartphone, title: 'Responsive & Mobile-First Design', detail: '' },
  { icon: Code2, title: 'Tailwind CSS Styling', detail: '' },
  { icon: Wrench, title: 'Website Maintenance & Support', detail: '' },
];

// Reusable crowned D mark used beside the portfolio name in both page footers.
function CrownedDLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 46" className="h-9 w-8 shrink-0 text-[#c6ad85] transition-transform duration-300 group-hover:-translate-y-0.5">
      <path d="m6 6 7 4 7-8 7 8 7-4-3.5 12h-21L6 6Z" fill="currentColor" />
      <path d="M10 20h20" stroke="#1a1a1a" strokeOpacity=".7" strokeWidth="1.2" />
      <text x="20" y="44" fill="currentColor" fontFamily="Georgia, serif" fontSize="31" fontWeight="700" textAnchor="middle">D</text>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.582 2 12.224c0 4.518 2.865 8.348 6.839 9.703.5.094.682-.222.682-.493 0-.244-.009-.89-.014-1.747-2.782.616-3.369-1.37-3.369-1.37-.455-1.18-1.11-1.494-1.11-1.494-.908-.634.069-.621.069-.621 1.004.072 1.532 1.051 1.532 1.051.892 1.56 2.341 1.109 2.91.848.091-.66.349-1.109.635-1.364-2.221-.257-4.556-1.135-4.556-5.05 0-1.115.389-2.027 1.029-2.742-.103-.257-.446-1.3.098-2.709 0 0 .84-.276 2.75 1.047A9.38 9.38 0 0 1 12 6.725c.85.004 1.705.117 2.504.343 1.909-1.323 2.748-1.047 2.748-1.047.545 1.409.202 2.452.099 2.709.64.715 1.028 1.627 1.028 2.742 0 3.924-2.338 4.79-4.566 5.043.359.316.678.94.678 1.895 0 1.368-.013 2.472-.013 2.808 0 .273.18.592.688.492A10.206 10.206 0 0 0 22 12.224C22 6.582 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
      <path d="M5.337 3.691A2.338 2.338 0 1 1 .66 3.691a2.338 2.338 0 0 1 4.677 0ZM.98 7.827h4.036V23H.98V7.827Zm6.457 0h3.868v2.075h.054c.539-1.02 1.855-2.096 3.817-2.096 4.084 0 4.838 2.687 4.838 6.18V23h-4.03v-8.056c0-1.921-.035-4.391-2.675-4.391-2.678 0-3.087 2.093-3.087 4.252V23H7.437V7.827Z" />
    </svg>
  );
}

function UpworkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 7.25h3.25v6.5c0 2 1.05 3.25 2.75 3.25 1.85 0 3-1.45 3-3.75V7.25H16v5.1c.7-2.15 2.1-3.35 4.5-3.35" />
      <circle cx="20.5" cy="9" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/1Daniel5', Icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-agono-05851a439', Icon: LinkedInIcon },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~0120b22cb036cd839c?mp_source=share', Icon: UpworkIcon },
];

// Homepage state and behavior: mobile navigation, scroll reveals, and contact email draft.
function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false); // menuOpen controls whether your mobile menu drawer is open or closed (starts closed/false)
  const [sent, setSent] = useState(false); // sent keeps track of whether a client successfully sent you a message through your contact form (starts un-set/false)

  useEffect(() => {
    // Keep the browser tab title and search description matched to the active page.
    document.title = 'Daniel Dev — React Developer Portfolio';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = 'Daniel is a React web developer building custom, responsive websites and web applications for businesses. Explore his work, services, and get in touch.';

    // Fade in marked elements as they enter view; show them immediately in older browsers.
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    items.forEach((item) => observer.observe(item));

    // If the URL includes a section hash (for example, /#contact), scroll there after render.
    if (window.location.hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' });
      });
    }
    return () => observer.disconnect();
  }, []);

  // Build a pre-filled email; the visitor's email app sends it, not this website.
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const type = String(form.get('project') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Project enquiry${type ? ` — ${type}` : ''}`);
    const body = encodeURIComponent(`Hi Daniel,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nProject type: ${type}`);
    window.location.href = `mailto:agonod20@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  // One list supplies both the wide-screen navigation and the mobile menu.
  const navLinks = [['About', '#about'], ['Services', '#services'], ['Work', '#work'], ['Contact', '#contact']];
  return (
    <main className="grain min-h-[100dvh] overflow-hidden bg-[#1a1a1a] text-[#f2f0eb]">
      {/* Fixed site navigation; small screens use the expandable menu below. */}
      <header className="fixed top-0 z-20 w-full border-b border-white/[0.07] bg-[#1a1a1a]/90 backdrop-blur-xl">
        <div className="section-shell flex h-[76px] items-center justify-between">
          <Link href="/" data-testid="link-brand" className="group flex items-center gap-3 text-[#f2f0eb] no-underline">
            <span className="grid h-9 w-9 place-items-center border border-[#c6ad85]/60 text-[13px] font-semibold tracking-[-.08em] text-[#c6ad85] transition group-hover:bg-[#c6ad85] group-hover:text-[#1a1a1a]">DD</span>
            <span className="text-[14px] font-semibold tracking-[.04em]">DANIEL DEV<span className="text-[#c6ad85]">.</span></span>
          </Link>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a key={label} href={href} data-testid={`nav-${label.toLowerCase()}`} className="line-link pb-1 text-[12px] tracking-[.08em] text-[#aaa8a3] transition hover:text-[#f2f0eb]">{label}</a>)}
            <Link href="/projects" data-testid="nav-projects" className="line-link pb-1 text-[12px] tracking-[.08em] text-[#aaa8a3] transition hover:text-[#f2f0eb]">All projects</Link>
            <a href="#contact" className="ml-2 border border-[#c6ad85]/60 px-5 py-2.5 text-[11px] uppercase tracking-[.16em] text-[#c6ad85] transition hover:bg-[#c6ad85] hover:text-[#1a1a1a]">Let’s talk <ArrowUpRight className="ml-2 inline h-3.5 w-3.5" /></a>
          </nav>
          <button className="grid h-10 w-10 place-items-center text-[#e9e6df] md:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-[#1a1a1a] px-5 py-4 md:hidden">{navLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-white/[.07] py-3 text-sm text-[#d4d0c7]">{label}</a>)}<Link href="/projects" onClick={() => setMenuOpen(false)} className="block border-b border-white/[.07] py-3 text-sm text-[#d4d0c7]">All projects</Link></nav>}
      </header>

      {/* Hero: introduce Daniel and link visitors to work or contact. */}
      <section id="home" className="relative flex min-h-[760px] items-center pt-[76px] md:min-h-[850px]">
        <div className="pointer-events-none absolute right-[-10%] top-[14%] h-[680px] w-[680px] rounded-full border border-[#c6ad85]/[.09] md:right-[2%]">
          <div className="absolute inset-[9%] rounded-full border border-[#c6ad85]/[.07]" />
          <div className="absolute inset-[19%] rounded-full border border-[#c6ad85]/[.06]" />
          <div className="float absolute left-[13%] top-[22%] h-2 w-2 rounded-full bg-[#c6ad85]/60" />
          <span className="absolute bottom-[18%] right-[12%] hidden font-mono text-[10px] tracking-[.24em] text-[#77736d] [writing-mode:vertical-rl] md:block">DESIGN / DEVELOP / DELIVER</span>
        </div>
        <div className="section-shell relative z-[1] grid items-center gap-10 lg:grid-cols-[1fr_330px]">
          <div className="max-w-[740px]">
            <div className="reveal eyebrow mb-8 flex items-center gap-3"><span className="h-px w-10 bg-[#c6ad85]" />Independent React developer</div>
            <h1 className="reveal delay-1 serif text-[clamp(3.6rem,9vw,8.2rem)] leading-[.98] tracking-[-.055em] text-[#f4f1eb]">Hi, I’m<br /><span className="italic text-[#c6ad85]">Daniel.</span></h1>
            <p className="reveal delay-2 mt-9 max-w-[550px] text-[16px] leading-[1.85] text-[#aaa8a3] md:text-[18px]">A React web developer building custom websites and web applications that help businesses grow. I specialize in creating modern, responsive experiences with React, JavaScript, and Tailwind CSS.</p>
            <div className="reveal delay-3 mt-10 flex flex-wrap items-center gap-7">
              <a href="#contact" className="group inline-flex items-center gap-3 bg-[#c6ad85] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#1a1a1a] transition hover:bg-[#d4c09e]">Get in touch <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
              <a href="#work" className="line-link pb-1 text-[12px] uppercase tracking-[.13em] text-[#d6d2cb]">Explore my work</a>
            </div>
          </div>
          <div className="reveal delay-3 hidden self-end pb-5 lg:block">
            <div className="border-l border-[#c6ad85]/50 pl-6">
              <p className="eyebrow mb-3">A good website</p>
              <p className="serif text-[23px] italic leading-snug text-[#d2cec6]">should feel as considered as the business behind it.</p>
              <p className="mt-5 text-[11px] tracking-[.14em] text-[#7f7b74]">BUILT WITH PURPOSE, IN EVERY PIXEL.</p>
            </div>
          </div>
        </div>
        <a href="#about" className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[.2em] text-[#77736d] md:flex">Scroll to explore <ArrowDown className="h-3.5 w-3.5 text-[#c6ad85]" /></a>
      </section>

      {/* About text and skills, with each skill rendered from the list above. */}
      <section id="about" className="border-y border-white/[.07] bg-[#202020] py-24 md:py-32">
        <div className="section-shell grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-24">
          <div className="reveal">
            <p className="eyebrow mb-5">01 — About</p>
            <h2 className="serif max-w-[420px] text-4xl leading-[1.13] tracking-[-.03em] md:text-[54px]">I help businesses <span className="italic text-[#c6ad85]">succeed online.</span></h2>
            <div className="mt-10 flex items-center gap-3 text-[12px] text-[#aaa8a3]"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c6ad85] opacity-30" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c6ad85]" /></span>Available for new projects</div>
          </div>
          <div className="reveal delay-1 flex flex-col justify-between">
            <p className="max-w-[600px] text-[16px] leading-[1.9] text-[#aaa8a3] md:text-[18px]">With expertise in <span className="text-[#e9e6df]">React, JavaScript, and Tailwind CSS</span>, I deliver modern, responsive web applications tailored to your needs.</p>
            <div className="mt-12 border-t border-white/10 pt-7">
              <div className="mb-5 flex items-center justify-between"><p className="eyebrow">Technical skills</p><span className="font-mono text-[10px] text-[#77736d]">CORE TOOLKIT</span></div>
              <div className="flex flex-wrap gap-2.5">{skills.map((skill, index) => <span key={skill} className={`reveal delay-${index % 4} border border-white/[.12] px-3.5 py-2 text-[11px] tracking-[.04em] text-[#c7c3bb] transition hover:border-[#c6ad85]/70 hover:text-[#c6ad85]`}>{skill}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services list, rendered from the services data at the top of this file. */}
      <section id="services" className="section-shell py-24 md:py-32">
        <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="eyebrow mb-5">02 — What I do</p><h2 className="serif text-4xl tracking-[-.03em] md:text-[54px]">Services I <span className="italic text-[#c6ad85]">offer.</span></h2></div>
          <p className="max-w-[360px] text-[14px] leading-7 text-[#93908a]">From the first idea to ongoing support, I build digital experiences made around your business.</p>
        </div>
        <div className="border-t border-white/[.12]">
          {services.map(({ icon: Icon, title, detail }, index) => <div key={title} className={`reveal delay-${index % 3} group flex items-center gap-5 border-b border-white/[.12] py-6 transition hover:px-3 md:py-7`}>
            <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/[.1] text-[#c6ad85] transition group-hover:border-[#c6ad85]/50"><Icon className="h-[17px] w-[17px]" /></span>
            <h3 className="flex-1 text-[15px] font-medium text-[#e7e4dd] md:text-[18px]">{title} <span className="text-[#817d76]">{detail}</span></h3>
            <span className="font-mono text-[10px] text-[#6e6b65]">0{index + 1}</span>
            <ArrowUpRight className="h-4 w-4 text-[#c6ad85] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
          </div>)}
        </div>
      </section>

      {/* Featured project cards use the same shared data as the /projects page. */}
      <section id="work" className="bg-[#202020] py-24 md:py-32">
        <div className="section-shell">
          <div className="reveal mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="eyebrow mb-5">03 — Selected work</p><h2 className="serif text-4xl tracking-[-.03em] md:text-[54px]">A few things <span className="italic text-[#c6ad85]">I’ve made.</span></h2></div>
            <div className="flex max-w-[340px] flex-col gap-4"><p className="text-[13px] leading-6 text-[#93908a]">A selection of my recent work, designed and developed with care.</p><Link href="/projects" data-testid="link-all-projects" className="group inline-flex w-fit items-center gap-2 border-b border-[#c6ad85]/50 pb-2 text-[11px] uppercase tracking-[.15em] text-[#c6ad85] transition hover:border-[#c6ad85]">Browse all projects <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></Link></div>
          </div>
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
            {featuredProjects.map((project, index) => <article key={project.title} className={`project-card reveal delay-${index % 3} group ${index === 2 ? 'md:col-span-2 md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-9' : ''}`}>
              <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website`} data-testid={`link-project-${index + 1}`} className="relative block overflow-hidden bg-[#292929]">
                <div className={`${index === 2 ? 'aspect-[1.7]' : 'aspect-[1.54]'} overflow-hidden`}><img src={project.image} alt={`${project.title} website project preview`} className="project-image h-full w-full object-cover" loading="lazy" /></div>
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center bg-[#1a1a1a]/80 text-[#c6ad85] opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
              <div className={`${index === 2 ? 'md:py-5' : ''} pt-5`}>
                <div className="mb-3 flex items-center justify-between"><span className="eyebrow !text-[9px]">{project.type}</span><span className="font-mono text-[10px] text-[#6e6b65]">0{index + 1}</span></div>
                <a href={project.url} target="_blank" rel="noreferrer" className="group/title inline-flex items-center gap-2 text-[#eeece6] no-underline"><h3 className="serif text-[26px] tracking-[-.02em] md:text-[31px]">{project.title}</h3><ArrowUpRight className="h-4 w-4 text-[#c6ad85] opacity-0 transition group-hover/title:translate-x-1 group-hover/title:opacity-100" /></a>
                <p className="mt-3 max-w-[510px] text-[13px] leading-[1.8] text-[#96928b]">{project.description}</p>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      {/* A second contact prompt directs visitors to the contact form below. */}
      <section className="section-shell py-20 md:py-24">
        <div className="reveal relative overflow-hidden border border-[#c6ad85]/25 bg-[#242424] px-7 py-12 md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-[#c6ad85]/10" />
          <div className="pointer-events-none absolute -right-2 -top-14 h-52 w-52 rounded-full border border-[#c6ad85]/10" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><p className="eyebrow mb-5">Open for collaboration</p><h2 className="serif max-w-[640px] text-[36px] leading-tight tracking-[-.03em] md:text-[58px]">Have a project in <span className="italic text-[#c6ad85]">mind?</span></h2></div>
            <a href="#contact" className="group inline-flex w-fit shrink-0 items-center gap-4 border-b border-[#c6ad85] pb-3 text-[12px] uppercase tracking-[.14em] text-[#e9e6df]">Start a conversation <ArrowUpRight className="h-4 w-4 text-[#c6ad85] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
          </div>
        </div>
      </section>

      {/* Contact details and form. Submission opens a pre-filled email draft. */}
      <section id="contact" className="border-t border-white/[.07] bg-[#202020] py-24 md:py-32">
        <div className="section-shell grid gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-24">
          <div className="reveal">
            <p className="eyebrow mb-5">04 — Contact</p>
            <h2 className="serif text-4xl leading-[1.12] tracking-[-.03em] md:text-[54px]">Let’s make<br /><span className="italic text-[#c6ad85]">something matter.</span></h2>
            <p className="mt-6 max-w-[370px] text-[14px] leading-7 text-[#93908a]">Tell me a little about what you’re building. I’ll get back to you within 24 hours.</p>
            <div className="mt-10 space-y-6 border-t border-white/10 pt-7">
              <div className="flex items-start gap-4"><Mail className="mt-1 h-4 w-4 text-[#c6ad85]" /><div><p className="eyebrow mb-2 !text-[9px]">Email</p><a className="text-[14px] text-[#dedbd4] hover:text-[#c6ad85]" href="mailto:agonod20@gmail.com">agonod20@gmail.com</a></div></div>
              <div className="flex items-start gap-4"><Clock3 className="mt-1 h-4 w-4 text-[#c6ad85]" /><div><p className="eyebrow mb-2 !text-[9px]">Response time</p><p className="text-[14px] text-[#dedbd4]">Within 24 hours</p></div></div>
            </div>
            <div className="mt-9 border-l border-[#c6ad85]/45 pl-5"><p className="eyebrow mb-3 !text-[9px]">Why hire me?</p><ul className="space-y-2 text-[12px] text-[#a19d96]"><li className="flex gap-2"><Check className="h-3.5 w-3.5 text-[#c6ad85]" />Clean, documented code</li><li className="flex gap-2"><Check className="h-3.5 w-3.5 text-[#c6ad85]" />Fast turnaround times</li><li className="flex gap-2"><Check className="h-3.5 w-3.5 text-[#c6ad85]" />Unlimited revisions</li><li className="flex gap-2"><Check className="h-3.5 w-3.5 text-[#c6ad85]" />Post-project support</li></ul></div>
          </div>
          <form onSubmit={submitContact} className="reveal delay-1 space-y-6" data-testid="form-contact">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block"><span className="mb-2 block text-[11px] tracking-[.08em] text-[#aaa8a3]">Your name</span><input name="name" required placeholder="Name" data-testid="input-name" className="w-full border border-white/[.13] bg-[#1a1a1a] px-4 py-3.5 text-[13px] text-[#f2f0eb] outline-none transition placeholder:text-[#67645f] focus:border-[#c6ad85]/70" /></label>
              <label className="block"><span className="mb-2 block text-[11px] tracking-[.08em] text-[#aaa8a3]">Email address</span><input name="email" type="email" required placeholder="you@example.com" data-testid="input-email" className="w-full border border-white/[.13] bg-[#1a1a1a] px-4 py-3.5 text-[13px] text-[#f2f0eb] outline-none transition placeholder:text-[#67645f] focus:border-[#c6ad85]/70" /></label>
            </div>
            <label className="block"><span className="mb-2 block text-[11px] tracking-[.08em] text-[#aaa8a3]">Project type</span><select name="project" defaultValue="" data-testid="select-project-type" className="w-full appearance-none border border-white/[.13] bg-[#1a1a1a] px-4 py-3.5 text-[13px] text-[#aaa8a3] outline-none transition focus:border-[#c6ad85]/70"><option value="" disabled>Select project type...</option><option>Website Development</option><option>React Application</option><option>Tailwind CSS Styling</option></select></label>
            <label className="block"><span className="mb-2 block text-[11px] tracking-[.08em] text-[#aaa8a3]">A little about the project</span><textarea name="message" required rows={5} placeholder="What are you looking to build?" data-testid="input-message" className="w-full resize-y border border-white/[.13] bg-[#1a1a1a] px-4 py-3.5 text-[13px] leading-6 text-[#f2f0eb] outline-none transition placeholder:text-[#67645f] focus:border-[#c6ad85]/70" /></label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button type="submit" data-testid="button-send-message" className="group inline-flex items-center gap-3 bg-[#c6ad85] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.14em] text-[#1a1a1a] transition hover:bg-[#d4c09e]">Send message <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
              {sent && <p className="text-[12px] text-[#c6ad85]" role="status">Your email draft is ready to send.</p>}
            </div>
            <p className="text-[11px] leading-5 text-[#77736d]">This opens a message in your email app addressed to Daniel. Review it there and press send.</p>
          </form>
        </div>
      </section>

      {/* Footer with a direct email link and a shortcut back to the top. */}
      <footer className="border-t border-white/[.08]">
        <div className="section-shell flex flex-col gap-5 py-7 text-[11px] text-[#77736d] sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="group inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[.08em] text-[#dedbd4]"><CrownedDLogo />DANIEL DEV<span className="-ml-2.5 text-[#c6ad85]">.</span></Link>
          <p>React developer building for businesses.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Daniel on ${label}`} title={label} className="grid h-8 w-8 place-items-center border border-white/10 text-[#aaa8a3] transition hover:border-[#c6ad85]/60 hover:text-[#c6ad85]"><Icon /></a>
            ))}
            <a href="#home" aria-label="Back to top" className="grid h-8 w-8 place-items-center border border-white/10 transition hover:border-[#c6ad85]/60 hover:text-[#c6ad85]"><ArrowDown className="h-3.5 w-3.5 rotate-180" /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Full gallery page. Its metadata and reveal observer are set up when this route mounts.
function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Daniel Dev | Selected Web Work';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = `Explore Daniel Dev’s complete project gallery: ${allProjects.length} responsive web experiences.`;
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="grain min-h-[100dvh] overflow-hidden bg-[#1a1a1a] text-[#f2f0eb]">
      <header className="fixed top-0 z-20 w-full border-b border-white/[0.07] bg-[#1a1a1a]/90 backdrop-blur-xl">
        <div className="section-shell flex h-[76px] items-center justify-between">
          <Link href="/" data-testid="link-brand" className="group flex shrink-0 items-center gap-3 text-[#f2f0eb] no-underline">
            <span className="grid h-9 w-9 place-items-center border border-[#c6ad85]/60 text-[13px] font-semibold tracking-[-.08em] text-[#c6ad85] transition group-hover:bg-[#c6ad85] group-hover:text-[#1a1a1a]">DD</span>
            <span className="whitespace-nowrap text-[14px] font-semibold tracking-[.04em]">DANIEL DEV<span className="text-[#c6ad85]">.</span></span>
          </Link>
          <nav className="flex items-center gap-3 md:gap-7" aria-label="Main navigation">
            <Link href="/" className="line-link whitespace-nowrap pb-1 text-[12px] tracking-[.08em] text-[#aaa8a3] transition hover:text-[#f2f0eb]">Home</Link>
            <span className="whitespace-nowrap pb-1 text-[12px] tracking-[.08em] text-[#c6ad85]" aria-current="page">Projects</span>
            <Link href="/#contact" aria-label="Contact Daniel" className="ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#c6ad85]/60 text-[#c6ad85] transition hover:bg-[#c6ad85] hover:text-[#1a1a1a] md:h-auto md:w-auto md:px-4 md:py-2.5"><span className="hidden md:inline">Let’s talk</span> <ArrowUpRight className="h-3.5 w-3.5 md:ml-1" /></Link>
          </nav>
        </div>
      </header>

      {/* Gallery introduction and project count. */}
      <section className="relative border-b border-white/[.08] bg-[#202020] pb-14 pt-[150px] md:pb-20 md:pt-[190px]">
        <div className="section-shell relative">
          <div className="pointer-events-none absolute -right-24 -top-16 hidden h-[420px] w-[420px] rounded-full border border-[#c6ad85]/[.09] md:block"><div className="absolute inset-[14%] rounded-full border border-[#c6ad85]/[.07]" /><div className="absolute inset-[29%] rounded-full border border-[#c6ad85]/[.06]" /></div>
          <p className="reveal eyebrow mb-7 flex items-center gap-3"><span className="h-px w-10 bg-[#c6ad85]" />Selected work · {allProjects.length} projects</p>
          <div className="relative flex flex-col justify-between gap-9 md:flex-row md:items-end">
            <h1 className="reveal delay-1 serif max-w-[800px] text-[clamp(3.5rem,10vw,8rem)] leading-[.94] tracking-[-.055em]">Work, made<br /><span className="italic text-[#c6ad85]">with purpose.</span></h1>
            <p className="reveal delay-2 max-w-[295px] pb-2 text-[14px] leading-7 text-[#aaa8a3]">A considered collection of live digital experiences, designed and developed by Daniel.</p>
          </div>
          <div className="reveal delay-3 mt-12 flex items-center gap-4 border-t border-white/[.1] pt-5 font-mono text-[10px] tracking-[.14em] text-[#77736d]"><span>PORTFOLIO / 01—{String(allProjects.length).padStart(2, '0')}</span><span className="h-px w-10 bg-[#c6ad85]/50" /><span>WEB · E-COMMERCE</span></div>
        </div>
      </section>

      {/* Every project in the shared list appears here with a preview and live-site link. */}
      <section className="section-shell py-14 md:py-24" aria-label="Project gallery">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {allProjects.map((project, index) => (
            <article key={project.title} data-testid={`project-${index + 1}`} className={`project-card reveal delay-${index % 3} group ${index === 2 ? 'md:col-span-2 md:grid md:grid-cols-[1.35fr_1fr] md:items-center md:gap-12' : ''}`}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} website`} className="relative block overflow-hidden border border-white/[.08] bg-[#292929]">
                <div className={`${index === 2 ? 'aspect-[1.72]' : 'aspect-[1.38]'} overflow-hidden`}><img src={project.image} alt={`${project.title} website preview`} width="1024" height="680" className="project-image h-full w-full object-cover" loading={index === 0 ? 'eager' : 'lazy'} /></div>
                <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-white/15 bg-[#1a1a1a]/85 text-[#c6ad85] opacity-100 transition group-hover:bg-[#c6ad85] group-hover:text-[#1a1a1a]"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
              <div className={`${index === 2 ? 'md:py-6' : ''} pt-5`}>
                <div className="mb-3 flex items-center justify-between"><span className="eyebrow !text-[9px]">{project.type}</span><span className="font-mono text-[10px] text-[#6e6b65]">{String(index + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}</span></div>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="group/title inline-flex items-center gap-2 text-[#eeece6] no-underline"><h2 className="serif text-[30px] tracking-[-.025em] md:text-[36px]">{project.title}</h2><ArrowUpRight className="h-4 w-4 text-[#c6ad85] opacity-0 transition group-hover/title:translate-x-1 group-hover/title:opacity-100" /></a>
                <p className="mt-3 max-w-[510px] text-[13px] leading-[1.9] text-[#96928b]">{project.description}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-white/15 pb-2 text-[10px] uppercase tracking-[.16em] text-[#d5d1c9] transition hover:border-[#c6ad85] hover:text-[#c6ad85]">Visit live website <ArrowUpRight className="h-3.5 w-3.5 text-[#c6ad85]" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The footer provides a clear route back to the main portfolio. */}
      <footer className="border-t border-white/[.08]">
        <div className="section-shell flex flex-col gap-5 py-7 text-[11px] text-[#77736d] sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="group inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[.08em] text-[#dedbd4]"><CrownedDLogo />DANIEL DEV<span className="-ml-2.5 text-[#c6ad85]">.</span></Link>
          <p>React developer building for businesses.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Daniel on ${label}`} title={label} className="grid h-8 w-8 place-items-center border border-white/10 text-[#aaa8a3] transition hover:border-[#c6ad85]/60 hover:text-[#c6ad85]"><Icon /></a>
            ))}
            <Link href="/" aria-label="Back to home" className="grid h-8 w-8 place-items-center border border-white/10 transition hover:border-[#c6ad85]/60 hover:text-[#c6ad85]"><ArrowDown className="h-3.5 w-3.5 rotate-90" /></Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Route table: render the homepage, the project gallery, or a friendly not-found page.
function App() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route>
        <main className="grain min-h-[100dvh] bg-[#1a1a1a] px-6 pt-40 text-center text-[#f2f0eb]"><p className="eyebrow mb-5">404 — Not found</p><h1 className="serif text-5xl">This page isn’t here.</h1><Link href="/" className="mt-8 inline-block border-b border-[#c6ad85] pb-2 text-sm text-[#c6ad85]">Return to home</Link></main>
      </Route>
    </Switch>
  );
}

export default App;
