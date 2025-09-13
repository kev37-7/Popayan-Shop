const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  ...props 
}) => {
  const baseClasses = 'rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2'
  
  const variants = {
    primary: 'bg-urban-pink text-white hover:bg-urban-pink/90 focus:ring-urban-pink/50',
    secondary: 'bg-urban-coral text-white hover:bg-urban-coral/90 focus:ring-urban-coral/50',
    outline: 'border border-urban-gray text-urban-black hover:bg-urban-gray/10 focus:ring-urban-gray/50'
  }
  
  const sizes = {
    small: 'px-3 py-2 text-sm',
    medium: 'px-4 py-2.5 text-base',
    large: 'px-6 py-3 text-lg'
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button