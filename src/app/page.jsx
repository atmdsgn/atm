"use client";

import { useEffect, useRef, useState } from "react";
import { send } from "@emailjs/browser";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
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

const serviceOptions = ["Product Design / UI/UX", "Website Design", "Frontend Development", "Design + Development", "Other"];

const lensToService = { Both: "Design + Development", Design: "Product Design / UI/UX", Build: "Frontend Development" };

function SectionHeader({ index, label, intro, dark = false }) {
  return (
    <div className={`section-header ${dark ? "section-header--dark" : ""}`}>
      <div className="section-rule reveal-rule" />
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

function MagneticButton({ href, children, className = "" }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.8 });
  const move = (event) => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
  };
  return <motion.a className={`magnetic-button ${className}`} href={href} style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.a>;
}

function TiltGroup({ children, className = "", ...props }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-1, 1], [2.5, -2.5]), { stiffness: 300, damping: 30, mass: 0.8 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-2.5, 2.5]), { stiffness: 300, damping: 30, mass: 0.8 });
  const move = (event) => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width * 2 - 1);
    y.set((event.clientY - rect.top) / rect.height * 2 - 1);
  };
  return <motion.div {...props} className={`tilt-group ${className}`} style={{ rotateX, rotateY }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}

function SpotlightCard({ children, className = "" }) {
  const reduced = useReducedMotion();
  const node = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const frame = useRef(null);
  const move = (event) => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    pointer.current = { x: event.clientX, y: event.clientY };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      if (node.current) {
        const rect = node.current.getBoundingClientRect();
        node.current.style.setProperty("--mx", `${pointer.current.x - rect.left}px`);
        node.current.style.setProperty("--my", `${pointer.current.y - rect.top}px`);
      }
      frame.current = null;
    });
  };
  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current); }, []);
  return <motion.div ref={node} className={`spotlight-card ${className}`} onPointerMove={move}>{children}</motion.div>;
}

function ScrollProgressLine() {
  const line = useRef(null);
  useEffect(() => {
    let frame;
    const update = () => {
      if (line.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        line.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
      frame = null;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return <div className="scroll-progress-line" ref={line} aria-hidden="true" />;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#work");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const sections = ["work", "services", "about", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); }), { rootMargin: "-35% 0px -55%" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const links = navRef.current?.querySelectorAll("a");
    links?.[0]?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <ScrollProgressLine />
      <div className="shell site-header__inner">
        <a className="wordmark" href="#top" aria-label="Adeyemo Taiwo home">adeyemo<span>.tm</span></a>
        <nav ref={navRef} className={`site-nav ${open ? "site-nav--open" : ""}`} id="primary-navigation" aria-label="Primary navigation">
          {navItems.map((item) => <a className={active === item.href ? "is-active" : ""} key={item.href} href={item.href} onClick={() => { setOpen(false); setActive(item.href); }}>{active === item.href ? <motion.span className="nav-active-pill" layoutId="nav-active-pill" aria-hidden="true" /> : null}<span className="nav-label">{item.label}</span></a>)}
        </nav>
        <div className="header-status"><span className="status-dot" aria-hidden="true" /> Available for projects</div>
        <MagneticButton className="header-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></MagneticButton>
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
            <p className="eyebrow hero__eyebrow">Product designer · frontend builder</p>
            <h1><span className="hero-line"><span>I design digital products</span></span><span className="hero-line hero-line--secondary"><span>and bring them <em>to life.</em></span></span></h1>
            <p className="hero__lead">I&apos;m Taiwo, a Product Designer with the ability to turn thoughtful designs into functional, responsive web experiences.<br /><br />I work across product design, UI/UX and AI-assisted frontend development to help startups and businesses build better digital products.</p>
            <div className="hero__actions">
              <MagneticButton className="button button--dark" href="#work">View my work <span aria-hidden="true">↘</span></MagneticButton>
              <MagneticButton className="button button--quiet" href="#contact">Let&apos;s work together <span aria-hidden="true">↗</span></MagneticButton>
            </div>
            <div className="hero__meta"><span className="status-dot" aria-hidden="true" /><span>Available for freelance projects</span><span className="hero__meta-divider" aria-hidden="true" /><span>Nigeria · Working remotely worldwide</span></div>
          </Reveal>
        </div>
        <TiltGroup className="hero-bento" aria-label="Selected project snapshots">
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
        </TiltGroup>
      </div>
      <div className="shell lens-wrap">
        <div className="lens-control" role="group" aria-label="Filter projects by contribution">
          {Object.keys(lensCopy).map((option) => <button key={option} className={lens === option ? "is-selected" : ""} type="button" aria-pressed={lens === option} onClick={() => setLens(option)}>{lens === option ? <motion.span className="lens-active-pill" layoutId="lens-active-pill" aria-hidden="true" /> : null}<span>{option}</span></button>)}
        </div>
        <p key={lens} className="lens-caption"><span>Lens /</span> {lensCopy[lens]}</p>
      </div>
    </section>
  );
}

function FeaturedProject({ project, lens, variant }) {
  const dimmed = lens !== "Both" && project.contribution !== lens;
  return (
    <SpotlightCard className={`reveal project-card project-card--${variant} ${dimmed ? "is-dimmed" : "is-match"}`}>
      <div className="project-card__media"><a href={`/work/${project.slug}`} aria-label={`Read the ${project.name} case study`}><img src={project.image} alt={`${project.name} project screenshot`} loading="lazy" />{variant === "feature" ? <span className="project-card__media-secondary" aria-hidden="true"><img src={project.image} alt="" loading="lazy" /></span> : null}</a><span className="project-card__media-label">{project.projectType}</span></div>
      <ProjectMeta project={project} compact={variant === "campus" || variant === "fleer"} />
    </SpotlightCard>
  );
}

function WorkSection({ lens }) {
  return (
    <section className="section section-gray" id="work"><div className="shell">
      <SectionHeader index="01" label="Selected work" intro="Four projects, different problems, one careful way of working." />
      <div className="section-intro"><h2>Thoughtful design. Functional experiences.</h2><p>A selection of digital products, websites and interfaces I&apos;ve designed and built.</p></div>
      <div className="work-grid"><FeaturedProject project={featuredProjects[0]} lens={lens} variant="feature" /><FeaturedProject project={featuredProjects[1]} lens={lens} variant="campus" /><FeaturedProject project={featuredProjects[2]} lens={lens} variant="fleer" /><FeaturedProject project={featuredProjects[3]} lens={lens} variant="wide" /></div>
    </div></section>
  );
}

function ServicesSection({ service, setService }) {
  const goToContact = (nextService) => { setService(nextService); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); };
  const ways = [
    { value: "Product Design / UI/UX", label: "Design only", copy: "Interface direction, UX, and UI systems." },
    { value: "Frontend Development", label: "Frontend only", copy: "Responsive frontend from a clear brief." },
    { value: "Design + Development", label: "Design + Frontend", copy: "A joined-up product from idea to interface." },
  ];
  return (
    <section className="section section-white" id="services"><div className="shell">
      <SectionHeader index="02" label="What I do" intro="Choose the part of the product that needs momentum, or bring me in across the whole surface." />
      <div className="section-intro"><h2>Design and development, working together.</h2><p>I help turn ideas into clear, intuitive digital experiences — from the first interface concepts to functional web implementations.</p></div>
      <div className="service-panels">
        <article className="service-panel"><p className="eyebrow">01 / Product design</p><h3>Product Design &amp; UI/UX</h3><p>I design intuitive digital products that make complex experiences easier to understand and use.</p><ul><li>SaaS dashboard design</li><li>Web application UI/UX</li><li>User flows and information architecture</li><li>Wireframing, prototyping and design systems</li><li>Responsive interface design and developer handoff</li></ul><p className="service-ideal"><strong>Ideal for:</strong> startup founders, SaaS companies, software agencies and teams building digital products.</p><button className="text-link text-link--button" type="button" onClick={() => goToContact("Product Design / UI/UX")}>Discuss a design project <span className="text-link__arrow" aria-hidden="true">↗</span></button></article>
        <article className="service-panel"><p className="eyebrow">02 / Frontend</p><h3>Frontend Development</h3><p>I turn designs and product ideas into responsive, functional web interfaces using modern frontend technologies and AI-assisted workflows.</p><ul><li>Figma-to-React implementation</li><li>Landing page and responsive website development</li><li>React and Next.js interfaces</li><li>Frontend interactions, testing and refinement</li></ul><p className="service-ideal"><strong>Workflow:</strong> HTML, CSS, JavaScript, TypeScript, React, Next.js and Tailwind CSS.</p><button className="text-link text-link--button" type="button" onClick={() => goToContact("Frontend Development")}>Discuss a development project <span className="text-link__arrow" aria-hidden="true">↗</span></button></article>
      </div>
      <div className="ways-strip"><div className="ways-strip__intro"><p className="eyebrow">Ways to work together</p><h3>Pick the shape that fits.</h3></div><div className="ways-options">{ways.map((option) => <button key={option.value} className={service === option.value ? "is-selected" : ""} type="button" onClick={() => goToContact(option.value)}><span>{option.label}</span><small>{option.copy}</small><b aria-hidden="true">↗</b></button>)}</div></div>
    </div></section>
  );
}

function ProcessSection() {
  const [active, setActive] = useState(0);
  const rail = useRef(null);
  useEffect(() => {
    const update = () => {
      if (!rail.current) return;
      const rect = rail.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.68 - rect.top) / Math.max(rect.height, 1)));
      rail.current.style.setProperty("--process-progress", `${progress * 100}%`);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <section className="section section-gray" id="process"><div className="shell">
      <SectionHeader index="03" label="My process" intro="A clear process helps me make thoughtful decisions, communicate effectively and deliver better digital experiences." />
      <div className="section-intro"><h2>From idea to implementation.</h2></div>
      <div className="process-rail" ref={rail}><span className="process-progress" aria-hidden="true" />{processSteps.map((step, index) => <article key={step.number} className={`process-step ${active === index ? "is-active" : ""}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}><button type="button" aria-expanded={active === index} onClick={() => setActive(index)}><span className="process-step__number">{step.number}</span><span className="process-step__title">{step.title}</span></button><p>{step.description}</p></article>)}</div>
    </div></section>
  );
}

function ToolsSection() {
  return <section className="section section-white" id="tools"><div className="shell"><SectionHeader index="Index" label="Tools" intro="A working set, kept deliberately practical." /><div className="section-intro"><h2>The tools behind the work.</h2></div><div className="tools-index">{tools.map((group) => <div className="tools-column" key={group.title}><h3>{group.title}</h3>{group.items.map((item) => <p key={item}>{item}</p>)}</div>)}</div></div></section>;
}

function FactsSection() {
  return (
    <section className="section section-gray" id="facts"><div className="shell"><SectionHeader index="Ledger" label="Project facts" intro="Thoughtful work, built with intention." /><div className="facts-table" role="table" aria-label="Project facts"><div className="facts-row facts-row--head" role="row"><span>Project</span><span>Type</span><span>Designed</span><span>Built</span><span>Links</span></div>{projectFacts.map((fact) => { const project = featuredProjects.find((item) => item.name === fact.name); const factType = fact.type.toLowerCase().includes("concept") ? "concept" : "live"; return <div className="facts-row" role="row" key={fact.name}><strong>{fact.name}</strong><span className={`fact-type fact-type--${factType}`}>{fact.type}</span><span>{fact.designed}</span><span>{fact.built}</span><span className="facts-links">{fact.links.includes("design") ? <LinkArrow href={project?.designUrl} external subtle>Design</LinkArrow> : null}{fact.links.includes("live") ? <LinkArrow href={project?.liveUrl} external subtle>Live</LinkArrow> : null}{fact.links.includes("github") ? <LinkArrow href={project?.githubUrl} external subtle>GitHub</LinkArrow> : null}</span></div>; })}</div></div></section>
  );
}

function AboutSection() {
  return <section className="section section-white" id="about"><div className="shell"><SectionHeader index="04" label="A little about me" /><div className="section-intro"><h2>Design-minded. Technically curious. Focused on the details.</h2></div><div className="about-grid"><div className="about-copy"><p>I&apos;m Taiwo Adeyemo, a Product Designer with a background in visual design and frontend development.</p><p>My journey started with graphic design, where I developed an appreciation for visual communication, composition and detail.</p><p>Over time, I moved into UI/UX and product design, becoming more interested in how people interact with digital products and how thoughtful design can make those experiences better.</p><p>I also explore frontend development, using modern web technologies and AI-assisted tools to turn designs into working interfaces.</p><p>I enjoy working at the intersection of design and technology — understanding a problem, shaping the experience and helping bring the solution to life.</p></div><div className="identity-list"><div><span>Identity</span><strong>Product Design</strong></div><div><span>Capability</span><strong>UI/UX</strong></div><div><span>Capability</span><strong>Frontend Development</strong></div><div><span>Practice</span><strong>Design Systems</strong></div><div><span>Workflow</span><strong>AI-Assisted Building</strong></div><div><span>Location</span><strong>Nigeria · Available remotely</strong></div></div></div></div></section>;
}

function AdditionalWork() {
  return <section className="section section-gray additional-section" id="additional-work"><div className="shell"><SectionHeader index="Archive" label="Additional work" intro="A few more things I’ve designed, built, or helped bring to the browser." /><div className="additional-list">{additionalWork.map((project, index) => <div className="additional-row" key={project.name}><span className="additional-row__number">0{index + 1}</span><strong>{project.name}</strong><span>{project.type}</span><span className="additional-row__links"><LinkArrow href={project.designUrl || project.url} external subtle>{project.designUrl ? "View design" : "View live"}</LinkArrow>{project.designUrl && project.url ? <LinkArrow href={project.url} external subtle>View live</LinkArrow> : null}{project.relatedUrl ? <LinkArrow href={project.relatedUrl} external subtle>{project.relatedLabel || "Related page"}</LinkArrow> : null}{project.githubUrl ? <LinkArrow href={project.githubUrl} external subtle>GitHub</LinkArrow> : null}</span></div>)}</div></div></section>;
}

function ContactSectionV2({ service, setService }) {
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText("adeyemotaiwo.m@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.website.value) return;
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });
    const data = Object.fromEntries(new FormData(form).entries());
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setIsSubmitting(false);
      setStatus({ type: "error", message: "The form is not connected yet. Please email me directly at adeyemotaiwo.m@gmail.com." });
      return;
    }
    try {
      await send(serviceId, templateId, { ...data, submittedAt: new Date().toISOString() }, publicKey);
      form.reset();
      setService("Design + Development");
      setStatus({ type: "success", message: "Thanks — your inquiry has been sent. I’ll get back to you soon." });
    } catch (error) {
      console.error("Failed to send project inquiry:", error);
      setStatus({ type: "error", message: "Something went wrong while sending. Please email me directly and I’ll get back to you." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return <section className="contact-section" id="contact"><div className="shell"><SectionHeader index="05" label="Contact" dark /><div className="section-intro section-intro--dark"><h2>Have a product or website to build?</h2><p>Whether you need thoughtful product design, a polished website or help bringing an interface to life, I&apos;d love to hear what you&apos;re working on.</p></div><div className="contact-grid"><div className="contact-copy"><p className="eyebrow">Available for freelance projects</p><p>Based in Nigeria · Working remotely worldwide.<br />Response within 24 hours.</p><div className="contact-links"><a href="mailto:adeyemotaiwo.m@gmail.com">adeyemotaiwo.m@gmail.com <span>↗</span></a><a href="https://wa.me/2347012425718" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></div></div><form className="contact-form" onSubmit={handleSubmit}><div className="form-field"><label htmlFor="full-name">Full name</label><input id="full-name" name="fullName" type="text" placeholder="Your name" autoComplete="name" required /></div><div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></div><div className="form-field"><label htmlFor="service">What do you need?</label><select id="service" name="service" value={service} onChange={(event) => setService(event.target.value)} required>{serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></div><div className="form-field"><label htmlFor="budget">Budget range <span className="optional">(optional)</span></label><select id="budget" name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under $1,000</option><option>$1,000–$3,000</option><option>$3,000–$7,000</option><option>$7,000+</option><option>Not sure yet</option></select></div><div className="form-field"><label htmlFor="project-details">Project details</label><textarea id="project-details" name="projectDetails" rows="5" placeholder="A sentence or two is enough to start." required /></div><input className="form-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" /><button className="button button--light form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send project inquiry"} <span aria-hidden="true">↗</span></button>{status.message ? <p className={`form-status form-status--${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.message}</p> : null}</form></div></div><Footer /></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="shell site-footer__tagline">Designing thoughtful digital experiences and bringing them to life.</div><div className="shell site-footer__top"><span>© {new Date().getFullYear()} Taiwo Adeyemo. All rights reserved.</span><nav aria-label="Footer navigation">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><div className="site-footer__socials"><a href="https://github.com/adeyemo-taiwo-m" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.behance.net/adeyemotaiwom" target="_blank" rel="noreferrer">Behance</a><a href="https://www.linkedin.com/in/adeyemo-taiwo" target="_blank" rel="noreferrer">LinkedIn</a></div></div><div className="shell footer-wordmark" aria-hidden="true">adeyemo<span>.tm</span></div></footer>;
}

export default function Home() {
  const [lens, setLens] = useState("Both");
  const [service, setService] = useState("Design + Development");

  useEffect(() => {
    document.documentElement.classList.add("js");
    const items = document.querySelectorAll(".reveal, .reveal-rule");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => setService(lensToService[lens]), [lens]);

  return <div className="portfolio-shell"><Header /><main><Hero lens={lens} setLens={setLens} /><WorkSection lens={lens} /><ServicesSection service={service} setService={setService} /><ProcessSection /><ToolsSection /><FactsSection /><AboutSection /><AdditionalWork /><ContactSectionV2 service={service} setService={setService} /></main></div>;
}
