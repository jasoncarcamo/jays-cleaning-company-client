
import React from "react";
import { NavLink } from "react-router-dom";
import UserToken from "../../Services/UserToken/UserToken";
import UserContext from "../../Context/UserContext/UserContext";
import "./LogIn.css";

export default class LogIn extends React.Component {
    static contextType = UserContext;

    constructor(props) {
        super(props);

        this.state = {
            email: "",
            password: "",
            loading: false,
            error: "",
            showPassword: false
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

    handleLogIn = async (event) => {
        event.preventDefault();

        if (this.state.loading) {
            return;
        }

        const email = this.state.email.trim();
        const password = this.state.password;

        if (!email || !password) {
            this.setState({
                error: "Please enter your email address and password."
            });

            return;
        }

        this.setState({
            loading: true,
            error: ""
        });

        try {
            const response = await fetch(
                "https://vast-atoll-11346.herokuapp.com/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(
                    responseData.error ||
                    "Unable to log in. Please check your credentials."
                );
            }

            if (!responseData.token) {
                throw new Error("The server did not return an authentication token.");
            }

            UserToken.saveToken(responseData.token);

            await this.context.refreshUserContext();

            this.setState({
                email: "",
                password: "",
                loading: false,
                error: ""
            });

            this.props.history.replace("/user/my-bookings");
        } catch (error) {
            this.setState({
                loading: false,
                error: error.message || "Something went wrong. Please try again."
            });
        }
    };

    render() {
        const {
            email,
            password,
            loading,
            error,
            showPassword
        } = this.state;

        return (
            <main id="login-section">
                <div className="login-container">
                    <div className="login-card">
                        <div className="login-header">
                            <span className="login-eyebrow">
                                JAY'S CLEANING COMPANY
                            </span>

                            <h1 id="login-title">
                                Welcome Back
                            </h1>

                            <p className="login-description">
                                Log in to manage your cleaning appointments,
                                view your bookings, and stay connected with us.
                            </p>
                        </div>

                        <form
                            id="login-form"
                            onSubmit={this.handleLogIn}
                            aria-labelledby="login-title"
                        >
                            <fieldset
                                id="login-fieldset"
                                disabled={loading}
                            >
                                <legend className="login-visually-hidden">
                                    Account login
                                </legend>

                                <div className="login-form-group">
                                    <label htmlFor="login-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="login-email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        value={email}
                                        onChange={this.handleInput}
                                        required
                                    />
                                </div>

                                <div className="login-form-group">
                                    <label htmlFor="login-password">
                                        Password
                                    </label>

                                    <div className="login-password-wrapper">
                                        <input
                                            id="login-password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            value={password}
                                            onChange={this.handleInput}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="login-password-toggle"
                                            onClick={this.togglePasswordVisibility}
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            aria-pressed={showPassword}
                                        >
                                            {showPassword ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                                {error && (
                                    <div
                                        className="login-error"
                                        role="alert"
                                    >
                                        <span aria-hidden="true">!</span>
                                        <p>{error}</p>
                                    </div>
                                )}

                                <button
                                    id="login-submit"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className="login-spinner"
                                                aria-hidden="true"
                                            ></span>
                                            Signing In...
                                        </>
                                    ) : (
                                        <>
                                            Log In
                                            <span aria-hidden="true">→</span>
                                        </>
                                    )}
                                </button>
                            </fieldset>
                        </form>

                        <div className="login-signup">
                            <p>
                                New to Jay's Cleaning Company?
                            </p>

                            <NavLink to="/signup">
                                Create an Account
                            </NavLink>
                        </div>
                    </div>

                    <p className="login-bottom-note">
                        A cleaner home starts with a little care.
                    </p>
                </div>
            </main>
        );
    }
}
