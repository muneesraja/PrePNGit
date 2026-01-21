import React from 'react';

const CallToAction = () => {
    return (
        <section className="py-32 px-4 bg-background border-t border-border">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Ready to Ship Faster?</h2>
                <p className="text-xl text-text-secondary mb-10 max-w-lg mx-auto">
                    Join thousands of developers and designers who have switched to the high-performance workflow.
                </p>
                <div className="flex flex-col items-center gap-6">
                    <button className="h-12 px-10 rounded-md bg-white hover:bg-gray-200 text-black font-semibold text-base transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                        Start for Free
                    </button>
                    <div className="flex items-center gap-6 text-xs text-text-secondary">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">check</span> No credit card required</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">check</span> 14-day Pro trial</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
