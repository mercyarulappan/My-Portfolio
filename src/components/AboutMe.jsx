import { Briefcase, Code, User } from 'lucide-react';
import React from 'react'
import profile from "../assets/mercy_image_2.jpeg"
import { motion } from "motion/react";
const AboutMe = () => {
  return (
    <div>
      <motion.section
        id="about"
        className="py-24 px-4 relative"
        initial={{
          opacity: 0,
          y: -20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
      >
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            About <span className="text-primary"> Me</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">
                Passionate Software Engineer
              </h3>
              <p className="text-muted-foreground">
                I'm a Computer Science Engineering student with a passion for
                software development and continuous learning. I enjoy solving
                challenging problems, developing responsive and user-friendly
                applications.
              </p>

              <p className="text-muted-foreground">
                I believe great software starts with a simple idea. As a
                Computer Science Engineering student, I enjoy designing,
                developing, and refining applications that are both efficient
                and enjoyable to use.
              </p>
              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4 pt-4 justify-center">
                <a href="#contact" className="cosmic-button">
                  Get In Touch
                </a>
                <a
                  href="https://drive.google.com/file/d/18IYF7uBzk8KjiToymOQ_yubwZclB6w3U/view?usp=sharing"
                  target="_blank"
                  className="px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                >
                  View Resume
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                {/* Glow */}
                <div className="absolute rounded-full bg-gradient-to-r from-primary via-purple-500 to-cyan-400 blur-xl opacity-40 animate-pulse"></div>

                {/* Image Container */}
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl">
                  <img
                    src={profile}
                    alt="Mercy"
                    className="w-80 h-100 object-cover hover:scale-100 transition-transform duration-500 opacity-80"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default AboutMe



{/* <div className="grid grid-cols-1 gap-6">
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <div className='text-left'>
                    <h4 className='font-semibold text-lg'>Web Development</h4>
                    <p className='text-muted-foreground'>Creating websites and applications with modern frameworks</p>
                  </div>
                </div>
              </div>
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
              <div className="gradient-border p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            </div> */}