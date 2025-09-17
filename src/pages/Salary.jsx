import React, { useState } from "react";

function Salary() {
  const [query, setQuery] = useState("");

  const jobs = [
    { title: "Warehouse Associate", salary: "$34,331" },
    { title: "Backend Developer", salary: "$46,052" },
    { title: "Front Desk Agent", salary: "$43,402" },
    { title: "Crew Member", salary: "$44,781" },
    { title: "Software Engineer", salary: "$102,781" },
    { title: "App Developer", salary: "$92,781" },
    { title: "UI/UX Designer", salary: "$208,781" },
    { title: "Web Developer", salary: "$88,601" },
    { title: "Full Stack Developer", salary: "$88,601" },
  ];

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container my-4">
      {/* Header */}
      <div className="bg-light text-center mb-4 p-4 rounded shadow-sm">
        <h2 className="text-primary">Estimate Salary</h2>
        <p className="mb-0">Home / Salary</p>
      </div>

      {/* Search */}
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-md-6">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search job title..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-primary">Search</button>
          </div>
        </div>
      </div>

      {/* Salary Cards */}
      <div className="row g-3">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="border rounded shadow-sm p-3 bg-white h-100 d-flex flex-column justify-content-between">
                <div>
                  <h5>{job.title}</h5>
                  <p className="text-primary fw-normal mb-2">
                    Average Salary {job.salary} per year
                  </p>
                </div>
                <div className="d-flex gap-3">
                  <a className="text-decoration-none text-dark" href="/">Job Openings</a>
                  <a className="text-decoration-none text-dark" href="/">Skills</a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No jobs found.</p>
        )}
      </div>
    </div>
  );
}

export default Salary;
