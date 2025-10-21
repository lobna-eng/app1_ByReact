import {React,useEffect} from "react";
import styles from "./About.module.css";
export default function About() {
    useEffect(()=>{
    document.title='About'
  },[])
  const text =
    "Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.";
  const words = text.split(" ");
  console.log(words);

  const firstPar = words.slice(0, 24).join(" ");
  const secondPar = words.slice(24).join(" ");

  return (
    <div
      className={`${styles.aboutBg} vh-100 d-flex justify-content-center align-items-center text-white `}
    >
      <div className="container  px-5 ">
        <h2 className="text-center text-uppercase fw-bold">about component</h2>
        <div className={`d-flex justify-content-center align-items-center my-3`}>
          <div className={`${styles.line}`}></div>
              <i className={`fa-solid fa-star mx-3`}></i>
          <div className={`${styles.line}`}></div>
             
              

        </div>
        <div className="row">
          <div className="col-md-6">
            <p className="mb-0">{firstPar}</p>
            <p>{secondPar}</p>
          </div>
          <div className="col-md-6">
            <p className="mb-0">{firstPar}</p>
            <p>{secondPar}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
