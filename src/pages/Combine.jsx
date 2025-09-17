import React from "react";
import Filter from "../pages/Filter";
import Paisa from "../pages/Paisa";
import Date from "../pages/Date";
import Work from "../pages/Work";
import Employment from "../pages/Employment";
import Sidebar from "./Sidebar";
import Section from "./Section";

function Combine() {
    return (
        <>
            <div className="container-fluid bg-light">
                <div className="row m-4 p-3 g-4">
                    
                   
                    <div className="col-12 col-md-6 col-lg-3 bg-white border rounded shadow p-3">
                        <Filter />
                        <Paisa />
                        <Date />
                        <Work />
                        <Employment />
                    </div>

                   
                    <div className="col-12 col-md-6 col-lg-5 bg-white border rounded shadow p-3">
                        <Section />
                    </div>

                    
                    <div className="col-12 col-lg-3 bg-white border rounded shadow p-3">
                        <Sidebar />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Combine;
