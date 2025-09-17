import React from "react";
function Work() {
  return (
    <>
      <div className="container">
        <div className=" m-4 ">
          <p>Work Experience</p>

          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault_A"
            />
            <label class="form-check-label" for="flexRadioDefault_A">
              All Experience
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault_I"
              
            />
            <label class="form-check-label" for="flexRadioDefault_I">
              Internship
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault_W"
              
            />
            <label class="form-check-label" for="flexRadioDefault_W">
              Work Remotely
            </label>
          </div>
        </div>
      </div>
    </>
  );
}
export default Work;
