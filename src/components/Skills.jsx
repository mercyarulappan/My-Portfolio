import React, { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils';
import { motion } from "motion/react";
import Reveal from './Reveal';
import { icons } from 'lucide-react';

const skills = [
  {
    name: "HTML/CSS",
    icon: "html5",
    type: "brand",
    level: 95,
    category: "frontend",
  },
  {
    name: "Javascript",
    icon: "js",
    type: "brand",
    level: 90,
    category: "frontend",
  },
  {
    name: "React",
    icon: "react",
    type: "brand",
    level: 90,
    category: "frontend",
  },
  {
    name: "SCSS",
    icon: "sass",
    type: "brand",
    level: 90,
    category: "frontend",
  },
  {
    name: "Tailwind CSS",
    icon: "css3-alt",
    type: "brand",
    level: 85,
    category: "frontend",
  },

  {
    name: "Spring Boot",
    icon: "java",
    type: "brand",
    level: 80,
    category: "backend",
  },
  {
    name: "Express",
    icon: "node-js",
    type: "brand",
    level: 75,
    category: "backend",
  },
  {
    name: "Node.js",
    icon: "node-js",
    type: "brand",
    level: 75,
    category: "backend",
  },

  {
    name: "Oracle SQL",
    icon: "database",
    type: "solid",
    level: 95,
    category: "database",
  },
  {
    name: "MySQL",
    icon: "database",
    type: "solid",
    level: 90,
    category: "database",
  },
  {
    name: "MongoDB",
    icon: "database",
    type: "solid",
    level: 90,
    category: "database",
  },

  {
    name: "Git/GitHub",
    icon: "github",
    type: "brand",
    level: 85,
    category: "tools",
  },
  {
    name: "VS Code",
    icon: "code",
    type: "solid",
    level: 85,
    category: "tools",
  },
  {
    name: "IntelliJ",
    icon: "code",
    type: "solid",
    level: 85,
    category: "tools",
  },
  {
    name: "Android Studio",
    icon: "android",
    type: "brand",
    level: 70,
    category: "tools",
  },
];

const categories = ["all","frontend","backend","tools","database"];
const Skills = () => {
    const [active, setActive] = useState("all");
    const [animationKey, setAnimationKey] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated) {
            setAnimationKey((prev) => prev + 1);
            setHasAnimated(true); // Prevent future triggers
            observer.disconnect();
          }
        },
        { threshold: 0.3 },
      );

      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }

      return () => observer.disconnect();
    }, [hasAnimated]);

   

   

    const filtered = skills.filter((skill)=> active==="all" || skill.category === active);
  return (
    <div>
      <section ref={sectionRef} id="skills">
        <Reveal>
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              My <span className="text-primary"> Skills</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mb-12 ">
              {categories.map((category, key) => (
                <button
                  key={key}
                  onClick={() => {
                    setActive(category);
                    setAnimationKey((prev) => prev + 1);
                  }}
                  className={cn(
                    "px-5 py-2 rounded-full transition-colors duration-300 capitalize cursor-pointer hover:bg-primary/10",
                    active === category
                      ? "bg-primary text-primary-foreground "
                      : "bg-secondary/70 text-foreground",
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <div
              key={active}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((skill, key) => (
                <motion.div
                  key={key}
                  className="bg-card p-3 rounded-lg shadow-xs card-hover"
                  initial={{
                    opacity: 0,
                    y: 30,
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
                    duration: 0.2,
                  }}
                >
                  <div className="text-left mb-4">
                    <h3 className="font-semibold text-lg">
                      <i
                        className={`fa-${skill.type === "brand" ? "brands" : "solid"} fa-${skill.icon}`}
                      ></i>{" "}
                      {skill.name}
                    </h3>
                  </div>

                  <div className="w-full h-1 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      key={`${animationKey}-${skill.name}`}
                      className="h-full bg-primary rounded-full animate-fill"
                      style={{
                        "--target-width": `${skill.level}%`,
                        animationDelay: `${key * 120}ms`,
                      }}
                    />
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-sm text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default Skills