const Input = ({
  label,
  type = 'text',
  className = '',
  error,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-urban-black mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`
          w-full px-4 py-3 border border-urban-gray/30 rounded-lg
          focus:outline-none focus:ring-2 focus:ring-urban-pink/50 
          focus:border-urban-pink transition-colors duration-200
          placeholder:text-urban-gray/50
          ${error ? 'border-red-500 focus:ring-red-500/50' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  )
}

export default Input