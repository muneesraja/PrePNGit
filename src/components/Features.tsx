import React from 'react';
import { FolderGit2, Scissors, Layers, Check, CheckCircle, Image, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeaturesProps {
    image1?: string;
    image2?: string;
    image3?: string;
}

const Features = ({ image1, image2, image3 }: FeaturesProps) => {
    return (
        <section className="py-24 px-4 md:px-8 relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-32">
                {/* Feature 1: Project Scaffolding */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="flex-1 space-y-6 order-2 lg:order-1"
                    >
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <FolderGit2 className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Instant Project Scaffolding</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                            Never manually create folders again. PrePNGit automatically generates your project structure, clones existing templates, and initializes Git with sane defaults so you're ready to work instantly.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <span className="flex items-center gap-2"><Check className="text-white size-4" /> Auto-Folder Gen</span>
                            <span className="flex items-center gap-2"><Check className="text-white size-4" /> Git Init Included</span>
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex-1 w-full order-1 lg:order-2"
                    >
                        <div className="glass-card rounded-2xl p-2 md:p-4 aspect-video relative group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            {image1 ? (
                                <div className="w-full h-full rounded-xl bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url(${image1})` }}>
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <div className="glass-card px-6 py-3 rounded-lg flex items-center gap-4">
                                            <GitBranch className="text-green-500 size-5" />
                                            <span>Repo Initialized</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full h-full rounded-xl bg-gray-800 flex items-center justify-center">
                                    <span className="text-gray-500">Image not loaded</span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Feature 2: Asset Gathering & Snap Cut */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div 
                         initial={{ opacity: 0, x: -50 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true, margin: "-100px" }}
                         transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex-1 w-full order-1"
                    >
                        <div className="glass-card rounded-2xl p-2 md:p-4 aspect-video relative group overflow-hidden">
                            {image2 ? (
                                <div className="w-full h-full rounded-xl bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url(${image2})` }}>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative w-64 h-40 border-2 border-dashed border-primary/50 rounded-lg bg-primary/10 flex flex-col items-center justify-center gap-2 text-primary">
                                            <Scissors className="size-10 text-white/50" />
                                            <span className="text-sm font-mono">Snap Cut Editor</span>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="flex-1 space-y-6 order-2"
                    >
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <Scissors className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Editor & Asset Manager</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                             Gather assets for yourself or clients in one place. Use the built-in "Snap Cut" editor for quick video and picture adjustments before you even import them into your main workflow.
                        </p>
                    </motion.div>
                </div>

                {/* Feature 3: Batch Rendering */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div 
                         initial={{ opacity: 0, x: -50 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true, margin: "-100px" }}
                         transition={{ duration: 0.7 }}
                        className="flex-1 space-y-6 order-2 lg:order-1"
                    >
                        <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-4">
                            <Layers className="size-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Batch Rendering</h2>
                        <p className="text-xl text-text-secondary font-light leading-relaxed">
                            Need to send quick samples? Batch render, rescale, and format multiple assets instantly. Prepare client-ready previews without opening heavy creative software.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex-1 w-full order-1 lg:order-2"
                    >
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
                                                    <span className="text-xs font-bold text-white">preview_batch_01.jpg</span>
                                                    <span className="text-[10px] text-gray-400">Processed • 100%</span>
                                                </div>
                                            </div>
                                            <CheckCircle className="text-primary size-4" />
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Features;
