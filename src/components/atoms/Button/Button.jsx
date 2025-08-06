import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  disabled = false,
  icon = null,
  ...props 
}) => {
  const className = `button button--${variant} button--${size} ${disabled ? 'button--disabled' : ''}`;
  
  return (
    <button 
      className={className} 
      onClick={onClick} 
      disabled={disabled}
      {...props}
    >
      {icon && <span className="button__icon">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
