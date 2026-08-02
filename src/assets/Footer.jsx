import React from 'react';
import { SiLinkedin, SiGithub, SiLeetcode, SiHackerrank, SiGmail } from 'react-icons/si';
import profile from './profile';

const links = [
  { icon: <SiLinkedin />, href: profile.links.linkedin, label: 'LinkedIn', brand: 'linkedin' },
  { icon: <SiGithub />, href: profile.links.github, label: 'GitHub', brand: 'github' },
  { icon: <SiLeetcode />, href: profile.links.leetcode, label: 'LeetCode', brand: 'leetcode' },
  { icon: <SiHackerrank />, href: profile.links.hackerrank, label: 'HackerRank', brand: 'hackerrank' },
  { icon: <SiGmail />, href: `mailto:${profile.email}`, label: 'Email', brand: 'gmail' }
];

function Footer() {
  return (
    <footer className="py-4">
      <div className="container text-center">
        <div className="footer-socials mb-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`brand-${l.brand}`}
              aria-label={l.label}
              title={l.label}
              {...(l.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
            >
              {l.icon}
            </a>
          ))}
        </div>
        <div className="text-muted small">
          © {new Date().getFullYear()} {profile.name} — Built with React, Vite &amp; Bootstrap
        </div>
      </div>
    </footer>
  );
}

export default Footer;
