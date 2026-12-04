import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import type { PortfolioContent } from "../data/portfolio";

interface ContactSectionProps {
  contact: PortfolioContent["contact"];
  resumePath: string;
  resumeAction: string;
}

const socialIcons = { github: Github, linkedin: Linkedin };
const workspaceStages = ["Explore", "Build", "Refine"] as const;
const workspaceNotes: Record<(typeof workspaceStages)[number], string> = {
  Explore: "Start with a question worth asking.",
  Build: "Turn a good idea into something real.",
  Refine: "Make the useful details feel effortless.",
};

function ContactWorkspace() {
  const [stage, setStage] = useState<(typeof workspaceStages)[number]>("Explore");

  return (
    <div className="contact-workspace" data-stage={stage.toLowerCase()}>
      <div className="contact-workspace__orbit" aria-hidden="true">
        <span className="contact-workspace__orbit-line contact-workspace__orbit-line--one" />
        <span className="contact-workspace__orbit-line contact-workspace__orbit-line--two" />
        <span className="contact-workspace__orbit-dot contact-workspace__orbit-dot--one" />
        <span className="contact-workspace__orbit-dot contact-workspace__orbit-dot--two" />
        <span className="contact-workspace__orbit-dot contact-workspace__orbit-dot--three" />
      </div>

      <div className="contact-workspace__window">
        <div className="contact-workspace__bar">
          <span className="contact-workspace__window-mark"><Code2 size={13} /></span>
          <span>FIELD NOTES / 05</span>
          <Sparkles size={14} aria-hidden="true" />
        </div>
        <div className="contact-workspace__note" aria-live="polite">
          <span className="contact-workspace__note-label">A LITTLE PROCESS</span>
          <p>{workspaceNotes[stage]}</p>
          <div className="contact-workspace__steps" aria-hidden="true">
            <span>question</span><i>→</i><span>model</span><i>→</i><span>prototype</span>
          </div>
        </div>
        <div className="contact-workspace__modes" role="group" aria-label="Choose a workspace phase">
          {workspaceStages.map((workspaceStage) => (
            <button
              type="button"
              key={workspaceStage}
              aria-pressed={stage === workspaceStage}
              onClick={() => setStage(workspaceStage)}
            >
              {workspaceStage}
            </button>
          ))}
        </div>
      </div>
      <span className="contact-workspace__caption" aria-hidden="true">
        IDEAS · ENGINEERING · POSSIBILITY
      </span>
    </div>
  );
}

export default function ContactSection({
  contact,
  resumePath,
  resumeAction,
}: ContactSectionProps) {
  const [copyMessage, setCopyMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyMessage("Email copied to clipboard.");
    } catch {
      setCopyMessage("Clipboard access is unavailable. You can select the email address to copy it.");
    }
  };

  return (
    <section className="contact-section section-shell section-space" id="contact">
      <ScrollReveal className="contact-card">
        <div className="contact-card__topline">
          <span className="eyebrow">{contact.eyebrow}</span>
          <span className="contact-card__status">
            <span className="status-dot" aria-hidden="true" />
            {contact.status}
          </span>
        </div>

        <div className="contact-card__body">
          <div className="contact-card__copy">
            <h2>
              {contact.headline.line}
              <br />
              <span className="serif-italic">{contact.headline.accent}</span>
            </h2>
            <p>{contact.introduction}</p>
            <a className="button button--primary contact-card__email" href={`mailto:${contact.email}`}>
              {contact.action} <Mail size={17} />
            </a>
          </div>

          <ContactWorkspace />
        </div>

        <div className="contact-card__footer">
          <div className="contact-card__address">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <button
              className="contact-card__copy-button"
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
            >
              {copyMessage === "Email copied to clipboard." ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <span className="contact-card__copy-status" role="status" aria-live="polite">
              {copyMessage}
            </span>
          </div>
          <div className="social-links" aria-label="Social profiles">
            {contact.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  key={social.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
            <a href={resumePath} target="_blank" rel="noreferrer" aria-label={resumeAction}>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
