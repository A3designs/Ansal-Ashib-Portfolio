import React from 'react'
import anzal from "../assets/anzal.png";
import { ArrowUpRight, Mail, Code2, Layers3, Download, } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaDownload } from 'react-icons/fa';

function Hero() {
    return (
        <section className="hero section-wrap" id="home">
            <div className="hero-copy">
                <div className="availability"><span className="pulse"></span> AVAILABLE FOR OPPORTUNITIES</div>
                <p className="hero-kicker">HELLO, I'M</p>
                <h1 className='gold'>ANSAL<br /><span className="outline-text ">ASHIB</span><span className="red">.</span></h1>
                <h2>MERN Stack Developer <b>+</b> React.js Developer <b>+</b> Full-Stack Web Developer</h2>
                <p className="hero-description">I'm a MERN Stack Developer with a strong focus on React.js and modern frontend 
                    development. Skilled in building responsive, interactive, and user-friendly web applications using React.js,
                     JavaScript, Node.js, Express.js, and MongoDB. Passionate about crafting intuitive digital experiences, writing
                      clean and maintainable code, and continuously exploring emerging technologies to enhance development skills.</p>
                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                    <a href="/Ansal-Ashib-Resume.pdf" download="Ansal-Ashib-Resume.pdf" className="button button-ghost">
                        Download Resume <Download size={17} />
                    </a>
                </div>
                <div className="social-row">
                    <a href="https://github.com/A3designs" aria-label="GitHub" target="_blank" rel="noreferrer">
                        <FaGithub size={20} />
                    </a>

                    <a href="https://www.linkedin.com/in/ansal-ashib-developer18/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                        <FaLinkedin size={20} />
                    </a>

                    <a href="https://www.instagram.com/4nzl.__?bqrl=MTJlNjdtdWxuaTlqcQ==" aria-label="Instagram" target="_blank" rel="noreferrer">
                        <FaInstagram size={20} />
                    </a>

                    <span className="social-line"></span>
                    <span className="social-caption">KERALA, INDIA</span>
                </div>
            </div>
            <div className="hero-art">
                <div className="art-grid"></div>
                <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
                <div className="portrait-frame">
                    <div className="portrait-glow"></div>
                    <div className="portrait-placeholder"><span><img src={anzal} alt="" /></span></div>
                    <div className="portrait-label"><span>CREATIVE MIND</span><b>MEARN STACK DEVELOPER</b></div>
                </div>
                <div className="floating-tag tag-top"><Code2 size={15} /> CODE WITH PURPOSE</div>
                <div className="floating-tag tag-bottom"><Layers3 size={15} /> DESIGN MINDED</div>
                <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
            </div>
            <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>
    )
}

export default Hero