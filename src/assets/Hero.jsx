import React from 'react';
import { motion } from 'framer-motion';

function Hero() {
  return (
    <header className="hero">
      <div className="container text-center text-light">
        <motion.div className="fade-up" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
          <h1 className="name">Hi, I'm <span style={{color:'var(--accent)'}}>Sathwik</span></h1>
          <p className="title">A passionate MERN Stack Developer</p>
          <div className="underline"></div>
          <p className="lead">I build responsive web apps and enjoy clean UI, animations and performant backend systems.</p>
          <div className="mt-4">
            <a className="btn btn-primary btn-lg me-3" href="#projects">View Projects</a>
            <a className="btn btn-outline-light btn-lg" href="#contact">Contact Me</a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

export default Hero;
