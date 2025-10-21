import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Portfolio from "./Components/Portfolio/Portfolio";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Layout from './Components/Layout/Layout'

import { createBrowserRouter,RouterProvider  } from "react-router-dom";
import "./App.css";
function App() {
  let routers = createBrowserRouter([{
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  }]);

  return (
    <>
      <RouterProvider router={routers}></RouterProvider>

    </>
  );
}

export default App;
