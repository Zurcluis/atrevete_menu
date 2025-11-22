import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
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
    return (
        <button
            className={clsx(
                'py-3 px-6 text-base flex items-center justify-center cursor-pointer',
                variant === 'primary' ? 'glass-btn-primary' : 'glass-btn-secondary',
                fullWidth && 'w-full',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
