import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 px-4 md:px-8 relative bg-background">
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Simple Pricing</h2>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                        Start for free, upgrade when you need more power.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Free Plan */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 0 }}
                        className="glass-card rounded-2xl p-8 flex flex-col hover:border-white/20 transition-colors"
                    >
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-white">$0</span>
                                <span className="text-text-secondary">/month</span>
                            </div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['10GB Storage', 'Basic Tagging', '1 Team Member', 'Community Support'].map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
                                    <Check className="text-white size-4" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors">
                            Get Started
                        </button>
                    </motion.div>

                    {/* Pro Plan */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="glass-card rounded-2xl p-8 flex flex-col relative border-red-500/50 hover:border-red-500 transition-colors shadow-[0_0_30px_rgba(220,38,38,0.1)]"
                    >
                         <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                            MOST POPULAR
                        </div>
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-white">$29</span>
                                <span className="text-text-secondary">/month</span>
                            </div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['1TB Storage', 'AI Auto-Tagging', '5 Team Members', 'Priority Support', 'API Access'].map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
                                    <Check className="text-red-500 size-4" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-bold transition-all shadow-lg shadow-red-900/20">
                            Start Free Trial
                        </button>
                    </motion.div>

                    {/* Enterprise Plan */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="glass-card rounded-2xl p-8 flex flex-col hover:border-white/20 transition-colors"
                    >
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-white">Custom</span>
                            </div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Unlimited Storage', 'Custom AI Models', 'Unlimited Seats', 'Dedicated Account Manager', 'SSO & Audit Logs'].map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
                                    <Check className="text-white size-4" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors">
                            Contact Sales
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
