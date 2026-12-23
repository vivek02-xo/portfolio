import React from "react";
import "./Home.css";
import Navbar from "../Navbar/Navbar.js";
import About from "./Componants/AboutPage/About.js";
import Papershelf from "./Componants/Papershelf/Papershelf.js";

const Home = () => {
  return (
    <>
      <Navbar />
      <About />
      <Papershelf/>
    </>
  );
};

export default Home;
