import React from "react";

function Salary() {
  return (
    <>
      <div className="container">
        <div className="bg-light text-center mb-4 p-4">
          <h2 className="text-primary">Estimate salary</h2>
          <p>Home / Salary</p>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search job title..."
              />
              <span
                className="input-group-text bg-primary text-white"
                id="search"
              >
                Search
              </span>
            </div>
          </div>
        </div>

        <div className="row g-3">
          {[
            { title: "Warehouse Associate", salary: "$34,331" },
            { title: "Backend Developer", salary: "$46,052" },
            { title: "Front Desk Agent", salary: "$43,402" },
            { title: "Crew Member", salary: "$44,781" },
            { title: "Software Engineer", salary: "$102,781" },
            { title: "App Developer", salary: "$92,781" },
            { title: "UI/UX Designer", salary: "$208,781" },
            { title: "Web Developer", salary: "$88,601" },
            { title: "Full Stack Developer", salary: "$88,601" },
          ].map((job, index) => (
            <div className="col-md-4" key={index}>
              <div className="border rounded shadow-sm p-3 bg-white h-100">
                <h4>{job.title}</h4>
                <p className="text-primary fw-normal">Average Salary {job.salary} per year</p>
                <div className="d-flex gap-3 ">
                  <a className="text-black" href="/">Job Openings</a>
                  <a className="text-black" href="/">Skills</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Salary;
