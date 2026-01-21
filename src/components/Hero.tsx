import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = ({ screenshots }: { screenshots: string[] }) => {
    const [currentImage, setCurrentImage] = useState(0);
    const containerRef = useRef<HTMLElement>(null);
    
    // Parallax Effect
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });
    
    const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const yCarousel = useTransform(scrollYProgress, [0, 1], [0, -100]);

    useEffect(() => {
        if (!screenshots || screenshots.length === 0) return;
        
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % screenshots.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [screenshots]);

    const imagesToDisplay = screenshots && screenshots.length > 0 ? screenshots : [];

    return (
        <section ref={containerRef} id="hero" className="flex flex-col items-center justify-center pt-32 pb-24 px-4 md:px-8 relative bg-background overflow-hidden min-h-[120vh]">
            <div className="absolute inset-0 checked-bg pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
            <motion.div style={{ y: yText }} className="max-w-5xl w-full mx-auto relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-surface border border-border text-text-secondary text-xs font-medium hover:border-white/20 transition-colors cursor-default">
                    <span className="text-white">New Release</span>
                    <span className="w-px h-3 bg-border"></span>
                    <span>Version 2.0 Available</span>
                    <ArrowRight className="size-4 ml-1" />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 gradient-text pb-2">
                    Stop Setting Up.<br />
                    Start Creating.
                </h1>
                <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto font-normal leading-relaxed mb-10">
                    The fastest way to start new projects. PrePNGit scaffolds folder structures, gathers assets, and handles Git setup in seconds. Available for Mac, Windows, and Linux.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <button className="h-12 px-8 rounded-md bg-white hover:bg-gray-200 text-black font-medium text-base transition-colors flex items-center justify-center gap-2 min-w-[160px]">
                        <Download className="size-5" />
                        <span>Download App</span>
                    </button>
                    <button className="h-12 px-8 rounded-md bg-black hover:bg-surface border border-border text-white font-medium text-base transition-colors flex items-center justify-center gap-2 min-w-[160px]">
                        <span>View Documentation</span>
                    </button>
                </div>

                {/* Hero Carousel */}
                <motion.div style={{ y: yCarousel }} className="relative w-full max-w-4xl mx-auto aspect-video rounded-xl border border-white/10 shadow-2xl shadow-indigo-500/10 overflow-hidden bg-black/50 group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                    
                    {imagesToDisplay.map((src, index) => (
                        <div 
                            key={src}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                index === currentImage ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <img 
                                src={src} 
                                alt={`PrePNGit Interface ${index + 1}`} 
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                    ))}

                    {/* Carousel Indicators */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                        {imagesToDisplay.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentImage(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                    index === currentImage ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/50'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
