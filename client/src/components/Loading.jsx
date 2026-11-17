
import "./Hospital.css";

function Loading() {
    return (
        <div className="loader-container">
            <div className="loader-circle">
                <div className="loader-inner">
                    <svg
                        viewBox="0 0 60 60"
                        className="medical-icon"
                        fill="none"
                    >
                        <path
                            d="M25 12H35V25H48V35H35V48H25V35H12V25H25V12Z"
                            fill="#15803d"
                        />
                    </svg>
                </div>
            </div>

            <div className="heartbeat">
                <svg viewBox="0 0 120 35">
                    <path
                        d="M0 18 H30 L40 18 L48 5 L58 30 L68 12 L76 18 H120"
                        fill="none"
                        stroke="#16a34a"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="heartbeat-line"
                    />
                </svg>
            </div>

            <p className="loader-text">Taking care of things...</p>
            <span className="loader-subtext">
                Please wait a moment
            </span>
        </div>
    );
}

export default Loading;