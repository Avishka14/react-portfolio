import React, { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import "./SingleProjectView.css";
import YouTubeEmbed from "./YouTubeEmbed";
import { getYouTubeId } from "../../utils/getYouTubeId";

function SingleProjectView({ project, onClose }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const images = project?.images?.length
    ? project.images
    : project?.logo
      ? [project.logo]
      : [];

  // true only when the project has a valid YouTube link
  const hasVideo = Boolean(getYouTubeId(project?.youtubeLink));

  // Auto-rotate images (paused while the video is shown)
  useEffect(() => {
    if (!project || hasVideo || images.length <= 1 || isClosing) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [project, hasVideo, images.length, isClosing]);

  if (!project) {
    return null;
  }

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleClose = () => {
    setIsClosing(true);

    setTimeout(() => {
      onClose();
    }, 350);
  };

  return (
    <div
      className={`project-modal-backdrop ${
        isClosing ? "project-modal-closing" : ""
      }`}
      onClick={handleClose}
    >
      <div
        className={`project-modal ${
          isClosing ? "project-modal-closing" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm transition hover:bg-gray-100"
          aria-label="Close project"
        >
          <X size={20} />
        </button>

        {/* ===== MEDIA: YouTube video if available, otherwise image carousel ===== */}
        {hasVideo ? (
          <YouTubeEmbed
            url={project.youtubeLink}
            title={`${project.title} demo video`}
            className="rounded-t-[28px]"
          />
        ) : (
          <div className="relative h-[400px] overflow-hidden rounded-t-[28px] bg-gray-100 md:h-[500px]">
            {images.length > 0 && (
              <div
                key={images[currentImage]}
                className="project-carousel-image h-full w-full"
              >
                <img
                  src={images[currentImage]}
                  alt={`${project.title} screenshot ${currentImage + 1}`}
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  onClick={previousImage}
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>

                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/30 px-3 py-2 backdrop-blur-sm">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Go to image ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === currentImage
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-4">
            {project.logo && (
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                className="h-14 w-14 rounded-xl object-contain"
              />
            )}

            <div>
              <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                {project.title}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Project Overview
              </p>
            </div>
          </div>

          <div className="mt-7">
            <h3 className="text-lg font-semibold text-gray-900">
              Overview
            </h3>

            <p className="mt-2 leading-7 text-gray-600">
              {project.description}
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-lg font-semibold text-gray-900">
              Technology Stack
            </h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack?.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.documentation && (
            <div className="mt-7">
              <h3 className="text-lg font-semibold text-gray-900">
                Short Description
              </h3>

              <p className="mt-2 leading-7 text-gray-600">
                {project.documentation}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Source Code / Documentation
              </a>
            )}

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl px-5 py-3 text-sm font-medium text-gray-900 transition hover:opacity-80"
                style={{ backgroundColor: "#66d99a" }}
              >
                Live Demo
              </a>
            )}

            {project.documentationLink && (
              <a
                href={project.documentationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Documentation
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProjectView;