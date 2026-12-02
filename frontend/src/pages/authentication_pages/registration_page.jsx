import { useNavigate } from "react-router-dom";
import { useState } from "react";

function RegistrationPage() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function HandleSubmit(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        const body = {
            username: username,
            email: email
        };

        try {
            const response = await fetch(
                "http://localhost:8000/api/users/register/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body)
                }
            );

            const data = await response.json();

            if (response.ok) {
                navigate("/waiting-verification");
            } else {
                // Display Django validation errors
                const errorMessages = Object.entries(data)
                    .flatMap(([field, messages]) =>
                        messages.map(message => `${field}: ${message}`)
                    );

                setError(errorMessages.join(" "));
            }

        } catch (error) {
            console.error("Registration error:", error);
            setError("Unable to connect to the server. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Registration Page</h1>

            <div>
                <form onSubmit={HandleSubmit}>

                    <div>
                        <label>Username: </label>

                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Email: </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p style={{ color: "red" }}>
                            {error}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>

                </form>

                <div>
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RegistrationPage;
