
import React from "react";
import "./About.css";

export default class About extends React.Component {
    render() {
        return (
            <main id="about-section">
                <div className="about-container">
                    <header className="about-hero">
                        <span className="about-eyebrow">
                            GET TO KNOW US
                        </span>

                        <h1 id="about-title">
                            A Cleaner Home.
                            <span> A Happier Life.</span>
                        </h1>

                        <p className="about-hero-description">
                            Thoughtful home cleaning, personalized to your
                            lifestyle, delivered by a family-owned company
                            that cares about the details.
                        </p>

                        <div className="about-hero-divider" aria-hidden="true">
                            <span></span>
                            <span>✦</span>
                            <span></span>
                        </div>
                    </header>

                    <section
                        className="about-story"
                        aria-labelledby="about-story-title"
                    >
                        <div className="about-story-heading">
                            <span className="about-section-label">
                                OUR STORY
                            </span>

                            <h2 id="about-story-title">
                                Cleaning Homes with Care
                                <span> Since 2017.</span>
                            </h2>
                        </div>

                        <div className="about-story-content">
                            <p className="about-story-lead">
                                Jay's Cleaning Company is a family-owned
                                business committed to keeping your home
                                squeaky clean.
                            </p>

                            <p>
                                We understand that after a long day at work,
                                a busy week, or a special celebration,
                                cleaning your home may be the last thing
                                you want to do.
                            </p>

                            <p>
                                That's why we offer cleaning services
                                designed around your budget, personal
                                preferences, and busy lifestyle, giving
                                you more time to focus on what matters most.
                            </p>

                            <p>
                                Our friendly cleaning professionals strive
                                to earn your trust and loyalty with every
                                visit by delivering attentive service
                                and working to exceed your expectations.
                            </p>
                        </div>
                    </section>

                    <section
                        className="about-values"
                        aria-labelledby="about-values-title"
                    >
                        <div className="about-values-heading">
                            <span className="about-section-label">
                                THE JAY'S DIFFERENCE
                            </span>

                            <h2 id="about-values-title">
                                Cleaning That Works for You
                            </h2>

                            <p>
                                We believe professional home cleaning
                                should feel simple, flexible, and personal.
                            </p>
                        </div>

                        <div className="about-values-grid">
                            <article className="about-value-card">
                                <span
                                    className="about-value-number"
                                    aria-hidden="true"
                                >
                                    01
                                </span>

                                <h3>Family-Owned Care</h3>

                                <p>
                                    We're a family-owned business that
                                    values personal service and treating
                                    every home with care and respect.
                                </p>
                            </article>

                            <article className="about-value-card">
                                <span
                                    className="about-value-number"
                                    aria-hidden="true"
                                >
                                    02
                                </span>

                                <h3>Personalized Cleaning</h3>

                                <p>
                                    Our services are designed around your
                                    cleaning preferences, schedule,
                                    and budget.
                                </p>
                            </article>

                            <article className="about-value-card">
                                <span
                                    className="about-value-number"
                                    aria-hidden="true"
                                >
                                    03
                                </span>

                                <h3>No Contracts Required</h3>

                                <p>
                                    Whether you need a one-time cleaning
                                    or a recurring cleaning plan, you
                                    never have to sign a contract.
                                </p>
                            </article>
                        </div>
                    </section>

                    <section
                        className="about-closing"
                        aria-labelledby="about-closing-title"
                    >
                        <div className="about-closing-content">
                            <span className="about-section-label">
                                OUR PROMISE
                            </span>

                            <h2 id="about-closing-title">
                                More Time for What Matters.
                            </h2>

                            <p>
                                Let us take care of the cleaning so you
                                can spend more time enjoying your home,
                                your family, and the moments that matter.
                            </p>

                            <a
                                href="/book"
                                className="about-book-button"
                            >
                                Book a Cleaning
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </section>
                </div>
            </main>
        );
    }
}
