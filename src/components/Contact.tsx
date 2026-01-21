import React, { useState } from 'react';

const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate sending
        setTimeout(() => {
            setStatus('success');
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 px-4 md:px-8 bg-background border-t border-border">
            <div className="max-w-4xl mx-auto">
                <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Get in Touch</h2>
                            <p className="text-text-secondary text-lg">
                                Have questions about enterprise deployment or custom integrations? Our team is ready to help.
                            </p>
                            
                            <div className="space-y-4 mt-8">
                                <div className="flex items-center gap-4 text-text-secondary">
                                    <div className="size-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                                        <span className="material-symbols-outlined text-white">mail</span>
                                    </div>
                                    <span>hello@prepngit.com</span>
                                </div>
                                <div className="flex items-center gap-4 text-text-secondary">
                                    <div className="size-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                                        <span className="material-symbols-outlined text-white">location_on</span>
                                    </div>
                                    <span>San Francisco, CA</span>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors placeholder:text-white/20"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors placeholder:text-white/20"
                                    placeholder="jane@company.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">Message</label>
                                <textarea 
                                    id="message" 
                                    rows={4}
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors placeholder:text-white/20"
                                    placeholder="How can we help?"
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                disabled={status !== 'idle'}
                                className="w-full py-3 rounded-lg bg-white text-black font-bold hover:bg-gray-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {status === 'idle' && (
                                    <>
                                        <span>Send Message</span>
                                        <span className="material-symbols-outlined text-sm">send</span>
                                    </>
                                )}
                                {status === 'submitting' && (
                                    <span className="animate-pulse">Sending...</span>
                                )}
                                {status === 'success' && (
                                    <>
                                        <span className="material-symbols-outlined text-green-600">check_circle</span>
                                        <span className="text-green-600">Sent Successfully</span>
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
