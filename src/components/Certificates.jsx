import React, { useState } from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";
import Reveal from "./Reveal";

const certificates = [
  {
    id: 1,
    title: "Oracle Database SQL Certified (1Z0-914)",
    tag: "Oracle",
    image: "/certificates/sql.png",
  },
  {
    id: 2,
    title: "Postman API Student Expert",
    tag: "Postman",
    image: "/certificates/postman.png",
  },
  {
    id: 3,
    title: "React",
    tag: "Coursera",
    image: "/certificates/react.png",
  },
  {
    id: 4,
    title: "Japanese",
    tag: "JLPT - N5",
    image: "/certificates/japanese.jpg",
  },
  {
    id: 5,
    title: "Java",
    tag: "Infosys",
    image: "/certificates/java.png",
  },
  {
    id: 6,
    title: "Javascript",
    tag: "Coursera",
    image: "/certificates/js.png",
  },
];

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certificates" className="py-24 px-4">
      <Reveal>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            My <span className="text-primary">Certificates</span>
          </h2>

          <p className="text-center text-muted-foreground mb-14">
            Certifications that showcase my continuous learning journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{
                  once: false,
                  amount: 0.2,
                }}
                className="group w-full rounded-xl overflow-hidden border border-purple-500 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  onClick={() => setSelectedCertificate(certificate)}
                  className="w-full h-56 object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                />

                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold">{certificate.title}</h3>
                  <div className="mt-4">
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground">
                      {certificate.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fullscreen Preview */}
        {selectedCertificate && (
          <div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6"
            onClick={() => setSelectedCertificate(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-primary"
              onClick={() => setSelectedCertificate(null)}
            >
              <X size={35} />
            </button>

            <motion.img
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.3 }}
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="max-w-[95%] max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </Reveal>
    </section>
  );
};

export default Certificates;
