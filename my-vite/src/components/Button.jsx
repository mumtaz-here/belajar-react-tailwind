export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
}) {
  const base =
    'inline-flex items-center justify-center font-medium rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1'

  const variants = {
    primary:
      'bg-[#6941C6] text-white hover:bg-[#5B3AB3] focus:ring-[#6941C6]',
    secondary:
      'bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-400',
    success:
      'bg-[#32D583] text-white hover:bg-[#28C76F] focus:ring-[#32D583]',
    danger:
      'bg-[#F04438] text-white hover:bg-[#D92D20] focus:ring-[#F04438]',
    disabled: 'bg-gray-100 text-gray-400 cursor-not-allowed',
  }

  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-5 py-2.5',
  }

  const variantStyle = disabled ? variants['disabled'] : variants[variant]
  const sizeStyle = sizes[size]

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variantStyle} ${sizeStyle}`}
    >
      {children}
    </button>
  )
}
