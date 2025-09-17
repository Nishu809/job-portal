import React from "react";

function Form() {
    return (
        <div className="container my-4">
            <div className="bg-light p-4 rounded shadow">
               

               
                <div className="row mb-3">
                    <div className="col-12 col-md-6 mb-3 mb-md-0">
                        <label className="form-label">Job Title</label>
                        <input type="text" className="form-control" placeholder="Web Developer" />
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="form-label">Company Name</label>
                        <input type="text" className="form-control" placeholder="Ex: Microsoft" />
                    </div>
                </div>


                <div className="row mb-3">
                    <div className="col-12 col-md-6 mb-3 mb-md-0">
                        <label className="form-label">Minimum Salary</label>
                        <input type="text" className="form-control" placeholder="$20k" />
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="form-label">Maximum Salary</label>
                        <input type="text" className="form-control" placeholder="$100k" />
                    </div>
                </div>

             
                <div className="row mb-3">
                    <div className="col-12 col-md-6 mb-3 mb-md-0">
                        <label className="form-label">Salary Type</label>
                        <select className="form-select">
                            <option selected>Choose Your Salary</option>
                            <option value="1">Hourly</option>
                            <option value="2">Monthly</option>
                            <option value="3">Yearly</option>
                        </select>
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="form-label">Job Location</label>
                        <input type="text" className="form-control" placeholder="Ex: New York" />
                    </div>
                </div>

              
                <div className="row mb-3">
                    <div className="col-12 col-md-6 mb-3 mb-md-0">
                        <label className="form-label">Job Posting Date</label>
                        <input type="date" className="form-control" />
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="form-label">Experience Level</label>
                        <select className="form-select">
                            <option selected>Select Your Experience Level</option>
                            <option value="1">Fresher</option>
                            <option value="2">Internship</option>
                            <option value="3">Work Remotely</option>
                        </select>
                    </div>
                </div>

              
                <div className="mb-3">
                    <label className="form-label">Required Skill Sets</label>
                    <select className="form-select">
                        <option selected>Javascript</option>
                        <option value="1">C</option>
                        <option value="2">C++</option>
                        <option value="3">CSS</option>
                        <option value="4">HTML</option>
                        <option value="5">Python</option>
                        <option value="6">Java</option>
                        <option value="7">Bootstrap</option>
                        <option value="8">React</option>
                    </select>
                </div>

               
                <div className="row mb-3">
                    <div className="col-12 col-md-6 mb-3 mb-md-0">
                        <label className="form-label">Company Logo</label>
                        <input type="text" className="form-control" placeholder="Paste your image URL" />
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="form-label">Employment Type</label>
                        <select className="form-select">
                            <option selected>Select Your Job Type</option>
                            <option value="1">Full-Time</option>
                            <option value="2">Part-Time</option>
                            <option value="3">Temporary</option>
                        </select>
                    </div>
                </div>

               
                <div className="mb-3">
                    <label className="form-label">Job Description</label>
                    <textarea className="form-control" rows="4" placeholder="Job description"></textarea>
                </div>

               
                <div className="mb-3">
                    <label className="form-label">Job Posted By</label>
                    <input type="text" className="form-control" placeholder="Your Email" />
                </div>

                <button type="submit" className="btn btn-primary w-100">Submit</button>
            </div>
        </div>
    );
}

export default Form;
