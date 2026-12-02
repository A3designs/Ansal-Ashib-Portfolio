
import React from 'react'
import SectionHeading from './SectionHeading'
import { ArrowUpRight } from 'lucide-react'

function About() {
    return (
        <div>
            <section className="about section-wrap" id="about">

                <SectionHeading
                    eyebrow="A LITTLE INTRO"
                    title="About me"
                />

                <div className="about-grid">
                    <p className="about-lead">
                        Passionate Developer. <span> Creative Thinker.</span><br /> Problem Solver.
                    </p>

                    <div className="about-detail">
                        <p>
                                I'm a BCA graduate and aspiring Full-Stack Developer with a strong focus on React.
                                js and modern web technologies. Currently pursuing a MEA(R)N Stack internship at Luminar
                                 Technolab, gaining hands-on experience in building responsive user interfaces and 
                                 developing full-stack applications. Familiar with Python Django, PHP, and MySQL, with 
                                 practical experience creating client-focused web solutions. Driven by a passion for
                                  problem-solving, continuous learning, and transforming ideas into functional, 
                                  user-friendly digital experiences.
                        </p>

                        <a className="text-link" href="#contact">
                            More about me <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>

                <div className="stats">
                    <div className='stats-2'>
                        <strong>01<span>+</span></strong>
                        <small>YEARS LEARNING & BUILDING</small>
                    </div>

                    <div className='stats-2'>
                        <strong>05<span>+</span></strong>
                        <small>PROJECTS CREATED</small>
                    </div>

                    <div className='stats-2'>
                        <strong>100<span>%</span></strong>
                        <small>CURIOUS TO LEARN</small>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default About
