import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "../types/portfolio";

interface ProjectCaseStudyProps {
  project: Project;
  labels: {
    challenge: string;
    approach: string;
    outcome: string;
    technologies: string;
    explore: string;
    close: string;
  };
}

export default function ProjectCaseStudy({ project, labels }: ProjectCaseStudyProps) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <article className={`project project--${project.accent}${expanded ? " project--expanded" : ""}`}>
      <div className="project__index">{project.number}</div>
      <div className="project__main">
        <p className="project__category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project__summary">{project.summary}</p>
        <div className="project__tags" aria-label={labels.technologies}>
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="project__details"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
            >
              <div>
                <h4>{labels.challenge}</h4>
                <p>{project.challenge}</p>
              </div>
              <div>
                <h4>{labels.approach}</h4>
                <p>{project.approach}</p>
              </div>
              <div>
                <h4>{labels.outcome}</h4>
                <p>{project.outcome}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button
        className="project__toggle"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
      >
        <span>{expanded ? labels.close : labels.explore}</span>
        {expanded ? <ArrowUpRight size={19} /> : <ArrowDownRight size={19} />}
      </button>
    </article>
  );
}
