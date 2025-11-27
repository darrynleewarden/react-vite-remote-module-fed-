interface ButtonProps {
    onClick?: () => void
    children: React.ReactNode
    variant?: 'primary' | 'secondary' | 'danger'
    disabled?: boolean
    className?: string
}

function Button({
    onClick,
    children,
    variant = 'primary',
    disabled = false,
    className = ''
}: ButtonProps) {
    const baseStyles = 'font-bold py-2 px-4 rounded transition-colors'

    const variantStyles = {
        primary: 'bg-blue-500 hover:bg-blue-700 text-white',
        secondary: 'bg-gray-500 hover:bg-gray-700 text-white',
        danger: 'bg-red-500 hover:bg-red-700 text-white'
    }

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variantStyles[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        >
            {children}
        </button>
    )
}

export default Button