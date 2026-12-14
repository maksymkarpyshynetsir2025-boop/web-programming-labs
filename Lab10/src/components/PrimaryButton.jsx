import { Link } from 'react-router-dom';


function PrimaryButton({ children, to, onClick }) {
  if (to) {
    return (
      <Link className="btn" to={to}>
        {children}
      </Link>
    );
  }
  return (
    <button className="btn" onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;