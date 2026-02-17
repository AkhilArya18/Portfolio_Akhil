import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Code, Server } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Azure Entra ID Migration",
            category: "Identity & Security",
            desc: "Migrated 500+ users from on-premise Active Directory to Azure Entra ID. Implemented Hybrid Identity using Azure AD Connect with Password Hash Sync, enabling seamless SSO across 15+ enterprise applications.",
            tech: ["Azure AD", "PowerShell", "SSO", "MFA"],
            icon: <ShieldCheckIcon />
        },
        {
            title: "AWS Serverless API Architecture",
            category: "Cloud Architecture",
            desc: "Designed a highly scalable, event-driven REST API using API Gateway, Lambda, and DynamoDB. Reduced infrastructure costs by 60% compared to EC2-based legacy systems while handling 1M+ requests/month.",
            tech: ["AWS Lambda", "API Gateway", "DynamoDB", "Node.js"],
            icon: <CloudIcon />
        },
        {
            title: "Multi-Region Disaster Recovery",
            category: "DevOps & Infrastructure",
            desc: "Architected a resilient DR strategy across two AWS regions (us-east-1 and us-west-2) using Route53 failover routing and S3 Cross-Region Replication, ensuring an RTO of < 15 minutes.",
            tech: ["Route53", "S3", "Terraform", "CloudWatch"],
            icon: <GlobeIcon />
        }
    ];

    return (
        <section id="projects" className="py-20">
            <motion.h2
                className="text-4xl md:text-5xl font-bold mb-16 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Featured <span className="text-gradient">Projects</span>
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 flex flex-col"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                        <div className="h-48 bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex flex-col justify-between relative overflow-hidden shrink-0">
                            {/* Abstract background blobs for visual flair */}
                            <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-primary/30 blur-3xl rounded-full"></div>

                            <div className="relative z-10 flex justify-between items-start">
                                <span className="text-xs font-bold uppercase tracking-wider text-white/60 bg-black/20 px-2 py-1 rounded">{project.category}</span>
                            </div>
                            <h3 className="relative z-10 text-2xl font-bold mt-auto text-white">{project.title}</h3>
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <p className="text-slate-600 mb-6 text-sm leading-relaxed flex-grow">
                                {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-700">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors mt-auto">
                                View Case Study <ExternalLink size={14} />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

// Helper Icons
const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
)
const CloudIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>
)
const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
)

export default Projects;
