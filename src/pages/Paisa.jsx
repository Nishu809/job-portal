import React from "react";
function Paisa() {
  return (
    <>
      <div className="container">
        <div className=" m-4 ">
          <p>Salary</p>
          <p className="d-flex ">
            <button >Hourly</button> <button>Monthly </button>
            <button>Yearly </button>
          </p>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault6"
            />
            <label class="form-check-label" for="flexRadioDefault6">
              Any
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault12"
            />
            <label class="form-check-label" for="flexRadioDefault12">
              3000K
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault14"
             
            />
            <label class="form-check-label" for="flexRadioDefault14">
              5000K
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault15"
             
            />
            <label class="form-check-label" for="flexRadioDefault15">
              8000K
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              class="form-check-input"
              type="radio"
              name="flexRadioDefault"
              id="flexRadioDefault16"
             
            />
            <label class="form-check-label" for="flexRadioDefault16">
              10000K
            </label>
          </div>
        </div>
      </div>
    </>
  );
}
export default Paisa;
