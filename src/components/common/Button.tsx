import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const getButtonClass = () => {
    let baseClass = '';
    
    switch (variant) {
      case 'primary':
        baseClass = 'btn-custom';
        break;
      case 'secondary':
        baseClass = 'btn-secondary-custom';
        break;
      case 'outline':
        baseClass = 'btn-outline-custom';
        break;
      default:
        baseClass = 'btn-custom';
    }
    
    const sizeClass = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : '';
    
    return `${baseClass} ${sizeClass} ${className}`.trim();
  };

  return (
    <button
      type={type}
      className={getButtonClass()}
      onClick={onClick}
      disabled={disabled}
      style={{
        fontSize: size === 'lg' ? '1.1rem' : size === 'sm' ? '0.9rem' : '1rem',
        padding: size === 'lg' ? '14px 36px' : size === 'sm' ? '8px 20px' : '12px 32px',
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      {children}
    </button>
  );
};

export default Button;