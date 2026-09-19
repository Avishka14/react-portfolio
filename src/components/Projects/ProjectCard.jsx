import React from "react";
import {ArrowRight } from "lucide-react";
import { HugeiconsIcon } from '@hugeicons/react'
import { GithubIcon } from '@hugeicons/core-free-icons'

function ProjectCard({
  logo,
  title,
  techStack,
  description,
  githubLink,
  onMore,
}) {
  return (
   <div className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">

      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-50">
          <img
            src={logo}
            alt={`${title} logo`}
            className="h-9 w-9 object-contain"
          />
        </div>

        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>
      </div>


      <div className="mb-4 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: "#66d99a20",
              color: "#26965c",
            }}
          >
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
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-900 hover:text-white"
        >
          <HugeiconsIcon icon={GithubIcon} />
          Source Code
        </a>

      <button
       onClick={onMore}
       className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:opacity-80"
       style={{ backgroundColor: "#66d99a" }}
      >
      More
      <ArrowRight size={17} />
      </button>

      </div>
    </div>
  );
}

export default ProjectCard;