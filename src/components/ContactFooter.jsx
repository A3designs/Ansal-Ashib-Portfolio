import { ArrowUpRight } from 'lucide-react'
import React from 'react'

function ContactFooter() {
    return (
        <div>
            <section className="contact section-wrap" id="contact">
                <div className="contact-panel">
                    <span className="eyebrow">HAVE ANY OPPERTUNITY OR PROJECT IN YOUR HANDS?</span>

                    <h2 className='white'>
                        Let's work<br />
                        <span>together.</span>
                    </h2>

                    <p>
                        Looking for a developer for your team? I'm open to job
                        opportunities, freelance projects and collaborations.
                        Feel free to get in touch!
                    </p>

                    <a
                        className="button button-primary"
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=ansalashib@gmail.com&su=Job%20Opportunity"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Contact Me <ArrowUpRight size={17} />
                    </a>

                    <div className="contact-stamp">
                        LET'S<br />CREATE<span>↗</span>
                    </div>
                </div>
            </section>

            <footer className="footer section-wrap">
                <a className="brand" href="#home"> <img src="/ansal-logo.png" alt="Ansal Portfolio" className="brand-logo" />
                </a>
                <span>© 2026 ANSAL ASHIB. BUILT WITH PASSION.</span>

                <a href="#home" className="back-top">
                    BACK TO TOP ↑
                </a>
            </footer>
        </div>
    )
}

export default ContactFooter
