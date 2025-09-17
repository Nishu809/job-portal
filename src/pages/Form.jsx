import React from "react";
function Form() {
    return (
        <>

            <div className="container">
                <div className="container-fluid bg-light p-4">
                    <div className="row mb-3">
                        <div className="col-6 text-black">
                            <label className="form-label">Job Title</label>
                            <input type="text" className="form-control" placeholder="Web Developer"></input>
                        </div>
                        <div className="col-6 text-black">
                            <label className="form-label">Company Name</label>
                            <input type="text" className="form-control" placeholder="Ex: Microsoft"></input>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-6 text-black">
                            <label className="form-label">Minimum Salary</label>"
                            <input type="text" className="form-control" placeholder="$20k"></input>
                        </div>
                        <div className="col-6 text-black">
                            <label className="form-label">Maximum Salary</label>
                            <input type="text" className="form-control" placeholder="$100K"></input>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-6 text-black">
                            <label className="form-label">Salary Type</label>
                            <select class="form-select form-select" aria-label=".form-select-sm example">
                                <option selected>Choose Your Salary</option>
                                <option value="1">Hourly</option>
                                <option value="2">Monthly</option>
                                <option value="3">Yearly</option>
                            </select>
                        </div>
                        <div className="col-6 text-black">
                            <label className="form-label">Job Location</label>
                            <input type="text" className="form-control" placeholder="Ex: New York"></input>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-6 text-black">
                            <label className="form-label">Job Posting Date</label>
                            <input type="date" className="form-control" placeholder=""></input>
                        </div>
                        <div className="col-6 text-black">
                            <label className="form-label">Experience Level</label>
                            <select class="form-select form-select" aria-label=".form-select-sm example">
                                <option selected>Select Your Experience Level</option>
                                <option value="1">Fresher</option>
                                <option value="2">Internship</option>
                                <option value="3">Work Remotely</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-3 text-black">
                        <label className="form-label">Required Skill Sets:</label>
                        <select class="form-select form-select" placeholder="Select" aria-label=".form-select-sm example">
                            <option selected>Javascript</option>
                            <option value="1">C</option>
                            <option value="2">C+</option>
                            <option value="3">CSS</option>
                            <option value="3">HTML</option>
                            <option value="3">Python</option>
                            <option value="3">Java</option>
                            <option value="3">Bootstrap</option>
                            <option value="3">React</option>
                        </select>
                    </div>
                    <div className="row mb-3">
                        <div className="col-6 text-black">
                            <label className="form-label">Company Logo</label>
                            <input type="text" className="form-control" placeholder="Paste your image Url://weshrae.com/img1.png"></input>
                        </div>
                        <div className="col-6 text-black">
                            <label className="form-label">Employment Type</label>
                            <select class="form-select form-select" aria-label=".form-select-sm example">
                                <option selected>Select Your Job Type</option>
                                <option value="1">Full-Time</option>
                                <option value="2">Part-Time</option>
                                <option value="3">Temporary</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-3 text-black">
                        <label className="form-label">Job Description</label>
                         <textarea class="form-control" aria-label="With textarea" placeholder="Job description"></textarea>
                    </div>
                     <div className="mb-3 text-black">
                        <label className="form-label">Job Posted By:</label>
                        <input type="text" className="form-control" placeholder="Your Email"></input>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
            </div>

        </>
    )
}
export default Form;