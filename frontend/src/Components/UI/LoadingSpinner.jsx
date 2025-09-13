const LoadingSpinner = ({ size = 'medium', className = '' }) => {
  const sizes = {
    small: 'w-5 h-5',
    medium: 'w-8 h-8', 
    large: 'w-12 h-12'
  }

  return (
    <div className={`animate-spin rounded-full border-2 border-urban-gray border-t-urban-pink ${sizes[size]} ${className}`} />
  )
}

export default LoadingSpinner