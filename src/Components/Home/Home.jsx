import {React,useEffect} from "react";
import styles from "./Home.module.css";

export default function Home() {
      useEffect(()=>{
    document.title='Home'
  },[])
  return (
    <div
      className={`${styles.homeBg} vh-100 d-flex justify-content-center align-items-center text-white flex-column`}
    >
      <img
        src="https://routeegy.github.io/startFramework/assets/images/avataaars.svg"
        alt="Avatar"
        width="200"
        className="mb-3"
      />
      <h1 className="fw-bold">START FRAMEWORK</h1>
      <div>Graphic Artist - Web Designer - Illustrator</div>
    </div>
  );
}
