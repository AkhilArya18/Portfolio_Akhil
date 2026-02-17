import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: "Cloud Platforms",
            skills: ["AWS (EC2, S3, Lambda, VPC)", "Microsoft Azure & Entra ID", "Google Cloud Platform"]
        },
        {
            title: "Identity & Security",
            skills: ["IAM Policy Management", "SSO / MFA Implementation", "Okta Administration", "Zero Trust Security"]
        },
        {
            title: "DevOps & Tools",
            skills: ["Terraform / IaC", "Docker & Kubernetes", "Jenkins / CI/CD", "Git & GitHub"]
        },
        {
            title: "System Administration",
            skills: ["Windows Server", "Linux (RHEL, Ubuntu)", "Active Directory (ADDS)", "Network Configuration (DNS/DHCP)"]
        }
    ];

    return (
        <section id="skills" className="py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">

                {/* Visual Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative hidden md:block"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
                    <div className="relative glass-card p-8 rounded-3xl border border-slate-100 shadow-2xl">
                        <h3 className="text-3xl font-bold mb-6 text-slate-900">Technical Arsenal</h3>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            My toolkit is built for modern, cloud-native environments.
                            I don't just use tools; I integrate them to build cohesive systems.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            {['Reliability', 'Scalability', 'Security', 'Automation'].map((tag, i) => (
                                <div key={i} className="bg-slate-50 rounded-lg p-4 text-center font-bold text-slate-700 border border-slate-200">
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Skills List */}
                <div className="space-y-8">
                    <motion.h2
                        className="text-4xl font-bold mb-8 text-slate-900"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Skills & <span className="text-gradient">Competencies</span>
                    </motion.h2>

                    {skillCategories.map((cat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 className="text-xl font-bold mb-3 text-primary">{cat.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {cat.skills.map((skill, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm hover:bg-slate-50 hover:border-primary/30 transition-all cursor-default text-slate-700 shadow-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
