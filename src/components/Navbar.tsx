import React, { useState } from 'react';

const Navbar = () => {
    return (
        <div className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-8 py-4 pointer-events-none">
            <nav className="max-w-7xl mx-auto glass-card rounded-full px-6 py-3 flex items-center justify-between pointer-events-auto transform-gpu will-change-[backdrop-filter]">
                <a href="#hero" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="size-8 text-primary flex items-center justify-center bg-white/5 rounded-full border border-white/10">
                        <span className="material-symbols-outlined text-xl">water_drop</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">PrePNGit</span>
                </a>
                <div className="hidden md:flex items-center gap-8">
                    <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#features">Features</a>
                    <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#pricing">Pricing</a>
                    <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#contact">Contact</a>
                </div>
                <div className="flex items-center gap-4">
                    {/* Signed In button removed as requested */}
                    <button className="bg-white/10 hover:bg-white/20 text-white text-sm font-bold px-5 py-2 rounded-full border border-white/10 transition-all flex items-center gap-2 cursor-pointer">
                        <span className="material-symbols-outlined text-lg">download</span>
                        <span className="hidden sm:inline">Get App</span>
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
