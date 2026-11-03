
import React from "react";
import "./Book.css";
import BookSteps from "./BookSteps/BooksSteps";
import ChooseDate from "./ChooseDate/ChooseDate";
import ConfirmInfo from "./ConfirmInfo/ConfirmInfo";
import BookedSuccess from "./BookedSuccess/BookedSuccess";
import UserBookingsContext from "../../Context/UserBookingsContext/UserBookingsContext";

export default class Book extends React.Component {
    static contextType = UserBookingsContext;

    constructor(props) {
        super(props);

        this.state = {
            info: {
                date: new Date(),
                time: ""
            },
            contactInfo: {
                name: "",
                email: "",
                mobile_number: "",
                message: ""
            },
            chooseDate: true,
            confirmInfo: false,
            success: false
        };
    }

    setInfo = (info) => {
        this.setState({
            info
        });
    };

    setContactInfo = (contactInfo) => {
        this.setState({
            contactInfo
        });
    };

    handleNextStep = () => {
        this.setState({
            chooseDate: false,
            confirmInfo: true
        });
    };

    handleBackStep = () => {
        this.setState({
            chooseDate: true,
            confirmInfo: false
        });
    };

    finalStep = () => {
        this.setState({
            chooseDate: false,
            confirmInfo: false
        });
    };

    resetInfo = () => {
        this.setState({
            info: {
                date: new Date(),
                time: ""
            },
            contactInfo: {
                name: "",
                email: "",
                mobile_number: "",
                message: ""
            },
            chooseDate: true,
            confirmInfo: false,
            success: false
        });
    };

    isSuccessful = (newBooking) => {
        this.context.completeBooking(newBooking);

        this.setState({
            chooseDate: false,
            confirmInfo: false,
            success: true
        });
    };

    isGuestSuccessful = (newBooking) => {
        this.setState({
            chooseDate: false,
            confirmInfo: false,
            success: true
        });
    };

    handleDone = () => {
        this.resetInfo();
    };

    renderProgress = () => {
        const {
            chooseDate,
            confirmInfo,
            success
        } = this.state;

        const currentStep = success
            ? 3
            : chooseDate
                ? 1
                : confirmInfo
                    ? 2
                    : 3;

        const steps = [
            {
                number: 1,
                label: "Choose Date"
            },
            {
                number: 2,
                label: "Your Details"
            },
            {
                number: 3,
                label: "Confirmation"
            }
        ];

        return (
            <nav
                className="book-progress"
                aria-label="Booking progress"
            >
                <ol className="book-progress-list">
                    {steps.map((step) => {
                        const completed = currentStep > step.number;
                        const active = currentStep === step.number;

                        const className = [
                            "book-progress-item",
                            active ? "book-progress-item--active" : "",
                            completed ? "book-progress-item--completed" : ""
                        ].filter(Boolean).join(" ");

                        return (
                            <li
                                key={step.number}
                                className={className}
                                aria-current={active ? "step" : undefined}
                            >
                                <span
                                    className="book-progress-number"
                                    aria-hidden="true"
                                >
                                    {completed ? "✓" : step.number}
                                </span>

                                <span className="book-progress-label">
                                    {step.label}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </nav>
        );
    };

    render() {
        const {
            info,
            contactInfo,
            chooseDate,
            confirmInfo,
            success
        } = this.state;

        return (
            <main id="book-section">
                <div className="book-page-container">
                    <header className="book-page-header">
                        <span className="book-page-eyebrow">
                            JAY'S CLEANING COMPANY
                        </span>

                        <h1 id="book-page-title">
                            Book Your <span>Cleaning</span>
                        </h1>

                        <p>
                            A fresh, comfortable home is just a few
                            simple steps away. Choose your preferred
                            date and let us take care of the rest.
                        </p>
                    </header>

                    <div className="book-progress-container">
                        {this.renderProgress()}
                    </div>

                    <div className="book-content">
                        {success ? (
                            <div className="book-success-panel">
                                <BookedSuccess
                                    handleDone={this.handleDone}
                                />
                            </div>
                        ) : (
                            <>
                                {chooseDate && (
                                    <div className="book-step-panel">
                                        <ChooseDate
                                            setInfo={this.setInfo}
                                            chooseData={chooseDate}
                                            confirmInfo={confirmInfo}
                                            handleNextStep={this.handleNextStep}
                                            handleBackStep={this.handleBackStep}
                                        />
                                    </div>
                                )}

                                {confirmInfo && (
                                    <div className="book-step-panel">
                                        <ConfirmInfo
                                            chooseData={chooseDate}
                                            setContactInfo={this.setContactInfo}
                                            confirmInfo={confirmInfo}
                                            handleNextStep={this.handleNextStep}
                                            handleBackStep={this.handleBackStep}
                                            finalStep={this.finalStep}
                                        />
                                    </div>
                                )}

                                <div className="book-summary-panel">
                                    <BookSteps
                                        info={info}
                                        contactInfo={contactInfo}
                                        chooseData={chooseDate}
                                        confirmInfo={confirmInfo}
                                        handleNextStep={this.handleNextStep}
                                        handleBackStep={this.handleBackStep}
                                        resetInfo={this.resetInfo}
                                        isSuccessful={this.isSuccessful}
                                        isGuestSuccessful={this.isGuestSuccessful}
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <p className="book-page-note">
                        Thoughtful cleaning, personalized for your home.
                    </p>
                </div>
            </main>
        );
    }
}
