
import React from "react";
import "./BookSteps.css";
import UserToken from "../../../Services/UserToken/UserToken";

export default class BookSteps extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            submitting: false,
            error: ""
        };

        this.isMountedFlag = false;
    }

    componentDidMount() {
        this.isMountedFlag = true;
    }

    componentWillUnmount() {
        this.isMountedFlag = false;
    }

    formatDate = (date) => {
        if (!date) {
            return "Not selected";
        }

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not selected";
        }

        return new Intl.DateTimeFormat("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }).format(parsedDate);
    };

    getBookingPayload = () => {
        return {
            ...this.props.info,
            ...this.props.contactInfo
        };
    };

    handleSubmit = async (event) => {
        event.preventDefault();

        if (this.state.submitting) {
            return;
        }

        const isAuthenticated = UserToken.hasToken();

        const endpoint = isAuthenticated
            ? "https://vast-atoll-11346.herokuapp.com/api/bookings"
            : "https://vast-atoll-11346.herokuapp.com/api/bookings/guest";

        const headers = {
            "content-type": "application/json"
        };

        if (isAuthenticated) {
            headers.authorization = `bearer ${UserToken.getToken()}`;
        }

        this.setState({
            submitting: true,
            error: ""
        });

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers,
                body: JSON.stringify(this.getBookingPayload())
            });

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(
                    responseData.error ||
                    responseData.message ||
                    "We couldn't complete your booking. Please try again."
                );
            }

            if (!responseData.createdBookings) {
                throw new Error(
                    "The server did not return the booking confirmation."
                );
            }

            if (!this.isMountedFlag) {
                return;
            }

            this.setState({
                submitting: false,
                error: ""
            });

            if (isAuthenticated) {
                this.props.isSuccessful(responseData.createdBookings);
            } else {
                this.props.isGuestSuccessful(responseData.createdBookings);
            }
        } catch (error) {
            if (!this.isMountedFlag) {
                return;
            }

            this.setState({
                submitting: false,
                error: error.message ||
                    "Something went wrong. Please try again."
            });
        }
    };

    render() {
        const {
            info,
            contactInfo,
            chooseData,
            confirmInfo,
            handleNextStep
        } = this.props;

        const {
            submitting,
            error
        } = this.state;

        const isReviewStep = !chooseData && !confirmInfo;

        if (!isReviewStep) {
            return null;
        }

        return (
            <section
                id="book-steps-section"
                aria-labelledby="book-review-title"
            >
                <header className="book-review-header">
                    <span className="book-review-eyebrow">
                        STEP 03
                    </span>

                    <h2 id="book-review-title">
                        Review Your Booking
                    </h2>

                    <p>
                        Please review your appointment and contact
                        information before submitting your request.
                    </p>
                </header>

                <div className="book-review-layout">
                    <section
                        className="book-review-card"
                        aria-labelledby="book-review-appointment-title"
                    >
                        <h3 id="book-review-appointment-title">
                            Appointment Details
                        </h3>

                        <dl className="book-review-details">
                            <div className="book-review-detail">
                                <dt>Preferred Date</dt>

                                <dd>
                                    {this.formatDate(info.date)}
                                </dd>
                            </div>

                            <div className="book-review-detail">
                                <dt>Preferred Time</dt>

                                <dd>
                                    {info.time || "Not selected"}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section
                        className="book-review-card"
                        aria-labelledby="book-review-contact-title"
                    >
                        <h3 id="book-review-contact-title">
                            Contact Information
                        </h3>

                        <dl className="book-review-details">
                            <div className="book-review-detail">
                                <dt>Full Name</dt>

                                <dd>
                                    {contactInfo.name || "Not provided"}
                                </dd>
                            </div>

                            <div className="book-review-detail">
                                <dt>Email Address</dt>

                                <dd>
                                    {contactInfo.email || "Not provided"}
                                </dd>
                            </div>

                            <div className="book-review-detail">
                                <dt>Mobile Number</dt>

                                <dd>
                                    {contactInfo.mobile_number || "Not provided"}
                                </dd>
                            </div>
                        </dl>
                    </section>
                </div>

                <section
                    className="book-review-message"
                    aria-labelledby="book-review-message-title"
                >
                    <h3 id="book-review-message-title">
                        Your Cleaning Request
                    </h3>

                    <p>
                        {contactInfo.message || "No additional details provided."}
                    </p>
                </section>

                {error && (
                    <div
                        className="book-review-error"
                        role="alert"
                    >
                        {error}
                    </div>
                )}

                <div className="book-review-actions">
                    <button
                        type="button"
                        className="book-review-back-btn"
                        onClick={handleNextStep}
                        disabled={submitting}
                    >
                        <span aria-hidden="true">←</span>
                        Back to Details
                    </button>

                    <button
                        type="button"
                        className="book-review-submit-btn"
                        onClick={this.handleSubmit}
                        disabled={submitting}
                    >
                        {submitting ? (
                            <>
                                <span
                                    className="book-review-spinner"
                                    aria-hidden="true"
                                />
                                Submitting...
                            </>
                        ) : (
                            <>
                                Submit Booking
                                <span aria-hidden="true">→</span>
                            </>
                        )}
                    </button>
                </div>

                <p className="book-review-footer-note">
                    Your booking request will be sent to
                    Jay's Cleaning Company.
                </p>
            </section>
        );
    }
}
