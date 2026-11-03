
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHandSparkles } from "@fortawesome/free-solid-svg-icons";
import "./Footer.css";

export default class Footer extends React.Component {
    render() {
        const currentYear = new Date().getFullYear();

        return (
            <footer id="site-footer">
                <div className="footer-container">
                    <div className="footer-main">
                        <div className="footer-brand">
                            <Link
                                to="/"
                                className="footer-brand-link"
                                aria-label="Jay's Cleaning Company - Home"
                            >
                                <span
                                    className="footer-brand-icon"
                                    aria-hidden="true"
                                >
                                    <FontAwesomeIcon icon={faHandSparkles} />
                                </span>

                                <span className="footer-brand-name">
                                    Jay's Cleaning Company
                                </span>
                            </Link>

                            <p className="footer-brand-description">
                                Family-owned home cleaning professionals
                                dedicated to making your home feel fresh,
                                comfortable, and cared for.
                            </p>

                            <span className="footer-brand-tagline">
                                A CLEANER HOME. A HAPPIER LIFE.
                            </span>
                        </div>

                        <nav
                            className="footer-navigation"
                            aria-label="Footer navigation"
                        >
                            <h2>Explore</h2>

                            <ul>
                                <li>
                                    <Link to="/">Home</Link>
                                </li>

                                <li>
                                    <Link to="/about">About Us</Link>
                                </li>

                                <li>
                                    <Link to="/book">Book Online</Link>
                                </li>

                                <li>
                                    <Link to="/contact">Contact</Link>
                                </li>
                            </ul>
                        </nav>

                        <div className="footer-booking">
                            <h2>Ready for a Fresh Start?</h2>

                            <p>
                                Spend less time cleaning and more time
                                enjoying the moments that matter.
                            </p>

                            <Link
                                to="/book"
                                className="footer-booking-button"
                            >
                                Book a Cleaning
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>
                            <span className="copyright">&copy;</span>
                            {" "}{currentYear} Jay's Cleaning Company.
                            All rights reserved.
                        </p>

                        <p className="footer-bottom-note">
                            Family-Owned Since 2017
                        </p>
                    </div>
                </div>
            </footer>
        );
    }
}
