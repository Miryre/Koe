import React from 'react';
import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  href = '#', 
  onClick,
  fullWidth = false,
  className = ''
}) => {
  const classes = `btn btn-${variant} ${fullWidth ? 'btn-full' : ''} ${className}`;

  if (href && href !== '#') {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
