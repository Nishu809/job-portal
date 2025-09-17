import React from "react";
function Sidebar() {
    return (
        <>
            <div className="container m-2 p-2">

                <div className="mb-5 ">

                    <h5 className="fw-bold">
                        📩  Email me for jobs
                    </h5>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet quasi, magni pariatur debitis veritatis a nihil placeat nemo fuga tempore dolor ducimus.</p>
                    <div className="mb-2 w-100">

                        <input type="text" className="form-control" placeholder="name@mail.com"></input>
                    </div>
                    <button className="btn btn-primary w-100">Subscribe</button>
                </div>
                <div >

                    <h5 className="fw-bold">✈️Get noticed faster</h5>
                    <p>Ut esse eiusmod aute. Sit enim labore dolore. Aute ea fugiat commodo ea foes.</p>
                    <button className="btn btn-primary w-100">Upload your resume</button>

                </div>

            </div>


        </>
    )
}
export default Sidebar;