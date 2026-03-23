import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import './BookRequest.css';

interface FeedbackData {
    name: string;
    course: string;
    title: string;
    author: string;
    reason: string;
}

function BookRequest() {
    const [name, setName] = useState<string>("");
    const [course, setCourse] = useState<string>("");
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [reason, setReason] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);

    const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data: FeedbackData = {
            name,
            course,
            title,
            author,
            reason
        };

        setSubmittedData(data);
        setName("");
        setCourse("");
        setTitle("");
        setAuthor("");
        setReason("");
    };

    return (
        <div className="book-form">
            <h1>Book Request Form</h1>

            <form onSubmit={handleControlledSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setName(e.target.value)
                        }
                    />
                </div>

                <div>
                    <label>Course:</label>
                    <input
                        type="text"
                        value={course}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setCourse(e.target.value)
                        }
                    />
                </div>

                <div>
                    <label>Book Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setTitle(e.target.value)
                        }
                    />
                </div>

                <div>
                    <label>Book Author:</label>
                    <input
                        type="text"
                        value={author}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setAuthor(e.target.value)
                        }
                    />
                </div>

                <div>
                    <label>Reason for Borrowing:</label>
                    <textarea
                        value={reason}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                            setReason(e.target.value)
                        }
                    />
                </div>

                <button type="submit">Submit Controlled Form</button>
            </form>

            {submittedData && (
                <div className="submitted-feedback">
                    <h3>Submitted Feedback</h3>
                    <p><strong>Name:</strong> {submittedData.name}</p>
                    <p><strong>Course:</strong> {submittedData.course}</p>
                    <p><strong>Book Title:</strong> {submittedData.title}</p>
                    <p><strong>Book Author:</strong> {submittedData.author}</p>
                    <p><strong>Reason for Borrowing:</strong> {submittedData.reason}</p>
                </div>
            )}

            <hr style={{ margin: "40px 0" }} />
        </div>
    );
}

export default BookRequest;