import { LocateIcon, LocateOffIcon, Mail, Map, MapIcon, MapPinIcon, Phone, Send } from 'lucide-react';
import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { cn } from '../lib/utils';
import { SiLeetcode } from "react-icons/si";
import { motion } from "motion/react";

const Contact = () => {

    const handleSubmit = (e)=>{
        e.preventDefault()
        setTimeout(()=>{
           const notify = () => {
             toast.success("Action complete!", {
               position: "bottom-right",
               autoClose: 3000,
             });
           }; 
        },1500)
    }
  return (
    <div>
      <motion.section
        id="contact"
        className="py-24 px-4 relative bg-secondary/30"
        initial={{
          opacity: 0,
          x: 100,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Contact <span className="text-primary">Me</span>
          </h2>

          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Feel free to collaborate
          </p>

          <div className="flex flex-col items-center justify-center gap-10">
            {/* Contact Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium">
                    Email
                    {" - "}
                    <a
                      href="mailto:arulappanmercy@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      arulappanmercy@gmail.com
                    </a>
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium">
                    Phone {"   "}
                    <a
                      href="tel:+916360281801"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 6360281801
                    </a>
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10">
                  <MapPinIcon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium">
                    <div className="text-muted-foreground">
                      Michaelpuram, Kallakurichi
                    </div>
                  </h4>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="text-center">
              <h4 className="font-semibold mb-4">Connect With Me</h4>

              <div className="flex justify-center gap-6 text-3xl">
                <a
                  target="_blank"
                  href="https://www.linkedin.com/in/mercy-arulappan"
                  className="hover:text-primary transition-colors"
                >
                  <FaLinkedin />
                </a>

                <a
                  target="_blank"
                  href="https://github.com/mercyarulappan"
                  className="hover:text-primary transition-colors"
                >
                  <FaGithub />
                </a>

                <a
                  target="_blank"
                  href="https://leetcode.com/u/MercySA/"
                  className="hover:text-primary transition-colors"
                >
                  <SiLeetcode />
                </a>
              </div>
            </div>
          </div>

          {/* <div className="bg-card p-8 rounded-lg shadow-xs">
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <form action="" className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Your name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary/40"
                    placeholder="Mercy..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary/40"
                    placeholder="abc@gmail.com..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary/40 resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  />
                </div>

                <button
                  onSubmit={handleSubmit}
                  type="submit"
                  className={cn(
                    "cosmic-button w-full flex items-center justify-center gap-2",
                  )}
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div> */}
        </div>
      </motion.section>
    </div>
  );
}

export default Contact