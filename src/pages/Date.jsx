import React from "react";
function Date() {
    return (
        <>
            <div className="container">
                <div className=" m-4 ">
                   <p >

                        Date of Positing
                   </p>

                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault4" />
                        <label class="form-check-label" for="flexRadioDefault4">
                            All Time
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault41"  />
                        <label class="form-check-label" for="flexRadioDefault41">
                            Last 24 hours
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault42"  />
                        <label class="form-check-label" for="flexRadioDefault42">
                            Last 7 hours
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault43"  />
                        <label class="form-check-label" for="flexRadioDefault43">
                            Last Month
                        </label>
                    </div>

                </div>
            </div>

        </>
    )
}
export default Date;