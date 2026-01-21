import React from 'react';
import { Zap, Check, CheckCircle, Grip, Layers, Sparkles, Image } from 'lucide-react';

interface FeaturesProps {
    image1?: string;
    image2?: string;
    image3?: string;
}

const Features = ({ image1, image2, image3 }: FeaturesProps) => {
    return (
        <section className="py-24 px-4 md:px-8 relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-32">
                {/* Feature 1: Right Aligned Image */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex-1 space-y-6 order-2 lg:order-1">
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <Zap className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Instant Asset Indexing</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                            Stop waiting for progress bars. PrePNGit scans terabytes of creative assets in milliseconds, displaying them on a responsive glass pane that feels alive.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <span className="flex items-center gap-2"><Check className="text-white size-4" /> 0ms Latency</span>
                            <span className="flex items-center gap-2"><Check className="text-white size-4" /> Rust Native</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full order-1 lg:order-2">
                        <div className="glass-card rounded-2xl p-2 md:p-4 aspect-video relative group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            {image1 ? (
                                <div className="w-full h-full rounded-xl bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url(${image1})` }}>
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <div className="glass-card px-6 py-3 rounded-lg flex items-center gap-4">
                                            <CheckCircle className="text-green-500 size-5" />
                                            <span>Scanning... 100%</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full h-full rounded-xl bg-gray-800 flex items-center justify-center">
                                    <span className="text-gray-500">Image not loaded</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Feature 2: Left Aligned Image */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex-1 w-full order-1">
                        <div className="glass-card rounded-2xl p-2 md:p-4 aspect-video relative group overflow-hidden">
                            {image2 ? (
                                <div className="w-full h-full rounded-xl bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url(${image2})` }}>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative w-64 h-40 border-2 border-dashed border-primary/50 rounded-lg bg-primary/10 flex flex-col items-center justify-center gap-2 text-primary">
                                            <Grip className="size-10 text-white/50" />
                                            <span className="text-sm font-mono">Drop anywhere</span>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </div>
                    <div className="flex-1 space-y-6 order-2">
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <Layers className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Cross-App Drag & Drop</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                             Break down the walls between your tools. Effortlessly move objects from PrePNGit to Photoshop, Figma, or Blender as if they were one unified liquid workspace.
                        </p>
                    </div>
                </div>

                {/* Feature 3: Right Aligned Image */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex-1 space-y-6 order-2 lg:order-1">
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <Sparkles className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">AI-Powered Tagging</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                            Smart organization that feels like magic. Our neural engine analyzes your assets and creates glowing data nodes of connectivity.
                        </p>
                    </div>
                    <div className="flex-1 w-full order-1 lg:order-2">
                        <div className="glass-card rounded-2xl p-2 md:p-4 aspect-video relative group overflow-hidden">
                            {image3 ? (
                                <div className="w-full h-full rounded-xl bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url(${image3})` }}>
                                     <div className="absolute bottom-4 left-4 right-4">
                                        <div className="glass-card p-3 rounded-lg flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="size-8 bg-gray-800 rounded flex items-center justify-center">
                                                    <Image className="size-4 text-text-secondary" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-bold text-white">hero_bg_final.png</span>
                                                    <span className="text-[10px] text-gray-400">24MB • PNG</span>
                                                </div>
                                            </div>
                                            <Sparkles className="text-primary size-4" />
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
