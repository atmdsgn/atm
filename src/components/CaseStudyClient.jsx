"use client";

import { useEffect, useMemo, useState } from "react";
import { featuredProjects } from "../data/portfolio";

const sectionsFor = (project) => [
  { id: "overview", label: "Overview", content: project.description },
  { id: "background", label: "Background", content: project.background },
  { id: "opportunity", label: "Problem / Opportunity", content: project.opportunity },
  { id: "role", label: "My role", content: project.role },
  { id: "goals", label: "Design goals", items: project.goals },
  { id: "flows", label: "Key user flows", items: project.flows },
  { id: "final-interfaces", label: "Final interfaces", media: true },
  ...(project.implementation ? [{ id: "implementation", label: "Implementation notes", content: project.implementation }] : []),
  { id: "lessons", label: "Lessons learned", content: project.lessons },
];

function ExternalLink({ href, children }) {
  if (!href) return null;
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children}<span className="text-link__arrow" aria-hidden="true">↗</span></a>;
}

function Facts({ project, sections, activeSection }) {
  const links = [
    project.designUrl ? <ExternalLink key="design" href={project.designUrl}>View design</ExternalLink> : null,
    project.liveUrl ? <ExternalLink key="live" href={project.liveUrl}>View live</ExternalLink> : null,
    project.githubUrl ? <ExternalLink key="github" href={project.githubUrl}>GitHub</ExternalLink> : null,
  ];
  return (
    <div className="case-facts">
      <div className="case-facts__list">
        <div><span>Project type</span><strong>{project.projectType}</strong></div>
        <div><span>My role</span><strong>{project.role}</strong></div>
        <div><span>Tools</span><strong>{project.tech.join(" / ")}</strong></div>
        <div><span>Scope</span><strong>{project.scope}</strong></div>
        <div><span>Links</span><span className="case-facts__links">{links}</span></div>
      </div>
      <div className="case-index">
        <p className="eyebrow">On this page</p>
        <nav aria-label="Case study sections">
          {sections.map((section) => <a className={activeSection === section.id ? "is-active" : ""} key={section.id} href={`#${section.id}`}>{section.label}</a>)}
        </nav>
      </div>
    </div>
  );
}

function ContentSection({ section, project }) {
  return (
    <section className="case-content__section" id={section.id}>
      <p className="eyebrow">{section.label}</p>
      {section.content ? <p className="case-content__copy">{section.content}</p> : null}
      {section.items ? <ul className="case-list">{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
      {section.media ? <figure className="case-media"><img src={project.image} alt={`${project.name} final interface`} loading="lazy" /><figcaption>{project.caption}</figcaption></figure> : null}
    </section>
  );
}

export default function CaseStudyClient({ project }) {
  const sections = useMemo(() => sectionsFor(project), [project]);
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const nodes = sections.map((section) => document.getElementById(section.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -65%", threshold: [0.1, 0.5, 1] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  const currentIndex = featuredProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = featuredProjects[(currentIndex + 1) % featuredProjects.length];

  return (
    <div className="case-study">
      <header className="case-header">
        <div className="shell case-header__top"><a className="wordmark" href="/">adeyemo<span>.tm</span></a><a className="case-back" href="/">← Back to index</a></div>
        <div className="shell case-header__intro"><p className="eyebrow">{project.id} / {project.category}</p><h1>{project.name}</h1><p>{project.description}</p><div className="case-header__actions"><ExternalLink href={project.designUrl}>View design</ExternalLink><ExternalLink href={project.liveUrl}>View live</ExternalLink><ExternalLink href={project.githubUrl}>GitHub</ExternalLink></div></div>
      </header>
      <div className="shell case-hero-media"><figure className="case-media"><img src={project.image} alt={`${project.name} project screenshot`} fetchPriority="high" /><figcaption>{project.caption}</figcaption></figure></div>
      <div className="shell case-mobile-facts"><details><summary>Project facts <span>＋</span></summary><Facts project={project} sections={sections} activeSection={activeSection} /></details></div>
      <div className="shell case-layout">
        <aside className="case-sidebar"><Facts project={project} sections={sections} activeSection={activeSection} /></aside>
        <main className="case-content">{sections.map((section) => <ContentSection key={section.id} section={section} project={project} />)}</main>
      </div>
      <footer className="case-footer"><div className="shell case-footer__inner"><div><p className="eyebrow">Next project</p><a className="case-next" href={`/work/${nextProject.slug}`}>{nextProject.name} <span aria-hidden="true">↗</span></a></div><a className="button button--dark" href="/#contact">Discuss a similar project <span aria-hidden="true">↗</span></a></div></footer>
    </div>
  );
}
