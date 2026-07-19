import React from 'react'
type ButtonProps = {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
};

export default function Button({onClick, children}: ButtonProps){
    return (
        <button onClick={onClick}
        className='bg-blue-600 text-white px-4 py-2 rounded'
        >
            {children}
        </button>
    )
}