import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Step1Personal from "./Step1Personal";
import Step2Contact from "./Step2Contact";
import Step3Course from "./Step3Course";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";


function RegistrationForm() {
  const [step, setStep] = useState(1);

  const formik = useFormik({
    initialValues: {
      name: "",
      address: "",
      mobile: "",
      email: "",
      gender: "",
      dob: "",
      course: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      address: Yup.string().required("Address is required"),
      mobile: Yup.string()
        .matches(/^[0-9]{10}$/, "Mobile number must be exactly 10 digits")
        .required("Mobile number is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      gender: Yup.string().required("Please select your gender"),
      dob: Yup.date().required("Date of birth is required"),
      course: Yup.string().required("Please select a course"),
    }),
    //sweetalert box
    onSubmit: (values, { resetForm }) => {
      Swal.fire({
        icon: "success",
        title: "Data Stored Successfully!",
        html: `
      <div style="text-align:left">
        <b>Name:</b> ${values.name} <br/>
        <b>Address:</b> ${values.address} <br/>
        <b>Mobile:</b> ${values.mobile} <br/>
        <b>Email:</b> ${values.email} <br/>
        <b>Gender:</b> ${values.gender} <br/>
        <b>DOB:</b> ${values.dob} <br/>
        <b>Course:</b> ${values.course}
      </div>
    `,
        confirmButtonText: "OK",
        confirmButtonColor: "#198754", // Bootstrap success green
      });
      resetForm();
      setStep(1);
    },

  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  //  final submit 
  const handleFinalSubmit = async () => {
    const errors = await formik.validateForm();
    if (Object.keys(errors).length === 0) {
      formik.handleSubmit();
    } else {
      // error shows
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
        true
      );

      Swal.fire({
        icon: "warning",
        title: "Incomplete Form",
        text: "Please fill the highlighted fields before submitting.",
        confirmButtonText: "OK",
        confirmButtonColor: "#d33",
      });
    }
  };


  return (
    <div
      className="container mt-5"
      style={{ backgroundColor: "#f0f8ff", minHeight: "100vh", padding: "40px" }}
    >
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
        <div className="row g-0">
          {/* Show image only on Step 1 */}
          {step === 1 && (
            <div className="col-md-5 bg-light d-flex align-items-center justify-content-center">
              <img
                src="https://cdn1.iconfinder.com/data/icons/university-indigo-vol-1/256/Class_Registration-512.png"
                alt="Registration Illustration"
                className="img-fluid p-3"
              />
            </div>
          )}

          {/* Form Section */}
          <div className={step === 1 ? "col-md-7 p-4" : "col-md-12 p-4"}>
            <h3 className="text-center text-primary fw-bold mb-4">
              Higher Secondary Admission
            </h3>

            <form onSubmit={formik.handleSubmit}>
              <div
                className="p-4 rounded-3"
                style={{ backgroundColor: "#a6c9ee5e" }}
              >
                {step === 1 && <Step1Personal formik={formik} />}
                {step === 2 && <Step2Contact formik={formik} />}
                {step === 3 && <Step3Course formik={formik} />}
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between mt-4">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="btn btn-secondary px-4"
                  >
                    Previous
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn btn-primary px-4"
                  >
                    Next →
                  </button>
                ) : (
                  <>
                    {/*  Custom final submit */}
                    <button
                      type="button"
                      onClick={handleFinalSubmit}
                      className="btn btn-success px-4"
                    >
                      Register
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        formik.resetForm(); // clear all fields
                        setStep(1);         // go back to first step
                      }}
                      className="btn btn-outline-danger px-4"
                    >
                      Cancel
                    </button>

                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegistrationForm;
