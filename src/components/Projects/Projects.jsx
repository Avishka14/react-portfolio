
import React, { useState } from "react";
import projectData from "./ProjectData";
import ProjectCard from "./ProjectCard";
import SingleProjectView from "./SingleProjectView";

function Projects() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsPerPage = 4;
  const totalPages = Math.ceil(projectData.length / projectsPerPage);

  const startIndex = (currentPage - 1) * projectsPerPage;

  const currentProjects = projectData.slice(
    startIndex,
    startIndex + projectsPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <section className="px-4 py-10 md:px-6 md:py-16" id="projects">

      <div className="mx-auto mb-6 max-w-6xl md:mb-10">
        <h2 className="text-2xl font-bold text-gray-900 md:text-4xl">
          Featured Projects
        </h2>
      </div>


      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {currentProjects.map((project) => (
          <ProjectCard
            key={project.id}
            logo={project.logo}
            title={project.title}
            techStack={project.techStack}
            description={project.description}
            githubLink={project.githubLink}
            moreLink={project.moreLink}
            onMore={() => setSelectedProject(project)}
          />
        ))}
      </div>


      {selectedProject && (
        <SingleProjectView
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}


      {totalPages > 1 && (
        <div className="mx-auto mt-10 flex max-w-6xl items-center justify-center gap-4">

          <button
            onClick={previousPage}
            disabled={currentPage === 1}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm font-medium text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className="rounded-lg px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: "#66d99a" }}
          >
            View More
          </button>

        </div>
      )}
    </section>
  );
}

export default Projects;
