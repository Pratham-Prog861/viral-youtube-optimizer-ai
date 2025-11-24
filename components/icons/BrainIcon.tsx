
import React from 'react';

export const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.05.36 2.05.97 2.85L6 12H4c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2.24" />
        <path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 1.05-.36 2.05-.97 2.85L18 12h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2h-2.24" />
        <path d="M15.5 14h-7c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h7c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2z" />
        <path d="M12 14v-2" />
        <path d="M9.5 9.5c.63-.61 1.03-1.46 1.03-2.35" />
        <path d="M14.5 9.5c-.63-.61-1.03-1.46-1.03-2.35" />
    </svg>
);