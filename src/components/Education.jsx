import React from 'react'
import SectionHeading from './SectionHeading'

function Education() {
    return (
        <div>
            <section className="education section-wrap" id="education">
                <SectionHeading
                    eyebrow=" THE JOURNEY"
                    title="Education & experience"
                />

                <div className="timeline">

                    {/* MERN Internship */}
                    <div className="timeline-item">
                        <span className="timeline-dot"></span>
                        <div>
                            <span className="eyebrow">AUGUST 2026 — PRESENT</span>
                            <h3>MEA(R)N Stack Intern</h3>
                            <p>
                                Luminar Technolab · Working with React.js, JavaScript
                                and modern MEA(R)N-stack development technologies.
                            </p>
                        </div>
                        <span className="timeline-type">INTERNSHIP</span>
                    </div>

                    {/* BCA */}
                    <div className="timeline-item">
                        <span className="timeline-dot"></span>
                        <div>
                            <span className="eyebrow">2023 — 2026</span>
                            <h3>Bachelor of Computer Applications (BCA)</h3>
                            <p>
                                Artificial Intelligence · Mahatma Gandhi University,
                                Kottayam
                            </p>
                        </div>
                        <span className="timeline-type">EDUCATION</span>
                    </div>

                    {/* Assistant Developer */}
                    <div className="timeline-item">
                        <span className="timeline-dot"></span>
                        <div>
                            <span className="eyebrow">JUNE 2024 — April 2026</span>
                            <h3>Assistant Developer (Part-time)</h3>
                            <p>
                                St. George Softwares · Worked with Python Django,
                                PHP, Core Java and MySQL. Also conducted coding
                                workshops and knowledge-sharing sessions.
                            </p>
                        </div>
                        <span className="timeline-type">EXPERIENCE</span>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Education
