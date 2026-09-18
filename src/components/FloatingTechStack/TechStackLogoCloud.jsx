import React from "react";
import { motion } from "framer-motion";
import "./TechStackLogoCloud.css";

const techLogos = [
  { name: "Java", src: "/logos/java.svg" },
  { name: "AWS", src: "/logos/aws.svg" },
  { name: "Docker", src: "/logos/docker.svg" },
  { name: "GitHub", src: "/logos/github.svg" },
  { name: "Grafana", src: "/logos/grafana.svg" },
  { name: "IntelliJ", src: "/logos/intellij.svg" },
  { name: "JavaScript", src: "/logos/js.svg" },
  { name: "Kubernetes", src: "/logos/kubernetes.svg" },
  { name: "MySQL", src: "/logos/mysql.svg" },
  { name: "PostgreSQL", src: "/logos/postgresql.svg" },
  { name: "Postman", src: "/logos/postman.svg" },
  { name: "Python", src: "/logos/python.svg" },
  { name: "React", src: "/logos/react.svg" },
  { name: "Spring Boot", src: "/logos/spring.svg" },
  { name: "Apache Kafka", src: "/logos/kafka.svg" },
  { name: "VS Code", src: "/logos/vs.svg" },
  { name: "Prometheus", src: "/logos/prometheus.svg" },
];


const positions = [
  { top: "42%", left: "6%" },
  { top: "40%", left: "24%" },
  { top: "44%", left: "42%" },
  { top: "38%", left: "60%" },
  { top: "43%", left: "78%" },

  { top: "58%", left: "12%" },
  { top: "56%", left: "30%" },
  { top: "60%", left: "48%" },
  { top: "54%", left: "66%" },
  { top: "59%", left: "84%" },

  { top: "74%", left: "18%" },
  { top: "72%", left: "38%" },
  { top: "76%", left: "58%" },
  { top: "70%", left: "76%" },
];

export default function TechStackLogoCloud() {
  return (
    <div className="tech-cloud">
      {techLogos.map((logo, index) => {
        const pos = positions[index % positions.length];

        return (
          <motion.div
            key={logo.name}
            className="tech-cloud-item"
            drag
            dragMomentum={false}
            dragElastic={0.16}
            dragConstraints={{ top: -25, left: -25, right: 25, bottom: 25 }}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.96, cursor: "grabbing" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: [0, -6, 0],
            }}
            transition={{
              opacity: { duration: 0.35, delay: index * 0.04 },
              y: {
                duration: 3 + (index % 4),
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            style={{
              top: pos.top,
              left: pos.left,
            }}
          >
            <img src={logo.src} alt={logo.name} draggable="false" />
            <span>{logo.name}</span>
          </motion.div>
        );
      })}
    </div>
  );
}