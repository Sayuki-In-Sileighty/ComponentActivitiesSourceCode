import PropTypes from "prop-types";

function Card({ title, children }) {
  return (
    <div className="bg-gray-900/70 border border-cyan-500 rounded-xl p-5 mb-5 shadow-[0_0_15px_#0891b2] backdrop-blur-sm">
      {title && (
        <h3 className="text-cyan-400 font-orbitron text-2xl mb-3 drop-shadow-[0_0_5px_#06b6d4]">
          {title}
        </h3>
      )}
      <div>{children}</div>
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Card;
