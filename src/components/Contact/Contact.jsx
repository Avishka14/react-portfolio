import React from "react";
import "./Contact.css";

function Contact() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
      id="contact"
    >
      <div
        className="
          contact-fade-in
          mx-auto w-full max-w-3xl
          px-6 py-10
          text-center
          sm:px-10 sm:py-12
          lg:px-16 lg:py-14
        "
      >
        <p
          className="
            mb-3
            text-xs font-medium uppercase
            tracking-[0.2em]
            text-[#66d99a]
            sm:text-sm
          "
        >
          Open Source & Collaboration
        </p>

        <h2
          className="
            text-3xl font-semibold
            tracking-tight text-black
            sm:text-4xl
            lg:text-5xl
          "
        >
          Let's Collaborate
        </h2>

        <p
          className="
            mx-auto mt-5
            max-w-xl
            text-sm leading-7
            text-black/60
            sm:text-base sm:leading-8
          "
        >
          I'm always interested in collaborating on open source projects,
          learning from others, and building useful software together.
        </p>

        <div
          className="
            mt-8
            flex items-center justify-center
            gap-7
            text-base font-medium
            sm:gap-10 sm:text-lg
          "
        >
          <a
            href="https://github.com/Avishka14"
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative
              text-black
              transition-colors duration-300
              hover:text-[#66d99a]
              after:absolute
              after:-bottom-1
              after:left-0
              after:h-px
              after:w-0
              after:bg-[#66d99a]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/avishka-chamod-hemachandra-04641227b/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative
              text-black
              transition-colors duration-300
              hover:text-[#66d99a]
              after:absolute
              after:-bottom-1
              after:left-0
              after:h-px
              after:w-0
              after:bg-[#66d99a]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            LinkedIn
          </a>
        </div>


        <div className="mt-14 flex justify-center">
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
      group
      flex h-14 w-14
      items-center justify-center
      rounded-full
      bg-[#66d99a]
      text-white
      shadow-md
      transition-all duration-300
      hover:-translate-y-1
      hover:bg-[#52c989]
      hover:shadow-lg
      active:translate-y-0
    "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="
        h-6 w-6
        transition-transform duration-300
        group-hover:-translate-y-1
      "
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
