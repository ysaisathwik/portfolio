import React from 'react';
import { motion } from 'framer-motion';
import { SiLinkedin, SiGithub, SiLeetcode, SiHackerrank, SiGmail } from 'react-icons/si';
import profile from './profile';

const socials = [
  { icon: <SiLinkedin />, href: profile.links.linkedin, label: 'LinkedIn', brand: 'linkedin' },
  { icon: <SiGithub />, href: profile.links.github, label: 'GitHub', brand: 'github' },
  { icon: <SiLeetcode />, href: profile.links.leetcode, label: 'LeetCode', brand: 'leetcode' },
  { icon: <SiHackerrank />, href: profile.links.hackerrank, label: 'HackerRank', brand: 'hackerrank' },
  { icon: <SiGmail />, href: `mailto:${profile.email}`, label: 'Email', brand: 'gmail' }
];

function Hero() {
  return (
    <header className="hero">
      <div className="container text-center text-light">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-badge">Open to SDE Internships & Full-Time Roles</span>
          <h1 className="name">
            Hi, I'm <span className="gradient-text">{profile.firstName}</span>
          </h1>
          <p className="title">{profile.role}</p>
          <div className="underline"></div>
          <p className="lead hero-lead">{profile.tagline}</p>

          <div className="hero-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className={`social-btn brand-${s.brand}`}
                aria-label={s.label}
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <div className="mt-4">
            <a className="btn btn-primary btn-lg me-3" href="#projects">
              View Projects
            </a>
            <a className="btn btn-outline-light btn-lg" href="#contact">
              Contact Me
            </a>
          </div>

          <div className="hero-stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
}

export default Hero;
