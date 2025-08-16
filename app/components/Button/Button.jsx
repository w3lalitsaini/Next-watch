import React from 'react';

const Button = ({ name, onClick, className }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`text-black font-semibold border border-black py-2 px-6 rounded-lg 
                hover:bg-blue-600 hover:text-white hover:border-blue-600 duration-500 
                ${className}`}
        >
            {name}
        </button>
    );
};

export default Button;
