import React from 'react';

const Hero = () => {
    return (
        <section id="hero" className="flex flex-col items-center justify-center pt-32 pb-24 px-4 md:px-8 relative bg-background overflow-hidden">
            <div className="absolute inset-0 checked-bg pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
            <div className="max-w-5xl w-full mx-auto relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-surface border border-border text-text-secondary text-xs font-medium hover:border-white/20 transition-colors cursor-default">
                    <span className="text-white">New Release</span>
                    <span className="w-px h-3 bg-border"></span>
                    <span>Version 2.0 Available</span>
                    <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 gradient-text pb-2">
                    Start Every Creative<br />
                    Project in Seconds
                </h1>
                <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto font-normal leading-relaxed mb-10">
                    The asset manager designed for high-velocity teams. <br className="hidden md:block" />Drag, drop, and deploy your creativity with zero latency.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="h-12 px-8 rounded-md bg-white hover:bg-gray-200 text-black font-medium text-base transition-colors flex items-center justify-center gap-2 min-w-[160px]">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        <span>Download App</span>
                    </button>
                    <button className="h-12 px-8 rounded-md bg-black hover:bg-surface border border-border text-white font-medium text-base transition-colors flex items-center justify-center gap-2 min-w-[160px]">
                        <span>View Documentation</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
