import React from 'react';
import Navbar from './assets/Navbar';
import Hero from './assets/Hero';
import About from './assets/About';
import Experience from './assets/Experience';
import Skills from './assets/Skills';
import Projects from './assets/Projects';
import Achievements from './assets/Achievements';
import Contact from './assets/Contact';
import Footer from './assets/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <main className="container py-5">
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
