
import React from 'react';

import { useState } from 'react';

// Define the navigation links


export default function TopBar() {
const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Reports', href: '/reports' },

];

    return (
    <>                    <nav className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-teal-600 transition duration-150"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

            
        </>
        );

    }