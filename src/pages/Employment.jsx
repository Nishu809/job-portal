import React from "react";
function Date() {
    return (
        <>
            <div className="container">
                <div className="m-4">

                    <p>
                        Type of Employment
                    </p>

                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                        <label class="form-check-label" for="flexRadioDefault1">
                            All
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault12"  />
                        <label class="form-check-label" for="flexRadioDefault12">
                            Full-Time
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault13"  />
                        <label class="form-check-label" for="flexRadioDefault13">
                            Temporary
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault14"  />
                        <label class="form-check-label" for="flexRadioDefault14">
                            Part-Time
                        </label>
                    </div>

                </div>
            </div>

        </>
    )
}
export default Date;