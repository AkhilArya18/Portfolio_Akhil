import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20">
            <div className="glass-card rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto border border-white/10 relative overflow-hidden">
                {/* Decorative BG */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Ready for the <span className="text-gradient">Next Level?</span>
                </motion.h2>

                <motion.p
                    className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    I am currently available for Senior Cloud Engineering roles at top-tier organizations. Let's discuss how I can add value to your infrastructure.
                </motion.p>

                <motion.div
                    className="flex flex-wrap justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <a href="mailto:akhilarya18@gmail.com" className="flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                        <Mail className="w-5 h-5" />
                        <span className="font-medium">Contact via Email</span>
                    </a>
                    <a href="https://linkedin.com/in/akhilesh-sm-3b89b5181/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 rounded-full bg-white border border-slate-200 text-[#0077b5] hover:bg-slate-50 transition-colors shadow-sm">
                        <Linkedin className="w-5 h-5" />
                        <span className="font-medium">LinkedIn Profile</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
