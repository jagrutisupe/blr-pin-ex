import { useState } from "react";
import "./index.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

function App() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!/^\d{6}$/.test(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/pincode/${pincode}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>📍 Bangalore Pincode Explorer</h1>
        <p className="subtitle">Enter any Indian pincode to look up its area name(s).</p>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="e.g. 560001"
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="result">
            <div className="result-header">
              <h2>Pincode: {result.pincode}</h2>
              {result.isBangalore ? (
                <span className="badge badge-blr">Bangalore</span>
              ) : (
                <span className="badge badge-other">Other Region</span>
              )}
            </div>

            <table>
              <thead>
                <tr>
                  <th>Area / Post Office</th>
                  <th>Branch Type</th>
                  <th>Division</th>
                  <th>District</th>
                  <th>State</th>
                </tr>
              </thead>
              <tbody>
                {result.areas.map((area, idx) => (
                  <tr key={idx}>
                    <td>{area.name}</td>
                    <td>{area.branchType}</td>
                    <td>{area.division}</td>
                    <td>{area.district}</td>
                    <td>{area.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <footer>Data source: India Post public API (api.postalpincode.in)</footer>
    </div>
  );
}

export default App;
