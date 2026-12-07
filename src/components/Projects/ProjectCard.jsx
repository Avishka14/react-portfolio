import React from "react";
import { ArrowRight } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon } from "@hugeicons/core-free-icons";
import "./Projects.css";

function ProjectCard({
  logo,
  title,
  techStack,
  description,
  githubLink,
  onMore,
}) {
  return (
    <div className="project-card flex h-full flex-col rounded-2xl p-4 md:p-6">
      <div className="mb-4 flex items-center gap-3 md:mb-5 md:gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm md:h-16 md:w-16"
          style={{ boxShadow: "0 0 0 1px #66d99a66" }}
        >
          <img
            src={logo}
            alt={`${title} logo`}
            className="h-8 w-8 object-contain md:h-11 md:w-11"
          />
        </div>

        <h3 className="text-lg font-bold text-gray-900 md:text-xl">{title}</h3>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5 md:mb-4 md:gap-2">
        {techStack.map((tech) => (
          <span key={tech} className="project-chip">
            {tech}
          </span>
        ))}
      </div>

      <p className="mb-5 flex-grow text-[13px] leading-5 text-gray-600 md:mb-6 md:text-sm md:leading-6">
        {description}
      </p>

      <div className="mt-auto flex gap-2 md:gap-3">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn project-btn-secondary"
        >
          <span className="project-btn-icon">
            <HugeiconsIcon icon={GithubIcon} size={18} />
          </span>
          Source Code
        </a>

        <button onClick={onMore} className="project-btn project-btn-primary">
          More
          <span className="project-btn-arrow">
            <ArrowRight size={16} />
          </span>
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;