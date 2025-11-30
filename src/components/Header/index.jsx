import React from 'react';
import { NavLink } from 'react-router-dom';
// Using lucide-react for the icon (a standard choice for React apps)
import { Video } from 'lucide-react'; 

export default function Header() {
    return (
        // The header background remains white with shadow
        <header className="bg-white shadow z-10 sticky top-0">
            <div className="container mx-auto px-4 py-4 flex items-center">
                
                {/* NavLink wraps the entire title/icon group.
                  It uses 'mx-auto' on the inner container below to center the content, 
                  and flex-1 on the NavLink allows it to take up available space for centering.
                */}
                <NavLink 
                    to="/" 
                    className="text-gray-800 flex-1 flex justify-center items-center"
                >
                    <div className="flex items-center space-x-3">
                        {/* CCTV Icon */}
                        <Video className="w-6 h-6 text-gray-700" />
                        
                        {/* Heading Text, Centered */}
                        <h1 className="text-2xl font-bold">
                            CCTV Management System
                        </h1>
                    </div>
                </NavLink>

                {/* This empty div acts as a spacer to push the NavLink to the center. 
                    It ensures symmetry if you later add content (like user profile) on the right. */}
                <div className="w-16"> 
                    {/* Placeholder for future right-side elements */}
                </div>
            </div>
        </header>
    );
}