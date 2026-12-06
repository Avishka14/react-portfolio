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
    <div className="project-card flex h-full flex-col rounded-2xl p-6">
      <div className="mb-5 flex items-center gap-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-sm"
          style={{ boxShadow: "0 0 0 1px #66d99a66" }}
        >
          <img
            src={logo}
            alt={`${title} logo`}
            className="h-9 w-9 object-contain"
          />
        </div>

        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <span key={tech} className="project-chip">
            {tech}
          </span>
        ))}
      </div>

      <p className="mb-6 flex-grow text-sm leading-6 text-gray-600">
        {description}
      </p>

      <div className="mt-auto flex gap-3">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn project-btn-secondary"
        >
          <span className="project-btn-icon">
            <HugeiconsIcon icon={GithubIcon} />
          </span>
          Source Code
        </a>

        <button onClick={onMore} className="project-btn project-btn-primary">
          More
          <span className="project-btn-arrow">
            <ArrowRight size={17} />
          </span>
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;