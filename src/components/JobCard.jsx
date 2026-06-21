import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="card">

      <img
        src={job.logo}
        alt={job.company}
        className="logo"
      />

      <div className="badge">
        {job.type}
      </div>

      <h3>{job.title}</h3>

      <h4>{job.company}</h4>

      <p>📍 {job.location}</p>

      <p>💰 {job.salary}</p>

      <Link to={`/job/${job.id}`}>
        <button>
          View Details
        </button>
      </Link>

    </div>
  );
}

export default JobCard;