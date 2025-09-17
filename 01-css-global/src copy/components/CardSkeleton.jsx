// CardSkeleton.jsx
import React from 'react';

const CardSkeleton = () => {
    return (
        <div className="bg-gray-200 rounded-lg shadow-md p-4 animate-pulse">
            <div className="h-40 bg-gray-300 rounded-md mb-4"></div>
            <div className="h-6 bg-gray-300 rounded-md mb-2"></div>
            <div className="h-4 bg-gray-300 rounded-md w-3/4 mb-4"></div>
            <div className="h-10 bg-gray-300 rounded-lg"></div>
        </div>
    );
};

export default CardSkeleton;