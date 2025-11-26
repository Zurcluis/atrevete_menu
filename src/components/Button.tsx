import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'glass';
    fullWidth?: boolean;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    fullWidth = false,
    className,
    children,
    ...props
}) => {
    const variantClasses = {
        primary: 'btn-gold',
        secondary: 'btn-gold-outline',
        glass: 'btn-glass'
    };

    return (
        <button
            className={clsx(
                'py-4 px-8 text-base flex items-center justify-center gap-2 cursor-pointer font-semibold',
                variantClasses[variant],
                fullWidth && 'w-full',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
