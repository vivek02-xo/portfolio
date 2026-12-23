import React from "react";
import "./Home.css";
import Navbar from "../Navbar/Navbar.js";
import Papershelf from "../HomePage/Componants/Papershelf/Papershelf.js";

const Home = () => {
  return (
    <>
      <Navbar />
      <Papershelf/>
    </>
  );
};

export default Home;
