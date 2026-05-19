import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center  bg-white">
            <div className="text-center px-6">
                <div className="mb-8">
                    <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-blue-800">
                        404
                    </h1>
         
                </div>
                
                <h2 className="text-3xl font-bold text-black mb-4">
                    Página no encontrada
                </h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    Lo sentimos, la página que estás buscando no existe o ha sido movida.
                </p>

                
            </div>
        </div>
    );
};

export default NotFound;
