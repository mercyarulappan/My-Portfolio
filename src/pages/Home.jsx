import React, { useEffect, useState } from 'react'
import ThemeToggle from '../components/ThemeToggle'
import StarBackground from '../components/StarBackground'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutMe from '../components/AboutMe'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Certificates from '../components/Certificates'
import { GalaxyLoader, ParticleLoader } from 'merix-flow'

const Home = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      {loading ? (
        <div
          style={{
            width: "100vw",
            height: "100vh",
            backgroundColor: "black",
          }}
        >
          <ParticleLoader/>
        </div>
      ) : (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
          {/* Theme toggle */}
          <ThemeToggle />

          {/* Background Effects */}
          <StarBackground />
          {/* Navbar */}

          <Navbar />

          {/* Main Content */}
          <main>
            <HeroSection />
            <AboutMe />
            <Skills />
            <Projects />
            <Certificates />
            <Contact />
          </main>

          <Footer />

          {/* Footer */}
        </div>
      )}
    </>
  );
}

export default Home