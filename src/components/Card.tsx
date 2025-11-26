import React from 'react';
import clsx from 'clsx';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    variant?: 'default' | 'gold';
}

export const Card: React.FC<CardProps> = ({ 
    children, 
    className, 
    onClick,
    variant = 'default'
}) => {
    return (
        <div
            className={clsx(
                'glass-card p-5',
                variant === 'gold' && 'glass-card-gold',
                onClick && 'cursor-pointer',
                className
            )}
            onClick={onClick}
        >
            {children}
        </div>
    );
};
