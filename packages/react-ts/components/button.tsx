import React from 'react'

type ButtonProps = {
  children: React.ReactNode;
  className?: string
  prefixIcon?: React.ReactNode | null
  onClick: () => void;
};

export function Button({ children, className, prefixIcon = null,  onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded cursor-pointer flex space-x-2 bg-blue-600 text-white dark:text-black w-max dark:bg-white dark:hover:bg-neutral-300 transition-colors duration-500 ease-in-out ${className || ''}`}
    >
        { prefixIcon && 
            <span>
                {prefixIcon}
            </span>
        }
        <span>
            {children}
        </span>   
    </button>
  );
}