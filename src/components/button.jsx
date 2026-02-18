import './button.style.css';

export default function Button({ children, bgColor, textColor, onClick }) {
  return (
    <button
      className="button"
      style={{
        backgroundColor: bgColor ?? 'slategray',
        color: textColor ?? 'whitesmoke',
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
