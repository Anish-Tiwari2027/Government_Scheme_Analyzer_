import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function GetMoreHelp() {
    const [form, setForm] = useState({ name: "", phone: "" });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        
        if (!form.name || !form.phone) {
            setError("Please fill out both fields.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            
            if (res.ok) {
                setMessage(data.message || "Your contact details have been saved!");
                setForm({ name: "", phone: "" });
            } else {
                setError(data.message || "Failed to submit form.");
            }
        } catch (err) {
            setError("Backend connection failed.");
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ maxWidth: "600px" }}>
            <div className="card">
                <h1 className="cardTitle">Get More Help</h1>
                <p className="cardSubtitle">Leave your details below and our support team will reach out to assist you with your scheme eligibility.</p>

                <form onSubmit={handleSubmit} className="field">
                    <div className="field">
                        <label className="label">Full Name</label>
                        <input 
                            className="input" 
                            type="text" 
                            name="name" 
                            placeholder="e.g. Rahul Kumar" 
                            value={form.name}
                            onChange={handleChange} 
                        />
                    </div>
                    
                    <div className="field" style={{ marginTop: "15px" }}>
                        <label className="label">Phone Number</label>
                        <input 
                            className="input" 
                            type="tel" 
                            name="phone" 
                            placeholder="e.g. +91 9876543210" 
                            value={form.phone}
                            onChange={handleChange} 
                        />
                    </div>

                    {error && <div className="error" style={{ marginTop: "20px" }}>{error}</div>}
                    {message && (
                        <div className="reasonBox" style={{ marginTop: "20px" }}>
                            <span className="reasonLabel">Success</span>
                            <p className="reasonText">{message}</p>
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="btn" 
                        disabled={loading} 
                        style={{ marginTop: "24px" }}
                    >
                        {loading ? "Submitting..." : "Request Call Back"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default GetMoreHelp;
