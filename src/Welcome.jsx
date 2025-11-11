// src/components/Welcome.jsx
import PropTypes from "prop-types";

function Welcome({ name }) {
  return (
    <div className="text-center my-10">
      <h2 className="text-4xl font-orbitron font-bold text-cyan-400 drop-shadow-[0_0_15px_#06b6d4] tracking-widest">
        Welcome, {name || "Racer"}!
      </h2>
      <p className="text-gray-400 mt-2 font-barlow text-lg italic">
        "Engine’s warm — let’s hit the mountain pass."
      </p>
    </div>
  );
}

Welcome.propTypes = {
  name: PropTypes.string,
};

export default Welcome;
