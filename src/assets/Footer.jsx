import React from 'react';

function Footer() {
  return (
    <footer className="py-4">
      <div className="container text-center text-muted small">
        © {new Date().getFullYear()} Y. Sai Sathwik Reddy — Built with React & Bootstrap
      </div>
    </footer>
  );
}

export default Footer;
