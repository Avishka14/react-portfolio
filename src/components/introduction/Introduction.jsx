import React from "react";
import profilePic from "/profile-pic/profile-pic.png";
import "./introduction.css";

function Introduction() {
  return (
    <section className="introduction-section flex items-center px-6 md:px-12 lg:px-20 py-6" id="top">
      <div className="max-w-7xl w-full mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        <header className="introduction-text flex-1 text-center md:text-left">

          <p className="text-3xl md:text-4xl font-medium text-black mb-2">
            Hello
            <span className="hand-emoji"> 👋</span>
          </p>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-black mb-5">
            I'm{" "}
            <span className="text-[#66d99a]">
              Avishka
            </span>
          </h1>

          <p className="max-w-2xl text-sm md:text-base lg:text-lg leading-7 text-black">
            I am a Software Engineering undergraduate with a strong focus on
            Backend Development using Spring Boot, along with hands-on
            experience in Cloud Technologies and DevOps practices. I enjoy
            building scalable, efficient, and production-ready applications
            while continuously improving my technical expertise.
          </p>

        </header>

        <figure className="introduction-image shrink-0">
          <img
            src={profilePic}
            alt="Portrait of Avishka Chamod"
            className="w-80 h-80 md:w-90 md:h-90 lg:w-170 lg:h-130 object-cover"
          />
        </figure>

      </div>
    </section>
  );
}

export default Introduction;