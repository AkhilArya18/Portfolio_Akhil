import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal, Cloud, Shield } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-12 items-center w-full">

                {/* Text Content */}
                <div className="space-y-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 inline-block">
                            Senior Systems Associate @ TCS
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
                            Architecting <br />
                            <span className="text-gradient">Secure Cloud</span> <br />
                            Infrastructures
                        </h1>
                    </motion.div>

                    <motion.p
                        className="text-lg text-slate-600 max-w-lg leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        With over 6 years of experience in AWS & Azure. I help top-tier enterprises build scalable, secure, and resilient cloud environments. Specialized in Identity Management and Network Architecture.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <a href="#projects" className="group px-8 py-4 bg-primary rounded-full font-semibold text-white flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                            View Projects
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="https://linkedin.com/in/akhilesh-sm-3b89b5181/" target="_blank" rel="noopener noreferrer" className="group px-8 py-4 bg-white border border-slate-200 rounded-full font-semibold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                            Connect on LinkedIn
                            <Download className="w-5 h-5 hidden" /> {/* Hidden download per user updated request mostly */}
                        </a>
                    </motion.div>
                </div>

                {/* Visual / 3D Abstract */}
                <motion.div
                    className="relative hidden md:block"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                        {/* Abstract Cards */}
                        <motion.div
                            className="absolute top-1/4 left-0 p-6 glass-card rounded-2xl w-64 z-20"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-600">
                                    <Cloud size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">AWS Certified</h3>
                                    <p className="text-xs text-slate-500">Solutions Architect</p>
                                </div>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="w-4/5 h-full bg-blue-600 rounded-full"></div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute bottom-1/4 right-0 p-6 glass-card rounded-2xl w-64 z-10"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-600">
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Security First</h3>
                                    <p className="text-xs text-slate-500">IAM & Entra ID</p>
                                </div>
                            </div>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] text-slate-400">+</div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Central Code Block Visual */}
                        <div className="absolute inset-4 bg-gradient-to-tr from-gray-900 to-gray-800 rounded-3xl border border-white/5 p-6 font-mono text-sm opacity-60 overflow-hidden transform rotate-3">
                            <div className="flex gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="text-green-400 space-y-2">
                                <p><span className="text-purple-400">const</span> <span className="text-blue-400">cloudEngineer</span> = <span className="text-yellow-400">{`{`}</span></p>
                                <p className="pl-4">name: <span className="text-orange-400">'Akhilesh SM'</span>,</p>
                                <p className="pl-4">skills: [<span className="text-orange-400">'AWS'</span>, <span className="text-orange-400">'Azure'</span>, <span className="text-orange-400">'Terraform'</span>],</p>
                                <p className="pl-4">experience: <span className="text-orange-400">'6+ Years'</span>,</p>
                                <p className="pl-4">status: <span className="text-orange-400">'Open to Work'</span></p>
                                <p className="text-yellow-400">{`}`}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
