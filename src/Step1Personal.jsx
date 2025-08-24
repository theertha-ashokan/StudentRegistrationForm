import React from "react";

function Step1Personal({ formik }) {
  return (
    <>
      {/* Name */}
      <div className="mb-3">
        <label className="form-label fw-bold">Full Name</label>
        <input
          type="text"
          name="name"
          className={`form-control ${formik.touched.name && formik.errors.name ? "is-invalid" : ""}`}
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div className="invalid-feedback">{formik.errors.name}</div>
      </div>

      {/* Gender */}
      <div className="mb-3">
        <label className="form-label fw-bold d-block">Gender</label>
        {/* female */}
        <div className="form-check form-check-inline">
          <input
            type="radio"
            name="gender"
            value="Male"
            className="form-check-input"
            onChange={formik.handleChange}
            checked={formik.values.gender === "Male"}
          />
          <label className="form-check-label">Male</label>
        </div>
        {/* female */}
        <div className="form-check form-check-inline">
          <input
            type="radio"
            name="gender"
            value="Female"
            className="form-check-input"
            onChange={formik.handleChange}
            checked={formik.values.gender === "Female"}
          />
          <label className="form-check-label">Female</label>
        </div>
        {/* others */}
        <div className="form-check form-check-inline">
          <input
            type="radio"
            name="gender"
            value="Male"
            className="form-check-input"
            onChange={formik.handleChange}
            checked={formik.values.gender === "Male"}
          />
          <label className="form-check-label">Others</label>
        </div>

        {formik.touched.gender && formik.errors.gender && (
          <div className="text-danger small">{formik.errors.gender}</div>
        )}
      </div>

      {/* DOB */}
      <div className="mb-3">
        <label className="form-label fw-bold">Date of Birth</label>
        <input
          type="date"
          name="dob"
          className={`form-control ${formik.touched.dob && formik.errors.dob ? "is-invalid" : ""}`}
          value={formik.values.dob}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div className="invalid-feedback">{formik.errors.dob}</div>
      </div>
    </>
  );
}

export default Step1Personal;
