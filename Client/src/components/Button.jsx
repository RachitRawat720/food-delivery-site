import React from 'react'

const Button = ({
    children,
    type = 'button',
    bgColor = 'bg-[#dc6601]',
    textColor = 'text-white',
    hover='',
    className = '',
    ...props
}) => {
    return (
        <button className={`px-6 py-2 rounded-xl font-semibold ${bgColor} ${textColor} ${className} ${hover}`} {...props}>
            {children}
        </button>
    )
}

export default Button

