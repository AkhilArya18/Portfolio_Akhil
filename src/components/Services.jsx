import React from 'react';
import { motion } from 'framer-motion';
import { Server, ShieldCheck, Globe, Database, Cpu, CloudLightning } from 'lucide-react';

const Services = () => {
    const offerings = [
        {
            icon: <CloudLightning size={32} />,
            title: "Cloud Migration",
            desc: "Seamlessly migrate legacy infrastructure to AWS/Azure with zero downtime strategies."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Identity & Security",
            desc: "Implementation of Entra ID, IAM policies, and Zero Trust architecture for enterprise security."
        },
        {
            icon: <Server size={32} />,
            title: "Infrastructure as Code",
            desc: "Automating deployments using Terraform and CloudFormation for consistent environments."
        },
        {
            icon: <Globe size={32} />,
            title: "Network Architecture",
            desc: "Designing robust VPCs, VPNs, and hybrid connectivity solutions for global scale."
        },
        {
            icon: <Database size={32} />,
            title: "Database Management",
            desc: "Optimizing SQL/NoSQL databases for high availability and performance."
        },
        {
            icon: <Cpu size={32} />,
            title: "DevOps Integration",
            desc: "Streamlining CI/CD pipelines to accelerate release cycles and improve quality."
        }
    ];

    return (
        <section id="services" className="py-20">
            <div className="mb-16">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    What I <span className="text-gradient">Bring to the Table</span>
                </motion.h2>
                <motion.p
                    className="text-slate-600 max-w-2xl text-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    I don't just manage servers; I architect solutions that drive business value, cost efficiency, and operational excellence for top multinational corporations.
                </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offerings.map((item, index) => (
                    <motion.div
                        key={index}
                        className="p-8 rounded-2xl bg-white border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
                        <p className="text-slate-600 leading-relaxed">
                            {item.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
