import React from "react";

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#home"><img src="/ansal-logo.png" alt="Ansal Portfolio" className="brand-logo"/>
  </a><nav>
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a>
      </nav>
      <a className="nav-cta" href="#contact">Let's talk </a>
      <a className="mobile-menu" href="#contact" aria-label="Go to contact"></a>
    </header>
  );
}

export default Header;
