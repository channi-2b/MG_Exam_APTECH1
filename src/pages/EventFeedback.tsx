import { useRef } from "react";
import type { FormEvent } from "react";
import './EventFeedback.css';

interface FeedbackData {
    name: string;
    course: string;
    feedback: string;
}

function EventFeedback() {
    const nameRef = useRef<HTMLInputElement>(null);
    const courseRef = useRef<HTMLInputElement>(null);
    const feedbackRef = useRef<HTMLTextAreaElement>(null);

    const handleUncontrolledSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (nameRef.current && courseRef.current && feedbackRef.current) {
            const data: FeedbackData = {
                name: nameRef.current.value,
                course: courseRef.current.value,
                feedback: feedbackRef.current.value
            };
            console.log("Uncontrolled Form Data:", data);
            alert("Check the console for submitted data.");

            nameRef.current.value = "";
            courseRef.current.value = "";
            feedbackRef.current.value = "";
        }
    };

    return (
        <div className="event-form">
            <h1>Event Feedback Form</h1>

            <form onSubmit={handleUncontrolledSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" ref={nameRef} required />
                </div>

                <div>
                    <label>Course:</label>
                    <input type="text" ref={courseRef} required />
                </div>

                <div>
                    <label>Feedback:</label>
                    <textarea ref={feedbackRef} required />
                </div>

                <button type="submit">Submit Feedback</button>
            </form>

            <hr style={{ margin: "40px 0" }} />
        </div>
    );
}

export default EventFeedback;