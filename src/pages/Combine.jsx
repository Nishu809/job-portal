import React from "react";
import Filter from "../pages/Filter";
import Paisa from '../pages/Paisa';
import Date from '../pages/Date';
import Work from '../pages/Work';
import Employment from '../pages/Employment';
import Sidebar from "./Sidebar";
import Section from "./Section";
function Combine() {
    return ( 
        <>
            <div className="container-fluid bg-light">
              
                    <div className="row m-4 p-5 gap-4">

                        <div className="col-3 bg-white boarder rounded shadow ">
                            <Filter />
                            <Paisa />
                             <Date />
                             <Work />
                             <Employment /> 
                        </div>
                        <div className="col-5 bg-white boader rounded shadow">
                            <Section/>
                         </div>
                        <div className="col-3 bg-white boader rounded  shadow">
                         <Sidebar/>
                        </div>
                    </div>
               
            </div>

        </>
    )
}
export default Combine;