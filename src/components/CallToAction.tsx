import React from 'react';
import { Check } from 'lucide-react';

const CallToAction = () => {
    return (
        <section className="py-32 px-4 bg-background border-t border-border">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Ready to Ship Faster?</h2>
                <p className="text-xl text-text-secondary mb-10 max-w-lg mx-auto">
                    Join thousands of developers and designers who have switched to the high-performance workflow.
                </p>
                <div className="flex flex-col items-center gap-6">
                    <div className="flex flex-col w-full max-w-sm gap-4">
                        <button className="molten-button w-full h-14 rounded-xl text-white font-bold text-lg tracking-wide flex items-center justify-center gap-3 shadow-2xl shadow-orange-900/50 cursor-pointer">
                            <span>Download for Mac, Win & Linux</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-text-secondary">
                        <span className="flex items-center gap-1"><Check className="size-3" /> No credit card required</span>
                        <span className="flex items-center gap-1"><Check className="size-3" /> 14-day Pro trial</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
