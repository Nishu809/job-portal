import React from "react";
function Filter() {
    return (
        <>
            <div className="container">
                <div className=" m-4 ">

                <h2>
                    Filters
                </h2>
                <p>Location</p>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                    <label class="form-check-label" for="flexRadioDefault2">
                        All
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault23"  />
                    <label class="form-check-label" for="flexRadioDefault23">
                        London
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault24"  />
                    <label class="form-check-label" for="flexRadioDefault24">
                        Seatle
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault25"  />
                    <label class="form-check-label" for="flexRadioDefault25">
                        Madrid
                    </label>
                </div>
                <div class="form-check mb-2">
                    <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault26"  />
                    <label class="form-check-label" for="flexRadioDefault26">
                        Boston
                    </label>
                </div>
            </div>
                </div>

        </>
    )
}
export default Filter;