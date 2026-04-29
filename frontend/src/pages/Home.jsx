import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

const occupations = [
    "farmer", "student", "entrepreneur", "unemployed", "salaried",
    "self_employed", "daily_wage_worker", "fisherman", "artisan", "retired", "other"
];

const occupationLabels = {
    farmer: "Farmer", student: "Student", entrepreneur: "Entrepreneur",
    unemployed: "Unemployed", salaried: "Salaried Employee",
    self_employed: "Self Employed", daily_wage_worker: "Daily Wage Worker",
    fisherman: "Fisherman", artisan: "Artisan / Craftsperson",
    retired: "Retired", other: "Other"
};

const categories = [
    "all", "economically_weak", "sc_st_obc", "female", "general", "minority", "disabled", "senior_citizen"
];

const categoryLabels = {
    all: "General / All", economically_weak: "Economically Weak (EWS)",
    sc_st_obc: "SC / ST / OBC", female: "Female / Women",
    general: "General Category", minority: "Minority Community",
    disabled: "Person with Disability", senior_citizen: "Senior Citizen (60+)"
};

const states = [
    "all", "Andhra Pradesh", "Karnataka", "Maharashtra", "Tamil Nadu", "Delhi", "Uttar Pradesh"
];

const genders = ["male", "female", "other"];
const disabilityOptions = ["none", "physical", "visual", "hearing", "cognitive"];

const disabilityLabels = {
    none: "No Disability", physical: "Physical Disability",
    visual: "Visual Impairment", hearing: "Hearing Impairment",
    cognitive: "Cognitive Disability"
};

function Home() {
    const [mode, setMode] = useState("form");
    const [chatMessage, setChatMessage] = useState("");

    const [form, setForm] = useState({
        age: "",
        income: "",
        occupation: "farmer",
        category: "all",
        state: "all",
        gender: "male",
        disability: "none",
    });

    const [results, setResults] = useState([]);
    const [parsedData, setParsedData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setError(null);
        setLoading(true);

        try {
            let endpoint = `${API_URL}/analyze`;
            let bodyData = {
                ...form,
                age: Number(form.age),
                income: Number(form.income),
            };

            if (mode === "chat") {
                endpoint = `${API_URL}/chat`;
                bodyData = { message: chatMessage };
            }

            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bodyData),
            });

            const data = await res.json();

            setResults(data.results || []);
            setParsedData(data.parsed_user || null);

        } catch (err) {
            setError("Backend connection failed");
        }

        setLoading(false);
    };

    return (
        <div>
            <div className="card">
                <h1 className="cardTitle">Discover Your Eligibility</h1>
                <p className="cardSubtitle">Use our AI-powered engine to find government schemes you qualify for.</p>

                {/* MODE SWITCH */}
                <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
                    <button 
                        className="btn" 
                        style={{ padding: "12px", background: mode === "form" ? "var(--primary)" : "rgba(255,255,255,0.1)" }}
                        onClick={() => setMode("form")}
                    >Manual Entry</button>
                    <button 
                        className="btn" 
                        style={{ padding: "12px", background: mode === "chat" ? "var(--primary)" : "rgba(255,255,255,0.1)" }}
                        onClick={() => setMode("chat")}
                    >AI Chat</button>
                </div>

                {/* CHAT */}
                {mode === "chat" ? (
                    <div className="field field-full">
                        <label className="label">Describe your situation</label>
                        <textarea
                            className="input"
                            style={{ height: "150px", resize: "vertical" }}
                            placeholder="E.g. I am a 28 year old farmer from Maharashtra earning 1.5 lakhs annually..."
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                        />
                    </div>
                ) : (
                    <div className="grid">
                        <div className="field">
                            <label className="label">Age</label>
                            <input className="input" type="number" name="age" placeholder="e.g. 35" onChange={handleChange} />
                        </div>
                        <div className="field">
                            <label className="label">Annual Income (₹)</label>
                            <input className="input" type="number" name="income" placeholder="e.g. 250000" onChange={handleChange} />
                        </div>

                        <div className="field">
                            <label className="label">Occupation</label>
                            <select className="input" name="occupation" onChange={handleChange}>
                                {occupations.map(o => <option key={o} value={o}>{occupationLabels[o]}</option>)}
                            </select>
                        </div>

                        <div className="field">
                            <label className="label">Category</label>
                            <select className="input" name="category" onChange={handleChange}>
                                {categories.map(c => <option key={c} value={c}>{categoryLabels[c]}</option>)}
                            </select>
                        </div>

                        <div className="field">
                            <label className="label">State</label>
                            <select className="input" name="state" onChange={handleChange}>
                                {states.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        <div className="field">
                            <label className="label">Gender</label>
                            <select className="input" name="gender" onChange={handleChange}>
                                {genders.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </div>

                        <div className="field">
                            <label className="label">Disability Status</label>
                            <select className="input" name="disability" onChange={handleChange}>
                                {disabilityOptions.map(d => <option key={d} value={d}>{disabilityLabels[d]}</option>)}
                            </select>
                        </div>
                    </div>
                )}

                {error && <div className="error">{error}</div>}

                <button className="btn" onClick={handleSubmit} disabled={loading} style={{ marginTop: "24px" }}>
                    {loading ? "Analyzing Eligibility..." : "Find Eligible Schemes"}
                </button>
            </div>

            {/* PARSED DATA */}
            {parsedData && mode === "chat" && (
                <div className="card" style={{ padding: "24px", marginBottom: "24px", background: "rgba(99, 102, 241, 0.1)", borderColor: "rgba(99, 102, 241, 0.3)" }}>
                    <h3 className="cardTitle" style={{ fontSize: "18px", color: "#a5b4fc" }}>🤖 AI Extraction</h3>
                    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "14px" }}>
                        <div><b>Age:</b> {parsedData.age}</div>
                        <div><b>Income:</b> ₹{parsedData.income}</div>
                        <div><b>Occupation:</b> {parsedData.occupation}</div>
                        <div><b>Category:</b> {parsedData.category}</div>
                        <div><b>State:</b> {parsedData.state}</div>
                    </div>
                </div>
            )}

            {/* RESULTS */}
            {results.length > 0 && (
                <div className="resultsSection">
                    <h2 className="resultsTitle">
                        ✨ Top Matches <span style={{ fontSize: "16px", fontWeight: "normal", color: "var(--text-secondary)" }}>({results.length} found)</span>
                    </h2>
                    <div className="resultsGrid">
                        {results.map((r, i) => (
                            <div key={i} className="schemeCard">
                                <div className="schemeHeader">
                                    <div className="schemeRank">#{i + 1}</div>
                                    <h3 className="schemeName">{r.name}</h3>
                                </div>
                                <div className="schemeBenefit">
                                    <span className="benefitLabel">Primary Benefit</span>
                                    <span className="benefitValue">{r.benefit}</span>
                                </div>
                                
                                {r.reason && (
                                    <div className="reasonBox">
                                        <span className="reasonLabel">Why you qualify</span>
                                        <p className="reasonText">{r.reason}</p>
                                    </div>
                                )}

                                <div className="scoreBar">
                                    <div className="scoreLabel">
                                        <span>Match Score</span>
                                        <span className="scoreNum">{Math.round(r.score * 100)}%</span>
                                    </div>
                                    <div className="barBg">
                                        <div className="barFill" style={{ 
                                            width: `${r.score * 100}%`,
                                            background: r.score > 0.8 ? '#10b981' : r.score > 0.5 ? '#f59e0b' : '#ef4444'
                                        }}></div>
                                    </div>
                                </div>

                                {r.link && (
                                    <a 
                                        href={r.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="btn" 
                                        style={{ marginTop: "20px", display: "inline-block", textAlign: "center", textDecoration: "none", padding: "12px", fontSize: "15px" }}
                                    >
                                        Apply on Official Website ↗
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;