import PropTypes from "prop-types";

function Button({ label, type = "button", onClick, color = "blue" }) {
  const baseStyle =
    "px-5 py-2 rounded-md font-bold uppercase tracking-wider text-white transition transform hover:scale-105 focus:outline-none";

  const colorStyles = {
    blue: "bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_10px_#06b6d4]",
    red: "bg-red-600 hover:bg-red-500 shadow-[0_0_10px_#ef4444]",
    white: "bg-white text-black hover:bg-gray-200 shadow-[0_0_8px_#fff]",
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${colorStyles[color]}`}>
      {label}
    </button>
  );
}

Button.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  onClick: PropTypes.func,
  color: PropTypes.oneOf(["blue", "red", "white"]),
};

export default Button;
