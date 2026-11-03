
import React from "react";
import Calendar from "react-calendar";
import TimePicker from "react-time-picker";
import "react-calendar/dist/Calendar.css";
import "react-time-picker/dist/TimePicker.css";
import "./ChooseDate.css";

export default class ChooseDate extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            date: this.getTomorrow(),
            time: "",
            validTime: "",
            error: ""
        };
    }

    componentDidMount() {
        this.props.setInfo({
            date: this.state.date,
            time: this.state.time
        });
    }

    getTomorrow = () => {
        const tomorrow = new Date();

        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        return tomorrow;
    };

    handleDate = (date) => {
        if (!(date instanceof Date)) {
            return;
        }

        this.setState({
            date,
            error: ""
        }, () => {
            this.props.setInfo({
                date: this.state.date,
                time: this.state.time
            });
        });
    };

    
    formatTime = (time) => {
        if (!time) {
            return "";
        }

        const match = time.trim().match(
            /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i
        );

        if (!match) {
            return "";
        }

        let hours = Number(match[1]);
        const minutes = Number(match[2]);
        const meridiem = match[3]
            ? match[3].toUpperCase()
            : null;

        if (minutes < 0 || minutes > 59) {
            return "";
        }

        if (meridiem) {
            if (hours < 1 || hours > 12) {
                return "";
            }

            return `${hours}:${String(minutes).padStart(2, "0")} ${meridiem}`;
        }

        if (hours < 0 || hours > 23) {
            return "";
        }

        const period = hours >= 12 ? "PM" : "AM";

        hours = hours % 12 || 12;

        return `${hours}:${String(minutes).padStart(2, "0")} ${period}`;
    };


    handleTime = (time) => {
        const formattedTime = this.formatTime(time);

        this.setState({
            validTime: time || "",
            time: formattedTime,
            error: ""
        }, () => {
            this.props.setInfo({
                date: this.state.date,
                time: this.state.time
            });
        });
    };

    handleContinue = () => {
        const { date, time } = this.state;

        if (!date || !time) {
            this.setState({
                error: "Please select a date and time to continue."
            });

            return;
        }

        const selectedDate = new Date(date);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < this.getTomorrow()) {
            this.setState({
                error: "Please select a future booking date."
            });

            return;
        }

        this.props.setInfo({
            date,
            time
        });

        this.props.handleNextStep();
    };

    formatSelectedDate = (date) => {
        return new Intl.DateTimeFormat("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }).format(date);
    };

    render() {
        const {
            date,
            time,
            validTime,
            error
        } = this.state;

        return (
            <section
                id="choose-date-section"
                aria-labelledby="choose-date-title"
            >
                <div className="choose-date-header">
                    <span className="choose-date-eyebrow">
                        STEP 01
                    </span>

                    <h2 id="choose-date-title">
                        Choose Your Date &amp; Time
                    </h2>

                    <p>
                        Select a day and your preferred appointment
                        time to get started.
                    </p>
                </div>

                <div className="choose-date-layout">
                    <div className="choose-date-calendar-section">
                        <h3>Select a Date</h3>

                        <div className="choose-date-calendar-wrapper">
                            <Calendar
                                calendarType="US"
                                className="calendar"
                                tileClassName="calendar-tile"
                                minDate={this.getTomorrow()}
                                value={date}
                                onChange={this.handleDate}
                                minDetail="month"
                                prev2Label={null}
                                next2Label={null}
                                showNeighboringMonth={false}
                                selectRange={false}
                            />
                        </div>
                    </div>

                    <div className="choose-date-details-section">
                        <div className="choose-date-time-section">
                            <h3>Select a Time</h3>

                            <p>
                                Choose your preferred cleaning
                                appointment time.
                            </p>

                            <div className="choose-date-time-wrapper">
                                <TimePicker
                                    disableClock={true}
                                    clearIcon={null}
                                    clockIcon={null}
                                    format="HH:mm a"
                                    onChange={this.handleTime}
                                    value={validTime || null}
                                    aria-label="Preferred appointment time"
                                />
                            </div>
                        </div>

                        <div className="choose-date-summary">
                            <span className="choose-date-summary-label">
                                YOUR SELECTION
                            </span>

                            <div className="choose-date-summary-item">
                                <span>Date</span>

                                <strong>
                                    {this.formatSelectedDate(date)}
                                </strong>
                            </div>

                            <div className="choose-date-summary-item">
                                <span>Time</span>

                                <strong>
                                    {time || "Not selected"}
                                </strong>
                            </div>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="choose-date-error" role="alert">
                        {error}
                    </div>
                )}

                <div className="choose-date-actions">
                    <button
                        type="button"
                        className="next-btn"
                        onClick={this.handleContinue}
                        disabled={!time}
                    >
                        Continue
                        <span aria-hidden="true">→</span>
                    </button>
                </div>
            </section>
        );
    }
}
