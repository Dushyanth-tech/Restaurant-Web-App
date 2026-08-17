import "./Button.css";

const Button = ({
  children,
  size = "md",
  variant = "primary",
  onClick,
  type = "button"
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${size} btn-${variant}`}
    >
      {children}
    </button>
  );
};

export default Button;

// usage
// <Button size='lg' backgroundColor="black">Small</Button>