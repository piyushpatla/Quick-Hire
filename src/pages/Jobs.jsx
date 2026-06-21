import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import JobCard from "../components/JobCard";
import jobsData from "../data/jobs";

function Jobs() {
  const [filter, setFilter] = useState("All");

  const location = useLocation();

  const querySearch =
    new URLSearchParams(location.search).get("search") || "";

  const [search, setSearch] = useState(querySearch);

  useEffect(() => {
    setSearch(querySearch);
  }, [querySearch]);

  const filteredJobs = jobsData.filter((job) => {
    const matchesFilter =
      filter === "All" || job.type === filter;

    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="jobs-page">
      <h1>Available Jobs</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3 className="job-count">
        {filteredJobs.length} Jobs Found
      </h3>

      <div className="filter-section">
        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button onClick={() => setFilter("Remote")}>
          Remote
        </button>

        <button onClick={() => setFilter("Full-Time")}>
          Full-Time
        </button>
      </div>

      <div className="job-list">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
          />
        ))}
      </div>
    </div>
  );
}

export default Jobs;