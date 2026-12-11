
function Select({ label, options }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <select className="select" defaultValue={options[0]}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
 
export default Select;