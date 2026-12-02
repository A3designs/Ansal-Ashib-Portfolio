
import React from 'react'
import SectionHeading from './SectionHeading'
import { ArrowUpRight } from 'lucide-react'

// import resumeImg from '../assets/projects/'
import budgetImg from '../assets/projects/budget.png'
import spotifyImg from '../assets/projects/clone.png'
import arRahman from '../assets/projects/arrahman.png'
import fitness from '../assets/projects/fitness.png'
import bmi from '../assets/projects/BMI.png'

function Projects() {

    const projects = [
        // {
        //     number: "01",
        //     title: "ATS Resume Builder",
        //     type: "WEB APPLICATION",
        //     description: "A resume builder application that helps users create professional ATS-friendly resumes with live previews and PDF downloads.",
        //     stack: ["React.js", "JavaScript", "JSON Server", "API", "React Bootstrap", "MUI"],
        //     link: "#",
        //     image: ""
        // },
        {
            number: "01",
            title: "Budget Expense Tracker",
            type: "WEB APPLICATION",
            description: "A personal finance application to track income, expenses and manage transactions through an interactive dashboard.",
            stack: ["React.js", "JavaScript","LocalStorage", "CSS" ],
            link: "https://budget-expense-tracker-five.vercel.app/",
            image: budgetImg
        },
        {
            number: "02",
            title: "Spotify Clone",
            type: "FRONTEND PROJECT",
            description: "A music streaming interface inspired by Spotify, featuring a responsive layout and modern user experience.",
            stack: ["HTML", "CSS", "Bootstrap"],
            link: "https://spotify-clone-web-eta.vercel.app/",
            image: spotifyImg
        },
        {
            number: "03",
            title: "A.R. Rahman Portfolio",
            type: "CREATIVE WEB PORTFOLIO",
            description: "A visually engaging portfolio dedicated to A.R. Rahman, showcasing his musical journey, achievements, iconic works and creative legacy through an elegant interface.",
            stack: [ "HTML", "CSS"],
            link: "https://portfolio-of-arr.vercel.app/",
            image: arRahman
        },
        {
            number: "04",
            title: "APEX FITNESS",
            type: "FITNESS WEB APPLICATION",
            description: "A modern and responsive fitness website designed to showcase workout programs, fitness services and gym information with an engaging user interface.",
            stack: ["HTML", "Tailwind CSS"],
            link: "#",
            image: fitness
        },
        {
            number: "05",
            title: "My Fit Scale",
            type: "BMI CALCULATOR",
            description: "A responsive BMI calculator that helps users calculate their Body Mass Index based on height and weight, with clear results and an easy-to-use interface.",
            stack: ["LocalStorage", "JavaScript", "CSS", "HTML", "Bootstrap"],
            link: "https://my-fit-scale-bmi-calculator.vercel.app/",
            image: bmi
        }
    ];

    return (
        <section className="projects section-wrap" id="projects">

            <div className="projects-head">
                <SectionHeading
                    eyebrow=" SELECTED WORK"
                    title="Featured projects"
                    copy="A few things I've designed, developed and enjoyed creating."
                />

                <a
                    className="text-link all-projects"
                    href="https://github.com/A3designs"
                    target="_blank"
                    rel="noreferrer"
                >
                    View GitHub <ArrowUpRight size={16} />
                </a>
            </div>

            <div className="project-list">

                {projects.map(project => (
                    <article className="project-card" key={project.number}>

                        <div className="project-visual">

                            <img
                                src={project.image}
                                alt={`${project.title} preview`}
                                className="project-image"
                            />

                            <span className="project-index">
                                {project.number}
                            </span>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="image-link"
                                aria-label={`View ${project.title}`}
                            >
                                <ArrowUpRight size={20} />
                            </a>

                        </div>

                        <div className="project-info">

                            <div>
                                <span className="eyebrow">{project.type}</span>
                                <h3>{project.title}</h3>
                            </div>

                            <p>{project.description}</p>

                            <div className="project-bottom">

                                <div className="project-stack">
                                    {project.stack.map(s => (
                                        <span key={s}>{s}</span>
                                    ))}
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Open ${project.title}`}
                                >
                                    <ArrowUpRight />
                                </a>

                            </div>

                        </div>

                    </article>
                ))}

            </div>
        </section>
    )
}

export default Projects
