
import React from "react";
import TechStackLogoCloud from "../FloatingTechStack/TechStackLogoCloud";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

  
        <div className="about-content">
          <h1>About</h1>

          <p>
            I am currently pursuing a degree in Software Engineering and have
            a strong interest in building scalable and practical software
            solutions.
          </p>

          <p>
            I mainly work with Java and Spring Boot, with a particular interest
            in developing backend systems using Microservice Architecture.
            Through my academic and personal projects, I have worked with REST
            APIs, databases, system design, and application development while
            improving my understanding of software engineering practices.
          </p>

          <p>
            I am also interested in DevOps and cloud technologies, especially
            AWS, and enjoy learning how modern applications are developed,
            deployed, and maintained in real-world environments.
          </p>

          <div className="academic">
            <h2>Academic</h2>

            <p>
              Currently an undergraduate at the Java Institute for Advanced
              Technology, pursuing a B(Eng) in Software Engineering,
              affiliated with IIC University of Cambodia and Skills and
              Education Group UK.
            </p>
          </div>
        </div>

        <div className="tech-stack">
          <h1>Tech Stack</h1>

          <div className="tech-category">
            <h2>Primary Languages</h2>
            <p>
              <span>Java</span> · <span>Python</span> ·{" "}
              <span>JavaScript</span>
            </p>
          </div>

          <div className="tech-category">
            <h2>Frameworks</h2>
            <p>
              <span>Spring Boot</span> · <span>React</span> ·{" "}
              <span>Node.js</span> · <span>Tailwind CSS</span>
            </p>
          </div>

          <div className="tech-category">
            <h2>Databases</h2>
            <p>
              <span>MySQL</span> · <span>PostgreSQL</span> ·{" "}
              <span>Hibernate</span> · <span>Flyway</span>
            </p>
          </div>

          <div className="tech-category">
            <h2>Cloud & DevOps</h2>
            <p>
              <span>AWS</span> · <span>Docker</span> ·{" "}
              <span>Kubernetes</span> · <span>Git</span> ·{" "}
              <span>CI/CD</span>
            </p>
          </div>

          <div className="tech-category">
            <h2>Tools</h2>
            <p>
              <span>GitHub</span> · <span>GitLab</span> ·{" "}
              <span>Postman</span> · <span>VS Code</span> ·{" "}
              <span>IntelliJ IDEA</span> · <span>Apache Kafka</span> ·{" "}
              <span>RabbitMQ</span> · <span>Grafana</span>
            </p>
          </div>

        </div>

      </div>

      
    <TechStackLogoCloud />

    </section>
  );
}

export default About;

