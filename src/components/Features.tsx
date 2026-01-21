import React from 'react';

interface FeaturesProps {
    image1: string;
    image2: string;
    image3: string;
}

const Features = ({ image1, image2, image3 }: FeaturesProps) => {
    return (
        <section className="py-24 px-4 md:px-8 bg-background border-t border-border">
            <div className="max-w-6xl mx-auto flex flex-col gap-24">
                {/* Feature 1 */}
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6 order-2 lg:order-1">
                        <div className="size-10 rounded-md bg-surface border border-border flex items-center justify-center text-white mb-2">
                            <span className="material-symbols-outlined text-xl">bolt</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">Instant Asset Indexing</h2>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Stop waiting for progress bars. PrePNGit scans terabytes of creative assets in milliseconds, displaying them on a responsive pane that feels instant.
                        </p>
                        <div className="pt-4 border-t border-border mt-6">
                            <div className="flex items-center gap-6 text-sm text-text-secondary font-mono">
                                <span className="flex items-center gap-2"><span className="text-white material-symbols-outlined text-sm">check</span> 0ms Latency</span>
                                <span className="flex items-center gap-2"><span className="text-white material-symbols-outlined text-sm">check</span> Rust Native</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-full order-1 lg:order-2">
                        <div className="bg-surface rounded-xl border border-border p-1 overflow-hidden relative shadow-2xl shadow-black/50">
                            <div className="w-full aspect-video rounded-lg bg-cover bg-center overflow-hidden relative grayscale-[50%] hover:grayscale-0 transition-all duration-500" style={{ backgroundImage: `url('${image1}')` }}>
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                    <div className="bg-black/90 border border-border px-4 py-2 rounded flex items-center gap-3">
                                        <span className="material-symbols-outlined text-green-500 text-sm">check_circle</span>
                                        <span className="text-xs font-mono text-white">Indexing Complete</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 w-full order-1">
                        <div className="bg-surface rounded-xl border border-border p-1 overflow-hidden relative shadow-2xl shadow-black/50">
                            <div className="w-full aspect-video rounded-lg bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url('${image2}')` }}>
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <div className="relative w-64 h-32 border border-dashed border-white/20 rounded bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                                        <span className="material-symbols-outlined text-3xl text-white/50">drag_indicator</span>
                                        <span className="text-xs font-mono text-white/50">Drop zone active</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 space-y-6 order-2">
                        <div className="size-10 rounded-md bg-surface border border-border flex items-center justify-center text-white mb-2">
                            <span className="material-symbols-outlined text-xl">layers</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">Cross-App Drag & Drop</h2>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Break down the walls between your tools. Effortlessly move objects from PrePNGit to Photoshop, Figma, or Blender with unified clipboard support.
                        </p>
                        <div className="flex gap-2 pt-2">
                            <span className="px-3 py-1 rounded bg-surface border border-border text-xs text-text-secondary">Photoshop</span>
                            <span className="px-3 py-1 rounded bg-surface border border-border text-xs text-text-secondary">Figma</span>
                            <span className="px-3 py-1 rounded bg-surface border border-border text-xs text-text-secondary">Blender</span>
                        </div>
                    </div>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6 order-2 lg:order-1">
                        <div className="size-10 rounded-md bg-surface border border-border flex items-center justify-center text-white mb-2">
                            <span className="material-symbols-outlined text-xl">auto_awesome</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">AI-Powered Tagging</h2>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Smart organization that feels like magic. Our neural engine analyzes your assets and creates connectivity nodes, so you never lose a file again.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
                            <span className="text-text-secondary">#texture</span>
                            <span className="text-text-secondary">#dark_mode</span>
                            <span className="text-text-secondary">#abstract</span>
                            <span className="text-text-secondary">#vector</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full order-1 lg:order-2">
                        <div className="bg-surface rounded-xl border border-border p-1 overflow-hidden relative shadow-2xl shadow-black/50">
                            <div className="w-full aspect-video rounded-lg bg-cover bg-center overflow-hidden relative opacity-90" style={{ backgroundImage: `url('${image3}')` }}>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="bg-black/80 backdrop-blur border border-white/10 p-3 rounded flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="size-8 bg-surface border border-border rounded flex items-center justify-center">
                                                <span className="material-symbols-outlined text-sm text-text-secondary">image</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-semibold text-white">hero_bg_final.png</span>
                                                <span className="text-[10px] text-text-secondary font-mono">24MB • PNG</span>
                                            </div>
                                        </div>
                                        <div className="text-[10px] font-mono text-white/50 border border-white/10 px-2 py-0.5 rounded">
                                            AI Tagged
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
