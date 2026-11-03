
import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

import Pillows from "../../assets/images/pillows.jpg";
import Room from "../../assets/images/room.jpg";
import Office from "../../assets/images/office.jpg";
import LivingRoom from "../../assets/images/living-room.jpg";

import Kitchen from "../../assets/images/kitchen.jpg";
import RedLivingRoom from "../../assets/images/red-living-room.jpg";
import Hallway from "../../assets/images/hallway.jpg";
import BlueLivingRoom from "../../assets/images/blue-living-room.jpg";
import BlackLivingRoom from "../../assets/images/black-living-room.jpg";
import GreenLivingRoom from "../../assets/images/green-living-room.jpg";
import WhiteLivingRoom from "../../assets/images/white-living-room.jpg";

import SixthSection from "./SixthSection/SixthSection";

export default class LandingPage extends React.Component {
    constructor(props) {
        super(props);

        this.services = [
            {
                title: "Residential Cleaning",
                description: "Personalized cleaning to keep your home fresh, comfortable, and welcoming.",
                image: Room,
                alt: "Clean and comfortable residential room"
            },
            {
                title: "Commercial Cleaning",
                description: "Professional cleaning services for offices and commercial spaces.",
                image: Office,
                alt: "Clean and organized office workspace"
            },
            {
                title: "Customized Cleaning",
                description: "Flexible cleaning solutions tailored to your specific needs and preferences.",
                image: LivingRoom,
                alt: "Bright and comfortable living room"
            }
        ];

        this.galleryImages = [
            {
                src: Kitchen,
                alt: "Clean and organized kitchen"
            },
            {
                src: BlueLivingRoom,
                alt: "Living room with blue interior decor"
            },
            {
                src: WhiteLivingRoom,
                alt: "Bright living room with white furnishings"
            },
            {
                src: RedLivingRoom,
                alt: "Living room with red interior decor"
            },
            {
                src: Hallway,
                alt: "Clean residential hallway"
            },
            {
                src: BlackLivingRoom,
                alt: "Living room with dark furnishings"
            },
            {
                src: GreenLivingRoom,
                alt: "Living room with green interior decor"
            }
        ];
    }

    renderHero = () => {
        return (
            <section
                id="first-section"
                className="landing-hero"
                aria-labelledby="landing-hero-title"
            >
                <div className="landing-container landing-hero-layout">
                    <div className="landing-hero-content">
                        <span className="landing-eyebrow">
                            WELCOME TO JAY'S CLEANING COMPANY
                        </span>

                        <h1 id="landing-hero-title">
                            Tidy Space.
                            <span>Happy Mind.</span>
                        </h1>

                        <p className="landing-hero-tagline">
                            Let Us Work While You Unwind.
                        </p>

                        <p className="landing-hero-description">
                            Come home to a space that feels fresh,
                            comfortable, and beautifully cared for.
                            We make cleaning easier so you can focus
                            on what matters most.
                        </p>

                        <div className="landing-hero-actions">
                            <Link
                                to="/book"
                                className="landing-button landing-button--dark"
                            >
                                Book a Cleaning
                                <span aria-hidden="true">→</span>
                            </Link>

                            <Link
                                to="/about"
                                className="landing-button landing-button--outline"
                            >
                                Learn About Us
                            </Link>
                        </div>

                        <p className="landing-hero-note">
                            Family-Owned Since 2017
                        </p>
                    </div>

                    <div className="landing-hero-visual">
                        <div className="landing-hero-image-frame">
                            <img
                                src={Pillows}
                                alt="Comfortable pillows in a welcoming home"
                                className="landing-hero-image"
                            />
                        </div>

                        <div className="landing-hero-image-caption">
                            <span
                                className="landing-caption-symbol"
                                aria-hidden="true"
                            >
                                ✦
                            </span>

                            <span>
                                A fresh home feels better.
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        );
    };

    renderMindset = () => {
        return (
            <section
                id="second-section"
                className="landing-mindset"
                aria-labelledby="landing-mindset-title"
            >
                <div className="landing-container">
                    <div className="landing-mindset-layout">
                        <div className="landing-mindset-intro">
                            <span className="landing-eyebrow">
                                OUR MINDSET
                            </span>

                            <h2 id="landing-mindset-title">
                                Treat Yourself to a
                                <span> Clean, Healthy Home.</span>
                            </h2>

                            <div
                                className="landing-accent-line"
                                aria-hidden="true"
                            />
                        </div>

                        <div className="landing-mindset-content">
                            <p>
                                We know that after a long day at work
                                or a special gathering, cleaning your
                                home is often the last thing on your
                                mind.
                            </p>

                            <p>
                                That's why we offer cleaning services
                                that work with your budget, preferences,
                                and busy lifestyle. Our friendly
                                professionals strive to exceed your
                                expectations with every visit.
                            </p>

                            <p>
                                Whether you need a one-time cleaning
                                or ongoing care, we offer flexible
                                options without requiring a contract.
                            </p>

                            <Link
                                to="/contact"
                                className="landing-text-link"
                            >
                                Get in Touch
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>

                    <div className="landing-benefits">
                        <article className="landing-benefit">
                            <span
                                className="landing-benefit-number"
                                aria-hidden="true"
                            >
                                01
                            </span>

                            <h3>Flexible Scheduling</h3>

                            <p>
                                Weekly, biweekly, monthly, and
                                occasional cleaning options.
                            </p>
                        </article>

                        <article className="landing-benefit">
                            <span
                                className="landing-benefit-number"
                                aria-hidden="true"
                            >
                                02
                            </span>

                            <h3>Personalized Service</h3>

                            <p>
                                Cleaning tailored to your home,
                                preferences, and routine.
                            </p>
                        </article>

                        <article className="landing-benefit">
                            <span
                                className="landing-benefit-number"
                                aria-hidden="true"
                            >
                                03
                            </span>

                            <h3>No Contracts</h3>

                            <p>
                                Choose the cleaning schedule that
                                works best for you.
                            </p>
                        </article>
                    </div>
                </div>
            </section>
        );
    };

    renderServices = () => {
        return (
            <section
                id="third-section"
                className="landing-services"
                aria-labelledby="landing-services-title"
            >
                <div className="landing-container">
                    <header className="landing-services-header">
                        <span className="landing-eyebrow">
                            WHAT WE OFFER
                        </span>

                        <h2 id="landing-services-title">
                            Our Cleaning <span>Services.</span>
                        </h2>

                        <p>
                            From everyday home cleaning to specialized
                            requests, discover services designed around
                            your needs.
                        </p>
                    </header>

                    <div className="landing-services-grid">
                        {this.services.map((service) => (
                            <article
                                className="landing-service-card"
                                key={service.title}
                            >
                                <div className="landing-service-image">
                                    <img
                                        src={service.image}
                                        alt={service.alt}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>

                                <div className="landing-service-content">
                                    <h3>{service.title}</h3>

                                    <p>{service.description}</p>

                                    <Link
                                        to="/book"
                                        className="landing-service-link"
                                    >
                                        Request a Quote
                                        <span aria-hidden="true">→</span>
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="landing-services-footer">
                        <p>
                            Not sure which cleaning option is right
                            for you?
                        </p>

                        <Link
                            to="/contact"
                            className="landing-text-link"
                        >
                            Contact Our Team
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </section>
        );
    };

    renderGallery = () => {
        return (
            <section
                id="fourth-section"
                className="landing-gallery"
                aria-labelledby="landing-gallery-title"
            >
                <div className="landing-container">
                    <header className="landing-gallery-header">
                        <div>
                            <span className="landing-eyebrow">
                                OUR GALLERY
                            </span>

                            <h2 id="landing-gallery-title">
                                Beautiful Spaces.
                                <span> Fresh Perspectives.</span>
                            </h2>
                        </div>

                        <p>
                            Explore a collection of inviting home
                            interiors and spaces.
                        </p>
                    </header>

                    <div className="landing-gallery-grid">
                        {this.galleryImages.map((image, index) => (
                            <figure
                                className={
                                    index === 0
                                        ? "landing-gallery-item landing-gallery-item--featured"
                                        : "landing-gallery-item"
                                }
                                key={image.alt}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>
                        ))}
                    </div>
                </div>
            </section>
        );
    };

    renderClosingCTA = () => {
        return (
            <section
                className="landing-closing"
                aria-labelledby="landing-closing-title"
            >
                <div className="landing-container landing-closing-content">
                    <span className="landing-eyebrow">
                        LET US TAKE CARE OF THE CLEANING
                    </span>

                    <h2 id="landing-closing-title">
                        More Time for the
                        <span> Things You Love.</span>
                    </h2>

                    <p>
                        Make room for the moments that matter.
                        Your next cleaning starts here.
                    </p>

                    <Link
                        to="/book"
                        className="landing-button landing-button--pink"
                    >
                        Schedule Your Cleaning
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </section>
        );
    };

    render() {
        return (
            <main id="landing-page">
                {this.renderHero()}

                {this.renderMindset()}

                {this.renderServices()}

                {this.renderGallery()}

                <SixthSection history={this.props.history} />

                {this.renderClosingCTA()}
            </main>
        );
    }
}
