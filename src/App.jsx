import React from 'react';
import Navbar from './assets/Navbar';
import Hero from './assets/Hero';
import About from './assets/About';
import Skills from './assets/Skills';
import Projects from './assets/Projects';
import Contact from './assets/Contact';
import Footer from './assets/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <main className="container py-5">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;