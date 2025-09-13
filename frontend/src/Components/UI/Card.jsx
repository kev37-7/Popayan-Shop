const Card = ({
  children,
  className = '',
  variant = 'default',
  ...props
}) => {
  const variants = {
    default: 'bg-white border border-urban-gray/20',
    dama: 'bg-urban-pink/10 border-urban-pink/30',
    caballero: 'bg-urban-coral/10 border-urban-coral/30'
  }

  return (
    <div
      className={`
        rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200
        ${variants[variant]} ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card