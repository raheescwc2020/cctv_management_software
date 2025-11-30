import React from 'react';  

import TopBar from '@/Components/TopBar'


export default function Header() {
    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-6 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">CCTV Management System</h1>
            </div>
            <TopBar/>
        </header>
    );
}


   