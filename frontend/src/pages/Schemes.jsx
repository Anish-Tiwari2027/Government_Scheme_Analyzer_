import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function Schemes() {
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/schemes`)
            .then(res => res.json())
            .then(data => {
                if (data && data.schemes) {
                    setSchemes(data.schemes);
                } else {
                    setSchemes([]);
                }
            })
            .catch(err => {
                console.error("Failed to fetch schemes:", err);
                setSchemes([]);
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div style={{textAlign: "center", padding: "50px"}}>Loading schemes...</div>;
    }

    return (
        <div>
            <div className="card" style={{ marginBottom: "24px" }}>
                <h1 className="cardTitle">All Government Schemes</h1>
                <p className="cardSubtitle">Browse through all available government schemes and initiatives.</p>
            </div>

            <div className="resultsGrid">
                {schemes.map((s, i) => (
                    <div key={i} className="schemeCard">
                        <div className="schemeHeader">
                            <h2 className="schemeName">{s.name}</h2>
                        </div>
                        <div className="schemeBenefit">
                            <span className="benefitLabel">Primary Benefit</span>
                            <span className="benefitValue">{s.benefit}</span>
                        </div>
                        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "16px", flex: 1 }}>{s.description}</p>
                        
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "13px", color: "var(--text-secondary)", marginBottom: "16px" }}>
                            <div><b>Target:</b> {s.occupation}</div>
                            <div><b>Max Income:</b> ₹{s.max_income?.toLocaleString()}</div>
                        </div>

                        {s.link && (
                            <a 
                                href={s.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn" 
                                style={{ display: "inline-block", textAlign: "center", textDecoration: "none", padding: "12px", fontSize: "15px", marginTop: "auto" }}
                            >
                                Official Portal ↗
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Schemes;