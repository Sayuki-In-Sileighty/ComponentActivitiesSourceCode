import PropTypes from "prop-types";

function InputField({ label, type, value, onChange, placeholder }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-1 text-cyan-400 font-barlow tracking-wide">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-gray-800 text-white border border-cyan-500 rounded-md px-3 py-2 focus:ring-2 focus:ring-cyan-400 outline-none"
      />
    </div>
  );
}

InputField.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default InputField;
