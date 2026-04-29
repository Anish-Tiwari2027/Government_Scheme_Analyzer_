import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Schemes from "./pages/Schemes";
import GetMoreHelp from "./pages/GetMoreHelp";

function App() {
  return (
    <Router>
      <div className="page">
        <header className="header">
          <div className="headerInner">
            <div className="logo">🏛️</div>
            <div>
              <h1 className="title">GovScheme</h1>
              <p className="subtitle">AI Eligibility Analyzer</p>
            </div>
            <nav style={{ marginLeft: "auto", display: "flex", gap: "20px" }}>
              <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>Home</Link>
              <Link to="/schemes" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>All Schemes</Link>
              <Link to="/help" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>Get More Help</Link>
            </nav>
          </div>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/help" element={<GetMoreHelp />} />
          </Routes>
        </main>
        
        <footer className="footer">
          © {new Date().getFullYear()} Government Scheme Analyzer. Built with React & FastAPI.
        </footer>
      </div>
    </Router>
  );
}

export default App;