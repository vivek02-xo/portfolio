import React from "react";
import { Link } from "react-router";
import "./Papershelf.css";

const Papershelf = () => {
  return (
    <div className="frame">
      <h3 className="frame-heading">Papershelf</h3>

      <div className="research-paper">
        <Link to="https://www.google.com/">1. Google</Link>

        <Link to="https://www.google.com/">2. Google</Link>

        <Link to="https://www.google.com/">3. Google</Link>

        <Link to="https://www.google.com/">4. Google</Link>

        <Link to="https://www.google.com/">5. Google</Link>

        <Link to="https://www.google.com/">6. Google</Link>

        <Link to="https://www.google.com/">7. Google</Link>

        <Link to="https://www.google.com/">8. Google</Link>

        <Link to="https://www.google.com/">9. Google</Link>

        <Link to="https://www.google.com/">10. Google</Link>
        <Link to="https://www.google.com/">11. Google</Link>

        <Link to="https://www.google.com/">12. Google</Link>
      </div>
    </div>
  );
};

export default Papershelf;
