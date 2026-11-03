
import React from "react";
import { NavLink } from "react-router-dom";
import UserToken from "../../Services/UserToken/UserToken";
import UserContext from "../../Context/UserContext/UserContext";
import "./SignUp.css";

export default class SignUp extends React.Component {
    static contextType = UserContext;

    constructor(props) {
        super(props);

        this.state = {
            first_name: "",
            last_name: "",
            email: "",
            mobile_number: "",
            password: "",
            confirmPassword: "",
            showPassword: false,
            loading: false,
            error: ""
        };
    }

    componentDidMount() {
        if (UserToken.hasToken()) {
            this.props.history.replace("/user");
        }
    }

    handleInput = (event) => {
        const { name, value } = event.target;

        this.setState({
            [name]: value,
            error: ""
        });
    };

    togglePasswordVisibility = () => {
        this.setState((previousState) => ({
            showPassword: !previousState.showPassword
        }));
    };

    validateForm = () => {
        const {
            first_name,
            last_name,
            email,
            mobile_number,
            password,
            confirmPassword
        } = this.state;

        if (
            !first_name.trim() ||
            !last_name.trim() ||
            !email.trim() ||
            !mobile_number.trim() ||
            !password ||
            !confirmPassword
        ) {
            return "Please complete all required fields.";
        }

        if (password !== confirmPassword) {
            return "Your passwords do not match.";
        }

        return "";
    };

    handleSignUp = async (event) => {
        event.preventDefault();

        if (this.state.loading) {
            return;
        }

        const validationError = this.validateForm();

        if (validationError) {
            this.setState({
                error: validationError
            });

            return;
        }

        this.setState({
            loading: true,
            error: ""
        });

        const {
            first_name,
            last_name,
            email,
            mobile_number,
            password
        } = this.state;

        try {
            const response = await fetch(
                "https://vast-atoll-11346.herokuapp.com/api/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        first_name: first_name.trim(),
                        last_name: last_name.trim(),
                        email: email.trim(),
                        mobile_number: mobile_number.trim(),
                        password
                    })
                }
            );

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(
                    responseData.error ||
                    "Unable to create your account. Please try again."
                );
            }

            if (!responseData.token) {
                throw new Error(
                    "Your account was created, but no authentication token was returned."
                );
            }

            UserToken.saveToken(responseData.token);

            await this.context.refreshUserContext();

            this.props.history.replace("/user");
        } catch (error) {
            this.setState({
                loading: false,
                error: error.message || "Something went wrong. Please try again."
            });
        }
    };

    render() {
        const {
            first_name,
            last_name,
            email,
            mobile_number,
            password,
            confirmPassword,
            showPassword,
            loading,
            error
        } = this.state;

        return (
            <main id="signup-section">
                <div className="signup-container">
                    <div className="signup-card">
                        <div className="signup-header">
                            <span className="signup-eyebrow">
                                JAY'S CLEANING COMPANY
                            </span>

                            <h1 id="signup-title">
                                Create Your Account
                            </h1>

                            <p className="signup-description">
                                Join us to book professional home cleaning,
                                manage appointments, and enjoy a simpler
                                way to care for your home.
                            </p>
                        </div>

                        <form
                            id="signup-form"
                            onSubmit={this.handleSignUp}
                            aria-labelledby="signup-title"
                        >
                            <fieldset
                                id="signup-fieldset"
                                disabled={loading}
                            >
                                <legend className="signup-visually-hidden">
                                    Create an account
                                </legend>

                                <div className="signup-name-row">
                                    <div className="signup-form-group">
                                        <label htmlFor="signup-first-name">
                                            First Name
                                        </label>

                                        <input
                                            id="signup-first-name"
                                            type="text"
                                            name="first_name"
                                            placeholder="First name"
                                            autoComplete="given-name"
                                            value={first_name}
                                            onChange={this.handleInput}
                                            required
                                        />
                                    </div>

                                    <div className="signup-form-group">
                                        <label htmlFor="signup-last-name">
                                            Last Name
                                        </label>

                                        <input
                                            id="signup-last-name"
                                            type="text"
                                            name="last_name"
                                            placeholder="Last name"
                                            autoComplete="family-name"
                                            value={last_name}
                                            onChange={this.handleInput}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="signup-form-group">
                                    <label htmlFor="signup-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="signup-email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        value={email}
                                        onChange={this.handleInput}
                                        required
                                    />
                                </div>

                                <div className="signup-form-group">
                                    <label htmlFor="signup-mobile-number">
                                        Mobile Number
                                    </label>

                                    <input
                                        id="signup-mobile-number"
                                        type="tel"
                                        name="mobile_number"
                                        placeholder="Enter your mobile number"
                                        autoComplete="tel"
                                        value={mobile_number}
                                        onChange={this.handleInput}
                                        required
                                    />
                                </div>

                                <div className="signup-form-group">
                                    <label htmlFor="signup-password">
                                        Password
                                    </label>

                                    <div className="signup-password-wrapper">
                                        <input
                                            id="signup-password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Create a password"
                                            autoComplete="new-password"
                                            value={password}
                                            onChange={this.handleInput}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="signup-password-toggle"
                                            onClick={this.togglePasswordVisibility}
                                            aria-label={
                                                showPassword
                                                    ? "Hide passwords"
                                                    : "Show passwords"
                                            }
                                            aria-pressed={showPassword}
                                        >
                                            {showPassword ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                                <div className="signup-form-group">
                                    <label htmlFor="signup-confirm-password">
                                        Confirm Password
                                    </label>

                                    <input
                                        id="signup-confirm-password"
                                        type={showPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        autoComplete="new-password"
                                        value={confirmPassword}
                                        onChange={this.handleInput}
                                        aria-invalid={
                                            Boolean(error) &&
                                            error === "Your passwords do not match."
                                        }
                                        required
                                    />
                                </div>

                                {error && (
                                    <div
                                        className="signup-error"
                                        role="alert"
                                    >
                                        <span aria-hidden="true">!</span>
                                        <p>{error}</p>
                                    </div>
                                )}

                                <button
                                    id="signup-submit"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className="signup-spinner"
                                                aria-hidden="true"
                                            ></span>
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            Create Account
                                            <span aria-hidden="true">→</span>
                                        </>
                                    )}
                                </button>
                            </fieldset>
                        </form>

                        <div className="signup-login">
                            <p>Already have an account?</p>

                            <NavLink to="/login">
                                Log In
                            </NavLink>
                        </div>
                    </div>

                    <p className="signup-bottom-note">
                        A little more time for the things you love.
                    </p>
                </div>
            </main>
        );
    }
}
