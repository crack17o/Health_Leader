import './Card.css';

const Card = ({ 
  children, 
  variant = 'default', 
  padding = 'medium',
  shadow = true,
  hover = false,
  className = '',
  ...props 
}) => {
  const cardClass = `
    card 
    card--${variant} 
    card--padding-${padding}
    ${shadow ? 'card--shadow' : ''}
    ${hover ? 'card--hover' : ''}
    ${className}
  `.trim();
  
  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
};

export default Card;
