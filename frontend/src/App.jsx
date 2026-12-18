
import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://127.0.0.1:8000";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const [code, setCode] = useState(
`def get_user(user_id):
    connection = connect_db()
    result = connection.execute(
        'SELECT * FROM users WHERE id=' + str(user_id)
    )
    return result`
  );

  const [repository, setRepository] = useState("demo-repo");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyseCode() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(`${API}/review`, {
        code,
        repository
      });

      setResult(response.data);
      setActivePage("Code Review");
    } catch (err) {
      setError(
        "Review failed. Check backend connection and API configuration."
      );
    } finally {
      setLoading(false);
    }
  }

  const findings = result?.findings || [];
  const memories = result?.memory_used || [];
  const recommendations = result?.recommendations || [];

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>MergeMind AI</h2>
        <p>Developer Intelligence</p>

        {["Overview", "Code Review", "Previous Bugs", "Team Memory"].map(
          (page) => (
            <div
              key={page}
              className={`menu ${activePage === page ? "active" : ""}`}
              onClick={() => setActivePage(page)}
            >
              {page}
            </div>
          )
        )}
      </aside>

      <main className="main">

        <header>
          <div>
            <h1>{activePage}</h1>
            <p>Intelligent code analysis with team memory</p>
          </div>
          <span className="status">● AI Engine</span>
        </header>

        {activePage === "Overview" && (
          <>
            <section className="stats">
              <div className="stat">
                <h3>Code Intelligence</h3>
                <p>AI-powered review</p>
              </div>

              <div className="stat">
                <h3>Team Memory</h3>
                <p>Hindsight integration</p>
              </div>

              <div className="stat">
                <h3>Learning</h3>
                <p>Verified fixes</p>
              </div>
            </section>

            <section className="panel">
              <h2>Welcome to MergeMind AI</h2>
              <p>
                AI-powered code review and bug prevention
                using historical team knowledge.
              </p>
              <button onClick={() => setActivePage("Code Review")}>
                Start Code Review
              </button>
            </section>
          </>
        )}

        {activePage === "Code Review" && (
          <section className="panel">
            <h2>Submit Code for Review</h2>

            <label>Repository</label>
            <input
              value={repository}
              onChange={(e) => setRepository(e.target.value)}
            />

            <label>Source Code</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
            />

            <button onClick={analyseCode} disabled={loading}>
              {loading ? "Analysing..." : "Analyse Code"}
            </button>

            {error && <p className="error">{error}</p>}
          </section>
        )}

        {activePage === "Previous Bugs" && (
          <section className="panel">
            <h2>Previous Bugs</h2>
            <p>Previously retrieved bug memories:</p>

            {memories.length > 0 ? (
              memories.map((memory, index) => (
                <div className="memory" key={index}>
                  {memory}
                </div>
              ))
            ) : (
              <p>No previous bug memories are available in the current review.</p>
            )}
          </section>
        )}

        {activePage === "Team Memory" && (
          <>
            <section className="stats">
              <div className="stat">
                <h3>{memories.length}</h3>
                <p>Retrieved Memories</p>
              </div>

              <div className="stat">
                <h3>{repository}</h3>
                <p>Current Repository</p>
              </div>

              <div className="stat">
                <h3>{result ? "Available" : "Not loaded"}</h3>
                <p>Review Memory Data</p>
              </div>
            </section>

            <section className="panel">
              <h2>Team Memory – Hindsight</h2>
              <p>
                Historical knowledge retrieved during the latest
                code review is displayed here.
              </p>

              {memories.length > 0 ? (
                memories.map((memory, index) => (
                  <div className="memory" key={index}>
                    <h3>Memory {index + 1}</h3>
                    <p>{memory}</p>
                  </div>
                ))
              ) : (
                <p>
                  No memories loaded yet. Run a code review
                  to retrieve relevant team memories.
                </p>
              )}
            </section>
          </>
        )}

        {result && activePage === "Code Review" && (
          <>
            <section className="panel">
              <h2>Review Results</h2>

              <p>
                <strong>Risk Level:</strong>{" "}
                {result.risk_level || "Not specified"}
              </p>

              <p>{result.summary}</p>

              <h3>Detected Findings</h3>

              {findings.length > 0 ? (
                findings.map((item, index) => (
                  <div className="finding" key={index}>
                    <h3>{item.title}</h3>
                    <p>Category: {item.category}</p>
                    <p>Severity: {item.severity}</p>
                    <p>Line: {item.line_number ?? "Not specified"}</p>
                    <p>{item.description}</p>
                    <p>
                      <strong>Suggested Fix:</strong>{" "}
                      {item.suggested_fix}
                    </p>

                    {item.corrected_code && (
                      <>
                        <strong>Corrected Code:</strong>
                        <pre>{item.corrected_code}</pre>
                      </>
                    )}
                  </div>
                ))
              ) : (
                <p>No findings returned.</p>
              )}

              <h3>Recommendations</h3>

              {recommendations.length > 0 ? (
                recommendations.map((item, index) => (
                  <p key={index}>• {item}</p>
                ))
              ) : (
                <p>No recommendations returned.</p>
              )}
            </section>

            <section className="panel">
              <h2>Hindsight Memories Used</h2>

              {memories.length > 0 ? (
                memories.map((memory, index) => (
                  <div className="memory" key={index}>
                    {memory}
                  </div>
                ))
              ) : (
                <p>No relevant memories retrieved.</p>
              )}
            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default App;
