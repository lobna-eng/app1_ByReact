import React, { useEffect } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  useEffect(()=>{
    document.title='contact'
  },[])
  return (
    <div>
      <div className="container p-5">
        <h2 className="text-center fw-bold text-uppercase">conatct section</h2>
        <div
          className={`d-flex justify-content-center align-items-center mb-3`}
        >
          <div className={`${styles.line}`}></div>
          <i className={`fa-solid fa-star mx-3`}></i>
          <div className={`${styles.line}`}></div>
        </div>
        <div className="form-floating mb-3">
          <input
            type="text"
             className="form-control border-0 border-bottom "
            id="floatinguserName"
            placeholder="name@example.com"
          />
          <label htmlFor="floatinguserName">userName </label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="number"
            className="form-control border-0 border-bottom "
            id="floatinguserAge"
            placeholder="age@example.com"
          />
          <label htmlFor="floatinguserAge">userAge</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control border-0 border-bottom "
            id="floatingInput"
            placeholder="email@example.com"
          />
          <label htmlFor="floatingInput">userEmail </label>
        </div>
        <div className="form-floating">
          <input
            type="password"
            className="form-control border-0 border-bottom "
            id="floatingPassword"
            placeholder="Password"
          />
          <label htmlFor="floatingPassword">userPassword</label>
        </div>

        <button
          className={`border-0 rounded-2 text-white p-2 mt-3 mb-5 ${styles.btnCol}`}
        >
          Send Message
        </button>
      </div>
    </div>
  );
}
