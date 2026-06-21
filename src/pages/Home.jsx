import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
  navigate(`/jobs?search=${encodeURIComponent(search)}`);
   };

  return (
    <div className="home">
      <h1>Find Your Dream Job Today</h1>
      <p>Discover thousands of jobs from top companies across India. </p>

      <input
        type="text"
        placeholder="Search Job..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

       <div className="button-group">
       <button onClick={handleSearch}>
         Search
       </button>

       <button onClick={() => navigate("/jobs")}>
          Browse All Jobs
       </button>
       </div>

    <div className="stats">
       <div>
         <h2>20+</h2>
         <p>Jobs</p>
       </div>

        <div>
         <h2>15+</h2>
         <p>Companies</p>
        </div>

        <div>
         <h2>100%</h2>
          <p>Remote Support</p>
        </div>
        </div>
        <footer>
         <p>© 2026 QuickHire</p>
        </footer>

</div>
  );
}

export default Home;