function Btn({ onClick, label, className }) {
  return (
    <button onClick={onClick} className={className}>
      {label}
    </button>
  );
}

export default Btn;
