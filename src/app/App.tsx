import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ContactSection from "../components/ContactSection";
import Navigation from "../components/Navigation";
import ProjectCaseStudy from "../components/ProjectCaseStudy";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeading from "../components/SectionHeading";
import { portfolioContent as content } from "../data/portfolio";
import { useTheme } from "../hooks/useTheme";

function AccentHeading({
  line,
  accent,
}: {
  line: string;
  accent: string;
}) {
  return (
    <>
      {line}
      <br />
      <span className="serif-italic">{accent}</span>
    </>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [introVisible, setIntroVisible] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);
  const initials = content.profile.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("");

  useEffect(() => {
    document.title = content.seo.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", content.seo.description);
  }, []);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setIntroVisible(false), reduceMotion ? 100 : 2600);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;

      event.preventDefault();
      document.body.classList.add("is-page-transitioning");
      window.setTimeout(() => {
        const destination = document.querySelector(target.hash);
        destination?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }, reduceMotion ? 0 : 280);
      window.setTimeout(() => document.body.classList.remove("is-page-transitioning"), 900);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      window.clearTimeout(introTimer);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [reduceMotion]);

  const moveCarousel = (direction: number) => {
    carouselRef.current?.scrollBy({
      left: direction * Math.min(carouselRef.current.clientWidth * 0.82, 780),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <AnimatePresence>
        {introVisible && (
          <motion.div
            className="liquid-intro"
            initial={reduceMotion ? false : { clipPath: "inset(0 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: reduceMotion ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] } }}
            aria-label="Portfolio introduction"
          >
            <motion.div
              className="liquid-intro__name"
              initial={reduceMotion ? false : { y: 70, filter: "blur(14px)", opacity: 0 }}
              animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>Rakshita</span>
              <i>Musunuri</i>
            </motion.div>
            <motion.span
              className="liquid-intro__line"
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.6 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation
        theme={theme}
        onToggleTheme={toggleTheme}
        name={content.profile.name}
        initials={initials}
        items={content.navigation}
      />

      <main id="main-content">
        <section className="hero hero--landscape" id="home" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src="/studio.png"
            alt="Rakshita working at her desk in a warmly lit studio"
          />
          <div className="hero__shade" aria-hidden="true" />
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {content.profile.role} · {content.profile.location}
            </p>
            <h1 id="hero-title">
              {content.hero.headline.line}
              <br />
              <span className="serif-italic">{content.hero.headline.accent}</span>
            </h1>
            <p className="hero__intro">{content.hero.introduction}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                {content.hero.workAction} <ArrowDownRight size={17} />
              </a>
              <a
                className="button button--text"
                href={content.resume.path}
                target="_blank"
                rel="noreferrer"
              >
                {content.hero.resumeAction} <ArrowUpRight size={16} />
              </a>
            </div>
            <a className="hero__scroll" href="#about">
              <span>{content.hero.scrollAction}</span>
              <ArrowDown size={15} />
            </a>
          </div>
          <span className="hero__index" aria-hidden="true">{content.hero.indexLabel}</span>
        </section>

        <section className="about section-shell section-space" id="about">
          <ScrollReveal className="about__label">
            <p className="eyebrow">{content.about.eyebrow}</p>
            <div className="about-scene" aria-hidden="true">
              <div className="about-scene__halo" />
              <div className="about-scene__orbit about-scene__orbit--wide" />
              <div className="about-scene__orbit about-scene__orbit--tilt" />
              <div className="about-scene__orb">
                <span className="about-scene__orb-shine" />
                <span className="about-scene__orb-core" />
              </div>
              <div className="about-scene__cube">
                <span className="about-scene__face about-scene__face--front" />
                <span className="about-scene__face about-scene__face--back" />
                <span className="about-scene__face about-scene__face--right" />
                <span className="about-scene__face about-scene__face--left" />
                <span className="about-scene__face about-scene__face--top" />
                <span className="about-scene__face about-scene__face--bottom" />
              </div>
              <span className="about-scene__spark">✳</span>
              <span className="about-scene__caption">IDEAS · ENGINEERING · POSSIBILITY</span>
            </div>
            <span className="handwritten">{content.about.note}</span>
          </ScrollReveal>
          <ScrollReveal className="about__content" delay={0.08}>
            <SectionHeading
              eyebrow={content.about.heading.eyebrow}
              title={
                <AccentHeading
                  line={content.about.heading.line}
                  accent={content.about.heading.accent}
                />
              }
            />
            <div className="about__text">
              {content.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="academic-note">
                <span className="academic-note__number">{content.about.achievement.value}</span>
                <span className="academic-note__copy">
                  {content.about.achievement.label}<br />{content.about.achievement.detail}
                </span>
                <span className="academic-note__star" aria-hidden="true">✳</span>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="projects-section section-space" id="projects">
          <div className="section-shell">
            <ScrollReveal>
              <SectionHeading
                eyebrow={content.projects.eyebrow}
                title={
                  <AccentHeading
                    line={content.projects.heading.line}
                    accent={content.projects.heading.accent}
                  />
                }
                intro={content.projects.introduction}
              />
            </ScrollReveal>
            <div className="project-carousel-wrap">
              <div className="project-carousel" ref={carouselRef}>
                {content.projects.items.map((project, index) => (
                  <ScrollReveal className="project-carousel__item" key={project.id} delay={index * 0.08}>
                    <ProjectCaseStudy project={project} labels={content.projects.detailLabels} />
                  </ScrollReveal>
                ))}
              </div>
              <div className="project-carousel__controls" aria-label="Project carousel controls">
                <button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous project">←</button>
                <button type="button" onClick={() => moveCarousel(1)} aria-label="Next project">→</button>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell section-space" id="skills">
          <ScrollReveal className="skills-section__intro">
            <p className="eyebrow">{content.skills.eyebrow}</p>
            <h2>
              <AccentHeading
                line={content.skills.headline.line}
                accent={content.skills.headline.accent}
              />
            </h2>
            <p>{content.skills.introduction}</p>
          </ScrollReveal>
          <div className="skill-groups">
            {content.skills.groups.map((group, index) => (
              <ScrollReveal key={group.title} delay={index * 0.035}>
                <div className="skill-group">
                  <h3>{group.title}</h3>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="experience-section section-space" id="experience">
          <div className="section-shell">
            <ScrollReveal>
              <SectionHeading
                eyebrow={content.journey.eyebrow}
                title={
                  <AccentHeading
                    line={content.journey.heading.line}
                    accent={content.journey.heading.accent}
                  />
                }
              />
            </ScrollReveal>
            <div className="journey-grid">
              {content.journey.entries.map((entry, index) => (
                <ScrollReveal
                  className={`journey-entry${index > 0 ? " journey-entry--education" : ""}`}
                  delay={index * 0.08}
                  key={`${entry.date}-${entry.title}`}
                >
                  <span className="journey-entry__date">{entry.date}</span>
                  <div>
                    <h3>{entry.title}</h3>
                    <p>{entry.organization}</p>
                    {entry.detail && <span className="journey-entry__detail">{entry.detail}</span>}
                  </div>
                  <span className="journey-entry__mark" aria-hidden="true">
                    {index === 0 ? "↗" : "✳"}
                  </span>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ContactSection
          contact={content.contact}
          resumePath={content.resume.path}
          resumeAction={content.hero.resumeAction}
        />
      </main>

      <footer className="site-footer section-shell">
        <a className="wordmark wordmark--footer" href="#home">
          <span className="wordmark__mark">{initials}</span>
          <span>{content.profile.name}</span>
        </a>
        <p>{content.footer.note}</p>
        <a href="#home" className="back-to-top">{content.footer.backToTop}</a>
      </footer>
    </>
  );
}
