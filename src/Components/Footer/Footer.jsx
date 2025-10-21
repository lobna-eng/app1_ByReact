import React from "react";
import styles from "./Footer.module.css";
export default function Footer() {
  return (
    <div>
      <div className={`${styles.footerDet} text-white py-5`}>
        <div className="container ">
          <div className="row">
            <div className="col-md-4 mb-3 mb-md-0   ">
              <div className="inner text-center">
                <h3>LOCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-md-4  mb-3  mb-md-0  ">
              <div className="inner text-center">
                <h3>AROUND THE WEB</h3>
                <ul className="list-unstyled d-flex justify-content-center align-items-center  gap-3">
                  <li className={`${styles.circle}`}>
                    <i className="fa-brands fa-facebook" />
                  </li>
                  <li className={`${styles.circle}`}>
                    <i className="fa-brands fa-twitter" />
                  </li>
                  <li className={`${styles.circle}`}>
                    <i className="fa-brands fa-linkedin-in" />
                  </li>
                  <li className={`${styles.circle}`}>
                    <i className="fa-solid fa-globe" />
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-4  ">
              <div className="inner text-center">
                <h3>ABOUT FREELANCER</h3>
                <p className="text-center">
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.footerBg} text-center py-3 text-white`}>
        <p className="">Copyright © Your Website 2021</p>
      </div>
    </div>
  );
}
