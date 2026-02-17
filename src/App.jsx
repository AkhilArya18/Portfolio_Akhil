import React, { useState } from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Services from './components/Services';

function App() {
    return (
        <div className="relative min-h-screen bg-slate-50 text-slate-900 selection:bg-primary selection:text-white">
            {/* Background Ambience - Light Mode Subtle */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl mix-blend-multiply"></div>
            </div>

            <div className="relative z-10">
                <Navbar />
                <main className="container mx-auto px-4 md:px-8 space-y-24 pb-24">
                    <Hero />
                    <Services />
                    <Experience />
                    <Projects />
                    <Skills />
                    <Certifications />
                    <Contact />
                </main>

                <footer className="border-t border-white/10 py-8 text-center text-white/40 text-sm">
                    <p>© {new Date().getFullYear()} Akhilesh SM. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
