import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('submitting');
        // Simulate network request
        setTimeout(() => {
            setFormState('success');
            // Reset after showing success message
            setTimeout(() => {
                setFormState('idle');
            }, 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 px-4 md:px-8 bg-background relative overflow-hidden">
             {/* Background Blobs */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none animate-blob-2"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[100px] pointer-events-none animate-blob-1"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Get in Touch</h2>
                            <p className="text-xl text-text-secondary leading-relaxed">
                                Have questions about enterprise integration? Need a custom demo? Our team is ready to help you optimize your creative pipeline.
                            </p>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                                    <Mail className="size-6" />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium">Email Us</h3>
                                    <p className="text-text-secondary">support@prepngit.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                                    <MapPin className="size-6" />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium">Visit Us</h3>
                                    <p className="text-text-secondary">100 Liquid Lane, San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-white ml-1">Name</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        required
                                        className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                                        placeholder="Jane Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-white ml-1">Email</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        required
                                        className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                                        placeholder="jane@company.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-white ml-1">Message</label>
                                <textarea 
                                    id="message" 
                                    required
                                    rows={4}
                                    className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors resize-none"
                                    placeholder="Tell us about your team's needs..."
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                disabled={formState !== 'idle'}
                                className={`w-full h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                                    formState === 'success' 
                                    ? 'bg-green-500 text-white' 
                                    : 'molten-button text-white hover:scale-[1.02]'
                                } disabled:opacity-70 disabled:cursor-not-allowed`}
                            >
                                {formState === 'idle' && (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="size-4" />
                                    </>
                                )}
                                {formState === 'submitting' && (
                                    <span>Sending...</span>
                                )}
                                {formState === 'success' && (
                                    <>
                                        <span>Message Sent</span>
                                        <CheckCircle className="size-5" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
