
import React from "react";
import "./ConfirmInfo.css";

export default class ConfirmInfo extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            name: "",
            email: "",
            mobile_number: "",
            message: "",
            errors: {}
        };
    }

    handleInput = (event) => {
        const { name, value } = event.target;

        this.setState((previousState) => ({
            [name]: value,
            errors: {
                ...previousState.errors,
                [name]: ""
            }
        }), () => {
            this.props.setContactInfo({
                name: this.state.name,
                email: this.state.email,
                mobile_number: this.state.mobile_number,
                message: this.state.message
            });
        });
    };

    validateForm = () => {
        const {
            name,
            email,
            mobile_number,
            message
        } = this.state;

        const errors = {};

        if (!name.trim()) {
            errors.name = "Please enter your full name.";
        }

        if (!email.trim()) {
            errors.email = "Please enter your email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            errors.email = "Please enter a valid email address.";
        }

        const phoneDigits = mobile_number.replace(/\D/g, "");

        if (!mobile_number.trim()) {
            errors.mobile_number = "Please enter your mobile number.";
        } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            errors.mobile_number = "Please enter a valid mobile number.";
        }

        if (!message.trim()) {
            errors.message = "Please describe the cleaning service you need.";
        }

        this.setState({
            errors
        });

        return Object.keys(errors).length === 0;
    };

    goNext = (event) => {
        event.preventDefault();

        if (!this.validateForm()) {
            return;
        }

        const {
            name,
            email,
            mobile_number,
            message
        } = this.state;

        this.props.setContactInfo({
            name: name.trim(),
            email: email.trim(),
            mobile_number: mobile_number.trim(),
            message: message.trim()
        });

        this.props.finalStep();
    };

    render() {
        const {
            name,
            email,
            mobile_number,
            message,
            errors
        } = this.state;

        return (
            <section
                id="confirm-info-section"
                aria-labelledby="confirm-info-title"
            >
                <header className="confirm-info-header">
                    <span className="confirm-info-eyebrow">
                        STEP 02
                    </span>

                    <h2 id="confirm-info-title">
                        Your Contact Information
                    </h2>

                    <p>
                        Tell us a little about yourself and the
                        cleaning service you're looking for.
                    </p>
                </header>

                <form
                    id="confirm-info-form"
                    onSubmit={this.goNext}
                    noValidate
                >
                    <fieldset id="confirm-info-fieldset">
                        <legend className="confirm-info-legend">
                            Contact details
                        </legend>

                        <div className="confirm-info-form-grid">
                            <div className="confirm-info-field">
                                <label htmlFor="confirm-info-name">
                                    Full Name
                                    <span aria-hidden="true"> *</span>
                                </label>

                                <input
                                    type="text"
                                    id="confirm-info-name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                    value={name}
                                    onChange={this.handleInput}
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={
                                        errors.name
                                            ? "confirm-info-name-error"
                                            : undefined
                                    }
                                />

                                {errors.name && (
                                    <span
                                        id="confirm-info-name-error"
                                        className="confirm-info-error"
                                        role="alert"
                                    >
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            <div className="confirm-info-field">
                                <label htmlFor="confirm-info-email">
                                    Email Address
                                    <span aria-hidden="true"> *</span>
                                </label>

                                <input
                                    type="email"
                                    id="confirm-info-email"
                                    name="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={this.handleInput}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={
                                        errors.email
                                            ? "confirm-info-email-error"
                                            : undefined
                                    }
                                />

                                {errors.email && (
                                    <span
                                        id="confirm-info-email-error"
                                        className="confirm-info-error"
                                        role="alert"
                                    >
                                        {errors.email}
                                    </span>
                                )}
                            </div>

                            <div className="confirm-info-field confirm-info-field--full">
                                <label htmlFor="confirm-info-mobile-number">
                                    Mobile Number
                                    <span aria-hidden="true"> *</span>
                                </label>

                                <input
                                    type="tel"
                                    id="confirm-info-mobile-number"
                                    name="mobile_number"
                                    placeholder="(555) 123-4567"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    required
                                    value={mobile_number}
                                    onChange={this.handleInput}
                                    aria-invalid={Boolean(errors.mobile_number)}
                                    aria-describedby={
                                        errors.mobile_number
                                            ? "confirm-info-mobile-error"
                                            : undefined
                                    }
                                />

                                {errors.mobile_number && (
                                    <span
                                        id="confirm-info-mobile-error"
                                        className="confirm-info-error"
                                        role="alert"
                                    >
                                        {errors.mobile_number}
                                    </span>
                                )}
                            </div>

                            <div className="confirm-info-field confirm-info-field--full">
                                <label htmlFor="confirm-info-message">
                                    Tell Us About Your Cleaning Needs
                                    <span aria-hidden="true"> *</span>
                                </label>

                                <textarea
                                    id="confirm-info-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Tell us about your home, the areas you'd like cleaned, and any special requests..."
                                    required
                                    value={message}
                                    onChange={this.handleInput}
                                    aria-invalid={Boolean(errors.message)}
                                    aria-describedby={
                                        errors.message
                                            ? "confirm-info-message-error"
                                            : undefined
                                    }
                                />

                                {errors.message && (
                                    <span
                                        id="confirm-info-message-error"
                                        className="confirm-info-error"
                                        role="alert"
                                    >
                                        {errors.message}
                                    </span>
                                )}

                                <span className="confirm-info-field-hint">
                                    Include any details that will help us
                                    understand your cleaning request.
                                </span>
                            </div>
                        </div>
                    </fieldset>

                    <div className="confirm-info-actions">
                        <button
                            type="button"
                            className="confirm-info-back-btn"
                            onClick={this.props.handleBackStep}
                        >
                            <span aria-hidden="true">←</span>
                            Back
                        </button>

                        <button
                            type="submit"
                            className="confirm-info-next-btn"
                        >
                            Review Booking
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </form>
            </section>
        );
    }
}
