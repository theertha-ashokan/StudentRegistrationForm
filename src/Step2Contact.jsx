import React from "react";

function Step2Contact({ formik }) {
  return (
    <>
      {/* Address */}
      <div className="mb-3">
        <label className="form-label fw-bold">Address</label>
        <textarea
          name="address"
          className={`form-control ${formik.touched.address && formik.errors.address ? "is-invalid" : ""}`}
          value={formik.values.address}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        ></textarea>
        <div className="invalid-feedback">{formik.errors.address}</div>
      </div>

      {/* Mobile */}
      <div className="mb-3">
        <label className="form-label fw-bold">Mobile Number</label>
        <input
          type="text"
          name="mobile"
          className={`form-control ${formik.touched.mobile && formik.errors.mobile ? "is-invalid" : ""}`}
          value={formik.values.mobile}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div className="invalid-feedback">{formik.errors.mobile}</div>
      </div>

      {/* Email */}
      <div className="mb-3">
        <label className="form-label fw-bold">Email ID</label>
        <input
          type="email"
          name="email"
          className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div className="invalid-feedback">{formik.errors.email}</div>
      </div>
    </>
  );
}

export default Step2Contact;
