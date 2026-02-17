import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
    const roles = [
        {
            company: "Tata Consultancy Services (TCS)",
            role: "Senior System Administrator",
            period: "Jul 2024 - Present",
            location: "Remote",
            desc: [
                "Managed Identity & Access Management (IAM) for enterprise-scale environments using Azure Entra ID and AWS IAM.",
                "Implemented rigorous MFA policies and conditional access rules, enhancing security posture by 40%.",
                "Orchestrated endpoint management for 1000+ devices via Microsoft Intune (MDM/MAM).",
                "Optimized Azure Virtual Machines for performance and cost, achieving significant monthly savings."
            ]
        },
        {
            company: "Arvind Fashions Limited",
            role: "Technical Support Engineer",
            period: "Dec 2021 - May 2023",
            location: "Bangalore, India",
            desc: [
                "Administered IT infrastructure for a major retail brand, ensuring high availability of critical services.",
                "Provisioned and managed AWS resources including EC2 instances and Lambda functions for serverless operations.",
                "Streamlined Active Directory management and group policy implementation across the organization.",
                "Provided L3 technical support for complex hardware and networking issues."
            ]
        },
        {
            company: "ACT FiberNet",
            role: "Network Engineer",
            period: "Nov 2020 - Dec 2021",
            location: "Bangalore, India",
            desc: [
                "Conducted preventive maintenance on large-scale server clusters to ensure 99.9% network uptime.",
                "Configured high-performance routers and switches for optimal data throughput.",
                "Resolved critical network outages and connectivity issues for enterprise clients."
            ]
        }
    ];

    return (
        <section id="experience" className="py-20 relative">
            <motion.h2
                className="text-4xl md:text-5xl font-bold mb-16 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Professional <span className="text-gradient">Journey</span>
            </motion.h2>

            <div className="max-w-4xl mx-auto relative px-4">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

                {roles.map((role, index) => (
                    <motion.div
                        key={index}
                        className={`relative flex flex-col md:flex-row gap-8 mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: index * 0.2 }}
                    >
                        {/* Timeline Dot */}
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1.5 md:-translate-x-2 mt-1.5 hidden md:block shadow-[0_0_0_4px_rgba(255,255,255,1)] ring-1 ring-primary"></div>

                        {/* Content Card */}
                        <div className="w-full md:w-1/2">
                            <div className="glass-card p-6 md:p-8 rounded-2xl border-l-4 border-l-primary hover:-translate-y-1 transition-transform duration-300">
                                <div className="flex flex-col gap-2 mb-4">
                                    <h3 className="text-2xl font-bold text-slate-900">{role.company}</h3>
                                    <h4 className="text-xl text-primary font-medium">{role.role}</h4>
                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {role.period}</span>
                                        <span className="flex items-center gap-1"><MapPin size={14} /> {role.location}</span>
                                    </div>
                                </div>
                                <ul className="space-y-2">
                                    {role.desc.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-600 text-sm md:text-base leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
