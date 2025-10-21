import React, { useEffect, useState } from "react";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null); 

  useEffect(() => {
    document.title = "portfolio";
  }, []);

  const images = [
    "https://routeegy.github.io/startFramework/assets/images/poert1.png",
    "https://routeegy.github.io/startFramework/assets/images/port2.png",
    "https://routeegy.github.io/startFramework/assets/images/port3.png",
    "https://routeegy.github.io/startFramework/assets/images/poert1.png",
    "https://routeegy.github.io/startFramework/assets/images/port2.png",
    "https://routeegy.github.io/startFramework/assets/images/port3.png",
  ];

  return (
    <div className={`${styles.portfolioBg}`}>
      <div className="container p-5">
        <h2 className="text-center fw-bold text-uppercase">
          portfolio component
        </h2>

        <div className="d-flex justify-content-center align-items-center mb-3">
          <div className={`${styles.line}`}></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className={`${styles.line}`}></div>
        </div>

        <div className="row g-5">
          {images.map((imgSrc, index) => (
            <div key={index} className="col-md-4">
              <div
                onClick={() => setSelectedImg(imgSrc)} // هنا بنخزن الصورة اللي اتضغطت
                className={`${styles.imgBox} position-relative`}
              >
                <img src={imgSrc} className="rounded-2 w-100" alt="" />
                <div
                  className={`${styles.layerBg} position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center rounded-2`}
                >
                  <i className="fa-solid fa-plus fa-3x text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImg && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center p-5"
            onClick={() => setSelectedImg(null)} // اضغط برا الصورة عشان تتقفل
          >
            <img
              src={selectedImg}
              alt=""
              className="rounded-3 shadow-lg w-50"
              onClick={(e) => e.stopPropagation()} // علشان متتقفلش لو ضغطت على الصورة نفسها
            />
          </div>
        )}
      </div>
    </div>
  );
}
