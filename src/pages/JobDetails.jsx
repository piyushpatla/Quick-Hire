import { useState } from "react";
import { useParams } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(
    (j) => j.id === Number(id)
  );

  if (!job) {
    return <h1>Job Not Found</h1>;
  }

  const [applied, setApplied] = useState(false);

  return (
    <div className="details">

      <h1>{job.title}</h1>

      <h3>{job.company}</h3>

      <p>📍 {job.location}</p>

      <p>💰 {job.salary}</p>

      <p>💼 {job.type}</p>

      <br />

      <p>{job.description}</p>

      <h3>Required Skills</h3>

      <div className="skills">
        {job.skills.map((skill, index) => (
          <span
            key={index}
            className="skill"
          >
            {skill}
          </span>
        ))}
      </div>

      <br />

      <button
        onClick={() => setApplied(true)}
        disabled={applied}
      >
        {applied ? "Applied ✓" : "Apply Now"}
      </button>

      {applied && (
        <p className="success">
          ✅ Application Submitted Successfully!
        </p>
      )}

    </div>
  );
}

export default JobDetails;