"use client";

import { useEffect, useRef, useState } from "react";
import {
  additionalWork,
  featuredProjects,
  navItems,
  processSteps,
  projectFacts,
  tools,
} from "../data/portfolio";

const lensCopy = {
  Both: "Showing projects where I led the interface design and the frontend build.",
  Design: "Showing projects where I led the interface design.",
  Build: "Showing projects where I led the frontend build.",
};

function SectionHeader({ index, label, intro, dark = false }) {
  return (
    <div className={`section-header ${dark ? "section-header--dark" : ""}`}>
      <div className="section-rule" />
      <div className="section-header__row">
        <p className="eyebrow">{index} / {label}</p>
        {intro ? <p className="section-header__intro">{intro}</p> : null}
      </div>
    </div>
  );
}

function LinkArrow({ href, children, external = false, subtle = false }) {
  if (!href) return null;
  return (
    <a
      className={`text-link ${subtle ? "text-link--subtle" : ""}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span>{children}</span>
      <span className="text-link__arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function ContributionTag({ contribution }) {
  return <span className="contribution-tag">{contribution}</span>;
}

function TechTags({ tech }) {
  return (
    <div className="tech-tags">
      {tech.map((item) => <span key={item}>{item}</span>)}
    </div>
  );
}

function ProjectMeta({ project, compact = false }) {
  return (
    <div className={`project-meta ${compact ? "project-meta--compact" : ""}`}>
      <div className="project-meta__topline">
        <span className="project-number">{project.id}</span>
        <ContributionTag contribution={project.contribution} />
      </div>
      <p className="eyebrow project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-meta__bottom">
        <p className="project-type">{project.projectType}</p>
        <TechTags tech={project.tech} />
        <div className="project-links">
          <LinkArrow href={project.designUrl} external subtle>View design</LinkArrow>
          <LinkArrow href={project.liveUrl} external subtle>View live</LinkArrow>
          <LinkArrow href={project.githubUrl} external subtle>GitHub</LinkArrow>
        </div>
      </div>
    </div>
  );
}

function Reveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <a className="wordmark" href="#top" aria-label="Adeyemo Taiwo home">adeyemo<span>.tm</span></a>
        <nav className={`site-nav ${open ? "site-nav--open" : ""}`} id="primary-navigation" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((current) => !current)}>
          <span className="sr-only">Toggle navigation</span><span /><span />
        </button>
      </div>
    </header>
  );
}

function Hero({ lens, setLens }) {
  return (
    <section className="hero section-white" id="top">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <Reveal>
            <p className="eyebrow hero__eyebrow">Independent product designer / frontend developer</p>
            <h1>Useful products,<br /><em>carefully made.</em></h1>
            <p className="hero__lead">I turn complex ideas into clear digital products — from the first interface decision to the last responsive detail.</p>
            <div className="hero__actions">
              <a className="button button--dark" href="#work">Read the work <span aria-hidden="true">↘</span></a>
              <a className="button button--quiet" href="#contact">Work together <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero__meta"><span className="status-dot" aria-hidden="true" /><span>Available for freelance projects</span><span className="hero__meta-divider" aria-hidden="true" /><span>Lagos, Nigeria / working worldwide</span></div>
          </Reveal>
        </div>
        <div className="hero-bento" aria-label="Selected project snapshots">
          <Reveal className="hero-tile hero-tile--a">
            <a className="hero-tile__media" href="#work"><img src="/buylens-ai.png" alt="BuyLens AI project interface" /></a>
            <div className="hero-tile__caption"><span>01</span><span>BuyLens AI / Product Design + Development</span></div>
          </Reveal>
          <Reveal className="hero-tile hero-tile--b">
            <a className="hero-tile__media" href="#work"><img src="/campus-kobo.png.png" alt="CampusKobo mobile finance app screens" /></a>
            <div className="hero-tile__caption"><span>02</span><span>CampusKobo / Mobile product design</span></div>
          </Reveal>
          <Reveal className="hero-tile-pair">
            <div className="hero-tile hero-tile--c"><span className="status-dot" aria-hidden="true" /><p className="eyebrow">Currently</p><p>Available for freelance projects.</p></div>
            <div className="hero-tile hero-tile--d"><p className="eyebrow">Stack</p><div className="stack-list"><span>Figma</span><span>React</span><span>Next.js</span><span>Tailwind</span></div></div>
          </Reveal>
        </div>
      </div>
      <div className="shell lens-wrap">
        <div className="lens-control" role="group" aria-label="Filter projects by contribution">
          {Object.keys(lensCopy).map((option) => <button key={option} className={lens === option ? "is-selected" : ""} type="button" aria-pressed={lens === option} onClick={() => setLens(option)}>{option}</button>)}
        </div>
        <p className="lens-caption"><span>Lens /</span> {lensCopy[lens]}</p>
      </div>
    </section>
  );
}

function FeaturedProject({ project, lens, variant }) {
  const dimmed = lens !== "Both" && project.contribution !== lens;
  return (
    <Reveal className={`project-card project-card--${variant} ${dimmed ? "is-dimmed" : ""}`}>
      <div className="project-card__media"><a href={`/work/${project.slug}`} aria-label={`Read the ${project.name} case study`}><img src={project.image} alt={`${project.name} project screenshot`} /></a><span className="project-card__media-label">{project.projectType}</span></div>
      <ProjectMeta project={project} compact={variant === "campus" || variant === "fleer"} />
    </Reveal>
  );
}

function WorkSection({ lens }) {
  return (
    <section className="section section-gray" id="work"><div className="shell">
      <SectionHeader index="01" label="Work" intro="Four projects, different problems, one careful way of working." />
      <div className="work-grid"><FeaturedProject project={featuredProjects[0]} lens={lens} variant="feature" /><FeaturedProject project={featuredProjects[1]} lens={lens} variant="campus" /><FeaturedProject project={featuredProjects[2]} lens={lens} variant="fleer" /><FeaturedProject project={featuredProjects[3]} lens={lens} variant="wide" /></div>
    </div></section>
  );
}

function ServicesSection({ service, setService }) {
  const goToContact = (nextService) => { setService(nextService); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <section className="section section-white" id="services"><div className="shell">
      <SectionHeader index="02" label="Services" intro="Choose the part of the product that needs momentum, or bring me in across the whole surface." />
      <div className="service-panels">
        <article className="service-panel"><p className="eyebrow">01 / Product design</p><h3>Product Design &amp; UI/UX</h3><p>Shape a product people can understand: flows, hierarchy, visual systems, and interfaces with a clear reason for being.</p><LinkArrow href="#contact" subtle>Discuss design work</LinkArrow></article>
        <article className="service-panel"><p className="eyebrow">02 / Frontend</p><h3>Frontend Development</h3><p>Turn a considered interface into responsive, accessible frontend that holds up from the first screen to the final breakpoint.</p><LinkArrow href="#contact" subtle>Discuss a build</LinkArrow></article>
      </div>
      <div className="ways-strip"><div className="ways-strip__intro"><p className="eyebrow">Ways to work together</p><h3>Pick the shape that fits.</h3></div><div className="ways-options">{["Design", "Build", "Both"].map((option) => <button key={option} className={service === option ? "is-selected" : ""} type="button" onClick={() => goToContact(option)}><span>{option === "Both" ? "Design + Frontend" : option === "Design" ? "Design only" : "Frontend only"}</span><small>{option === "Design" ? "Interface direction, UX, and UI systems." : option === "Build" ? "Responsive frontend from a clear brief." : "A joined-up product from idea to interface."}</small><b aria-hidden="true">↗</b></button>)}</div></div>
    </div></section>
  );
}

function ProcessSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="section section-gray" id="process"><div className="shell">
      <SectionHeader index="03" label="Process" intro="A compact working rhythm for turning ambiguity into a shipped interface." />
      <div className="process-rail">{processSteps.map((step, index) => <article key={step.number} className={`process-step ${active === index ? "is-active" : ""}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}><button type="button" aria-expanded={active === index} onClick={() => setActive(index)}><span className="process-step__number">{step.number}</span><span className="process-step__title">{step.title}</span></button><p>{step.description}</p></article>)}</div>
    </div></section>
  );
}

function ToolsSection() {
  return <section className="section section-white" id="tools"><div className="shell"><SectionHeader index="Index" label="Tools" intro="A working set, kept deliberately practical." /><div className="tools-index">{tools.map((group) => <div className="tools-column" key={group.title}><h3>{group.title}</h3>{group.items.map((item) => <p key={item}>{item}</p>)}</div>)}</div></div></section>;
}

function FactsSection() {
  return (
    <section className="section section-gray" id="facts"><div className="shell"><SectionHeader index="Ledger" label="Project facts" intro="Thoughtful work, built with intention." /><div className="facts-table" role="table" aria-label="Project facts"><div className="facts-row facts-row--head" role="row"><span>Project</span><span>Type</span><span>Designed</span><span>Built</span><span>Links</span></div>{projectFacts.map((fact) => { const project = featuredProjects.find((item) => item.name === fact.name); return <div className="facts-row" role="row" key={fact.name}><strong>{fact.name}</strong><span>{fact.type}</span><span>{fact.designed}</span><span>{fact.built}</span><span className="facts-links">{fact.links.includes("design") ? <LinkArrow href={project?.designUrl} external subtle>Design</LinkArrow> : null}{fact.links.includes("live") ? <LinkArrow href={project?.liveUrl} external subtle>Live</LinkArrow> : null}{fact.links.includes("github") ? <LinkArrow href={project?.githubUrl} external subtle>GitHub</LinkArrow> : null}</span></div>; })}</div></div></section>
  );
}

function AboutSection() {
  return <section className="section section-white" id="about"><div className="shell"><SectionHeader index="04" label="About" /><div className="about-grid"><div className="about-copy"><p className="eyebrow">The person behind the pixels</p><h2>I like the part where a messy idea becomes obvious.</h2><p>I’m Adeyemo Taiwo M — an independent product designer and frontend developer based in Lagos, Nigeria.</p><p>My work sits between product thinking and implementation. I care about the small decisions that make a screen feel calm, useful, and ready for the real world.</p></div><div className="identity-list"><div><span>Focus</span><strong>Product design / frontend</strong></div><div><span>Working style</span><strong>Independent / collaborative</strong></div><div><span>Availability</span><strong>Freelance projects</strong></div><div><span>Location</span><strong>Lagos, Nigeria / worldwide</strong></div></div></div></div></section>;
}

function AdditionalWork() {
  return <section className="section section-gray additional-section" id="additional-work"><div className="shell"><SectionHeader index="Archive" label="Additional work" intro="A few more things I’ve designed, built, or helped bring to the browser." /><div className="additional-list">{additionalWork.map((project, index) => <div className="additional-row" key={project.name}><span className="additional-row__number">0{index + 1}</span><strong>{project.name}</strong><span>{project.type}</span><span className="additional-row__links"><LinkArrow href={project.designUrl || project.url} external subtle>{project.designUrl ? "View design" : "View live"}</LinkArrow>{project.designUrl && project.url ? <LinkArrow href={project.url} external subtle>View live</LinkArrow> : null}{project.githubUrl ? <LinkArrow href={project.githubUrl} external subtle>GitHub</LinkArrow> : null}</span></div>)}</div></div></section>;
}

function ContactSection({ service, setService }) {
  const contactRef = useRef(null);
  useEffect(() => { const node = contactRef.current; if (!node) return undefined; const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) node.dataset.service = service; }, { threshold: 0.2 }); observer.observe(node); return () => observer.disconnect(); }, [service]);
  return <section className="contact-section" id="contact" ref={contactRef}><div className="shell"><SectionHeader index="05" label="Contact" dark /><div className="contact-grid"><div className="contact-copy"><p className="eyebrow">Have something in mind?</p><h2>Let’s make the next screen make sense.</h2><p>Tell me what you’re working on, where it is in the process, and what would make this project useful to you.</p><div className="contact-links"><a href="mailto:adeyemotaiwo.m@gmail.com">adeyemotaiwo.m@gmail.com <span>↗</span></a><a href="https://wa.me/2347012425718" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a><a href="https://calendly.com" target="_blank" rel="noreferrer" className="contact-link--disabled" aria-disabled="true" onClick={(event) => event.preventDefault()}>Booking link on request</a></div></div><form className="contact-form" action="mailto:adeyemotaiwo.m@gmail.com" method="post" encType="text/plain"><div className="form-field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" placeholder="Your name" required /></div><div className="form-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" placeholder="you@example.com" required /></div><fieldset className="service-choice"><legend>What do you need?</legend><div>{["Design", "Build", "Both"].map((option) => <button key={option} type="button" className={service === option ? "is-selected" : ""} aria-pressed={service === option} onClick={() => setService(option)}>{option === "Both" ? "Design + Frontend" : option === "Design" ? "Design only" : "Frontend only"}</button>)}</div></fieldset><div className="form-field"><label htmlFor="message">Briefly, tell me about it</label><textarea id="message" name="message" rows="5" placeholder="A sentence or two is enough to start." required /></div><button className="button button--light form-submit" type="submit">Send inquiry <span aria-hidden="true">↗</span></button></form></div></div><Footer /></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="shell site-footer__top"><span>© {new Date().getFullYear()} Adeyemo Taiwo M</span><nav aria-label="Footer navigation">{navItems.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><div className="site-footer__socials"><a href="https://github.com/adeyemo-taiwo-m" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.behance.net/adeyemotaiwom" target="_blank" rel="noreferrer">Behance</a><a href="https://www.linkedin.com/in/adeyemo-taiwo" target="_blank" rel="noreferrer">LinkedIn</a></div></div><div className="shell footer-wordmark" aria-hidden="true">adeyemo<span>.tm</span></div></footer>;
}

export default function Home() {
  const [lens, setLens] = useState("Both");
  const [service, setService] = useState("Both");

  useEffect(() => {
    document.documentElement.classList.add("js");
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => setService(lens), [lens]);

  return <div className="portfolio-shell"><Header /><main><Hero lens={lens} setLens={setLens} /><WorkSection lens={lens} /><ServicesSection service={service} setService={setService} /><ProcessSection /><ToolsSection /><FactsSection /><AboutSection /><AdditionalWork /><ContactSection service={service} setService={setService} /></main></div>;
}
