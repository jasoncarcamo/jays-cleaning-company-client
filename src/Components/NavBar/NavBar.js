
import React from "react";
import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHandSparkles,
    faUser,
    faChevronDown
} from "@fortawesome/free-solid-svg-icons";
import {
    faFacebookF,
    faInstagram
} from "@fortawesome/free-brands-svg-icons";

import UserToken from "../../Services/UserToken/UserToken";
import UserContext from "../../Context/UserContext/UserContext";

import "./NavBar.css";

export default class NavBar extends React.Component {
    static contextType = UserContext;

    constructor(props) {
        super(props);

        this.state = {
            mobileMenuOpen: false,
            accountMenuOpen: false,
            headerVisible: true,
            isScrolled: false
        };

        this.previousScrollY = 0;
    }

    componentDidMount() {
        this.previousScrollY = window.scrollY;

        window.addEventListener("scroll", this.handleScroll, {
            passive: true
        });

        window.addEventListener("resize", this.handleResize);
        document.addEventListener("keydown", this.handleKeyDown);
        document.addEventListener("pointerdown", this.handleOutsideClick);
    }

    componentWillUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
        window.removeEventListener("resize", this.handleResize);
        document.removeEventListener("keydown", this.handleKeyDown);
        document.removeEventListener("pointerdown", this.handleOutsideClick);
    }

    handleScroll = () => {
        const currentScrollY = Math.max(0, window.scrollY);
        const scrollingUp = currentScrollY < this.previousScrollY;

        this.setState((previousState) => ({
            isScrolled: currentScrollY > 20,
            headerVisible:
                previousState.mobileMenuOpen ||
                previousState.accountMenuOpen ||
                currentScrollY < 100 ||
                scrollingUp
        }));

        this.previousScrollY = currentScrollY;
    };

    handleResize = () => {
        if (window.innerWidth > 770) {
            this.setState({
                mobileMenuOpen: false
            });
        }
    };

    handleKeyDown = (event) => {
        if (event.key === "Escape") {
            this.closeMenus();
        }
    };

    handleOutsideClick = (event) => {
        if (
            this.navRef &&
            !this.navRef.contains(event.target)
        ) {
            this.closeMenus();
        }
    };

    toggleMobileMenu = () => {
        this.setState((previousState) => ({
            mobileMenuOpen: !previousState.mobileMenuOpen,
            accountMenuOpen: false,
            headerVisible: true
        }));
    };

    toggleAccountMenu = () => {
        this.setState((previousState) => ({
            accountMenuOpen: !previousState.accountMenuOpen,
            headerVisible: true
        }));
    };

    closeMenus = () => {
        this.setState({
            mobileMenuOpen: false,
            accountMenuOpen: false
        });
    };

    handleLogoff = async () => {
        UserToken.deleteToken();

        try {
            await this.context.refreshUserContext();

            this.closeMenus();
            this.props.history.push("/");
        } catch (error) {
            console.error("Unable to refresh user context:", error);
        }
    };

    renderAccountLinks = () => {
        if (UserToken.hasToken()) {
            return (
                <>
                    <li>
                        <NavLink
                            to="/user"
                            onClick={this.closeMenus}
                        >
                            My Account
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/user/my-bookings"
                            onClick={this.closeMenus}
                        >
                            My Bookings
                        </NavLink>
                    </li>

                    <li className="nav-account-divider">
                        <button
                            type="button"
                            onClick={this.handleLogoff}
                        >
                            Log Out
                        </button>
                    </li>
                </>
            );
        }

        return (
            <>
                <li>
                    <NavLink
                        to="/login"
                        onClick={this.closeMenus}
                    >
                        Log In
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/signup"
                        onClick={this.closeMenus}
                    >
                        Create Account
                    </NavLink>
                </li>
            </>
        );
    };

    render() {
        const {
            mobileMenuOpen,
            accountMenuOpen,
            headerVisible,
            isScrolled
        } = this.state;

        const headerClasses = [
            "site-header",
            isScrolled ? "site-header--scrolled" : "",
            headerVisible ? "" : "site-header--hidden"
        ].filter(Boolean).join(" ");

        return (
            <header className={headerClasses}>
                <nav
                    id="nav-bar"
                    ref={(element) => {
                        this.navRef = element;
                    }}
                    aria-label="Main navigation"
                >
                    <Link
                        to="/"
                        id="brand-container"
                        onClick={this.closeMenus}
                        aria-label="Jay's Cleaning Company - Home"
                    >
                        <span id="nav-bar-icon" aria-hidden="true">
                            <FontAwesomeIcon icon={faHandSparkles} />
                        </span>

                        <span id="nav-bar-header">
                            <span className="nav-brand-name">
                                Jay's Cleaning Company
                            </span>

                            <span className="nav-brand-tagline">
                                HOME CLEANING PROFESSIONALS
                            </span>
                        </span>
                    </Link>

                    <button
                        id="nav-burger"
                        className={
                            `nav-menu-toggle ${mobileMenuOpen ? "is-active" : ""}`
                        }
                        type="button"
                        onClick={this.toggleMobileMenu}
                        aria-label={
                            mobileMenuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={mobileMenuOpen}
                        aria-controls="nav-bar-second-sect"
                    >
                        <span className="nav-menu-toggle-lines" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                    </button>

                    <div
                        id="nav-bar-second-sect"
                        className={
                            mobileMenuOpen
                                ? "nav-bar-second-sect--open"
                                : ""
                        }
                    >
                        <div className="nav-bar-main-content">
                            <ul id="nav-links">
                                <li>
                                    <NavLink
                                        exact
                                        to="/"
                                        activeClassName="nav-link--active"
                                        onClick={this.closeMenus}
                                    >
                                        Home
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/book"
                                        activeClassName="nav-link--active"
                                        onClick={this.closeMenus}
                                    >
                                        Book Online
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/about"
                                        activeClassName="nav-link--active"
                                        onClick={this.closeMenus}
                                    >
                                        About Us
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/contact"
                                        activeClassName="nav-link--active"
                                        onClick={this.closeMenus}
                                    >
                                        Contact
                                    </NavLink>
                                </li>
                            </ul>

                            <div id="nav-bar-account">
                                <button
                                    id="nav-bar-user-icon"
                                    type="button"
                                    onClick={this.toggleAccountMenu}
                                    aria-label="Account options"
                                    aria-expanded={accountMenuOpen}
                                    aria-controls="nav-bar-account-options"
                                >
                                    <span className="nav-user-avatar">
                                        <FontAwesomeIcon icon={faUser} />
                                    </span>

                                    <span className="nav-account-label">
                                        Account
                                    </span>

                                    <FontAwesomeIcon
                                        icon={faChevronDown}
                                        className={
                                            `nav-account-chevron ${accountMenuOpen ? "is-active" : ""}`
                                        }
                                    />
                                </button>

                                <div
                                    id="nav-bar-account-options"
                                    className={
                                        accountMenuOpen
                                            ? "nav-account-options--open"
                                            : ""
                                    }
                                    hidden={!accountMenuOpen}
                                >
                                    <ul>
                                        {this.renderAccountLinks()}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="nav-social-footer">
                            <span>CONNECT WITH US</span>

                            <ul id="social-bar">
                                <li>
                                    <a
                                        href="https://facebook.com/Jay'scleaningcompany"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Visit our Facebook page"
                                    >
                                        <FontAwesomeIcon icon={faFacebookF} />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        );
    }
}
