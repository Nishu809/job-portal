import React from "react";
import Combine from "./Combine";
function Searchbar() {
    return (
        <>
            <div className='container-fluid  bg-white'>

                <div className="row m-4 p-4">
                    <div className="col-12">
                        <h1 className="fw-bolder" >Find your <span className="text-primary"> new job  </span>today</h1>
                        <p className="mb-4 fw-normal">Thousands of jobs in the computer, engineering and technology sectors are waiting for you.</p>

                        <div class="input-group mb-4 ">
                            <span class="input-group-text" id="visible-addon"><i class="fa fa-search"></i></span>
                            <input type="text" class="form-control" placeholder="what position are you looking for?"></input>
                            <span class="input-group-text" id="visible-addon"><i class="fa-solid fa-location-dot"></i></span>
                            <input type="text" class="form-control" placeholder="Location"></input>
                            <span class="input-group-text bg-primary text-white" id="serach" >Search</span>
                        </div>
                    </div>
                </div>
                <Combine/>
            </div>
        </>
    )
}
export default Searchbar