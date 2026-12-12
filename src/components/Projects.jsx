import React from 'react'
import { ArrowRight, ExternalLink, Eye } from "lucide-react";
import { FaGithub } from "react-icons/fa"; 

import { motion } from "motion/react";
import Reveal from './Reveal';


const projects = [
  {
    id: 1,
    title: "Sky Buddy",
    description:
      "A weather app using Html, CSS, Javascript. Built using dynamic data from a live weather API, it displays essential metrics like temperature, humidity, and wind speed",
    image: "/projects/skybuddy.png",
    tags: ["Html", "CSS", "Javascript"],
    demoUrl: "https://skybuddy-mercy.netlify.app/",
    githubUrl: "https://github.com/mercyarulappan",
  },
  {
    id: 2,
    title: "SHOPEASE",
    description:
      "Developed a full-stack e-commerce application enabling product browsing, cart management, and order processing",
    image: "/projects/commerce.png",
    tags: ["React", "Springboot", "MySQL"],
    demoUrl: "https://shopeaseapp7.netlify.app/",
    githubUrl: "https://github.com/mercyarulappan/EcommerceSystem",
  },
  {
    id: 3,
    title: "AI Compiler",
    description:
      "Designed a code execution platform that compiles and runs user programs.Implemented compile/runtime error detection with automated debugging explanations using groq.",
    image: "/projects/compiler.png",
    tags: ["Python", "GROQ AI", "Streamlit"],
    demoUrl: "https://github.com/mercyarulappan/ai-code-debugger",
    githubUrl: "https://github.com/mercyarulappan/ai-code-debugger",
  },
  {
    id: 4,
    title: "LeetLens",
    description:
      "Created a extension named LeetLens, which is used to analyzes LeetCode problems in real time, retrieves function signatures, and generates diverse, valid test cases using the Gemini API",
    image: "/projects/testgen.png",
    tags: [
      "Html",
      "CSS",
      "Javascript",
      "Chrome Extension (Manifest V3)",
      "Gemini API",
    ],
    demoUrl: "https://github.com/mercyarulappan/LeetLens",
    githubUrl: "https://github.com/mercyarulappan/LeetLens",
  },
  {
    id: 5,
    title: "MerixFlow",
    description:
      "Published a npm package Merixflow which is customized and built-in various loader ui variants for react apps. It provides 30+ different loader designs to use.",
    image: "/projects/merixflow.png",
    tags: ["React.js", "CSS", "Javascript", "npm", "Github", "Vite"],
    demoUrl: "https://merix-flow-showcase-b4sb.vercel.app/",
    githubUrl: "https://github.com/mercyarulappan/merix-flow",
  },
  {
    id: 6,
    title: "Toast Pro",
    description:
      "Built and published a customized react toast notification library with some UI variants,positions and configurable options for React applications.",
    image: "/projects/toastpro.png",
    tags: ["React.js", "CSS", "Javascript", "Vite", "npm", "Git/Github"],
    demoUrl: "https://github.com/mercyarulappan/mercy-toast-pro",
    githubUrl: "https://github.com/mercyarulappan/mercy-toast-pro",
  },
  {
    id: 7,
    title: "Articraft – Art & Handcraft E-Commerce Platform",
    description:
      "Developed a full-stack e-commerce platform that connects customers with unique handmade crafts and artistic products.",
    image: "/projects/articraft.png",
    tags: [
      "React.js",
      "CSS",
      "Javascript",
      "Express.js",
      "MongoDB",
      "Git/Github",
    ],
    demoUrl: "https://github.com/EPriyadharshini/articraft",
    githubUrl: "https://github.com/EPriyadharshini/articraft",
  },
];
const Projects = () => {
  return (
    <div>
      <section id="projects">
        <Reveal>
          <div className="container  max-w-6xl mt-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Featured <span className="text-primary"> Projects</span>
            </h2>

            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Here are some of recent projects
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center justify-center">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="group w-full min-h-[500px] rounded-xl overflow-hidden border border-purple-500 shadow-lg hover:shadow-xl transition-all duration-300"
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.15,
                  }}
                >
                    <div className="h-48 w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span 
                          key={tag}
                          className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl font-semibold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                      <br />
                      <div className="flex justify-between items-center">
                        <div className="flex space-x-3">
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                          >
                            {" "}
                            <ExternalLink size={20} />{" "}
                          </a>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                          >
                            {" "}
                            <FaGithub size={20} />
                          </a>
                        </div>
                      </div>
                    </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <a
                href="https://github.com/mercyarulappan"
                target="_blank"
                className="cosmic-button w-fit flex items-center mx-auto gap-2"
              >
                Check My Github <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default Projects