import React from "react";

function Step3Course({ formik }) {
  return (
    <>
      {/* Course */}
      <div className="mb-3">
        <label className="form-label fw-bold">Course</label>
        <select
          name="course"
          className={`form-select ${formik.touched.course && formik.errors.course ? "is-invalid" : ""}`}
          value={formik.values.course}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="">-- Select Course --</option>
          <option value="Biology">Biology</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Commerce">Commerce</option>
          <option value="Humanities">Humanities</option>
        </select>
        <div className="invalid-feedback">{formik.errors.course}</div>
      </div>
    </>
  );
}

export default Step3Course;
