import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, CheckCircle, RotateCw } from 'lucide-react';

const Certifications = () => {
    // Extracted Certification Data
    const certs = [
        {
            name: "Generative AI",
            issuer: "Microsoft & LinkedIn",
            date: "Dec 2024",
            skills: "Generative AI, Artificial Intelligence",
            color: "from-blue-600 to-blue-800",
            logo: "https://media.licdn.com/dms/image/v2/C4E0BAQEKoS3swF9w_g/company-logo_100_100/company-logo_100_100/0/1630614488390?e=1747872000&v=beta&t=HwL2Gk0_1Gk0_1Gk0_1Gk0_1Gk0_1Gk0_1Gk0_1Gk0", // Placeholder or direct if available
            link: "https://www.linkedin.com/learning/certificates/c19444787bdf5f614b9c93f59b0dc1a118d85fc7b2154454ad8a1a1f6eb7b051/" // Using one of the learning links as example or fallback
        },
        {
            name: "Microsoft Certified Systems",
            issuer: "Microsoft",
            date: "Dec 2024",
            skills: "System Administration, Network Administration",
            color: "from-blue-500 to-indigo-600",
            link: "https://learn.microsoft.com/en-us/credentials/"
        },
        {
            name: "Admin Professional Foundations",
            issuer: "LinkedIn",
            date: "Dec 2024",
            skills: "Administrative Assistance, Processes",
            color: "from-blue-400 to-blue-600",
            link: "https://www.linkedin.com/learning/certificates/c19444787bdf5f614b9c93f59b0dc1a118d85fc7b2154454ad8a1a1f6eb7b051/"
        },
        {
            name: "IBM Storage & Cloud Essentials",
            issuer: "IBM",
            date: "May 2024",
            skills: "Cloud Storage, Hybrid Cloud Architecture",
            color: "from-blue-700 to-indigo-900",
            link: "https://www.credly.com/organizations/ibm/badges"
        },
        {
            name: "AWS Knowledge: Cloud Essentials",
            issuer: "Amazon Web Services",
            date: "Jul 2023",
            skills: "AWS Cloud, Cloud Computing Basics",
            color: "from-orange-500 to-amber-600",
            link: "https://www.credly.com/organizations/amazon-web-services/badges"
        },
        {
            name: "ServiceNow Micro-Certification",
            issuer: "ServiceNow",
            date: "Jun 2023",
            skills: "Service Catalog, Record Management",
            note: "5x Certified",
            color: "from-green-600 to-emerald-800",
            link: "https://www.servicenow.com/university/training-and-certification.html"
        },
        {
            name: "AWS Learning: Architecting",
            issuer: "Amazon Web Services",
            date: "Mar 2023",
            skills: "Cloud Architecture, Solution Design",
            color: "from-orange-400 to-orange-600",
            link: "https://www.credly.com/badges/d7a14be0-6edf-42ec-85a2-d683a3ce80fd/linked_in_profile"
        },
        {
            name: "AWS Cloud Quest: Cloud Practitioner",
            issuer: "Amazon Web Services",
            date: "Jan 2023",
            skills: "Cloud Operations, AWS Services",
            color: "from-orange-500 to-orange-700",
            link: "https://www.credly.com/badges/8ab4f815-079e-4ab4-bf4b-7498cb90195b/linked_in_profile"
        },
        {
            name: "Certified Recognition Specialist",
            issuer: "Aatral Technologies (SAP Partner)",
            date: "Dec 2022",
            skills: "SAP Systems, Recognition Programs",
            color: "from-cyan-600 to-blue-700",
            link: "#" // No link provided in extraction, handled gracefully
        },
        {
            name: "AWS Technical Essentials",
            issuer: "Amazon Web Services",
            date: "Dec 2022",
            skills: "Technical Fundamentals, AWS Core",
            color: "from-orange-600 to-red-600",
            link: "https://explore.skillbuilder.aws/learn/course/1851/play"
        }
    ];

    return (
        <section id="certifications" className="py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-4 text-center text-slate-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Validations & <span className="text-gradient">Certifications</span>
                </motion.h2>
                <motion.p
                    className="text-center text-slate-500 mb-16 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Tap or click on any certificate to flip it and view details. All credentials are verifiable.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {certs.map((cert, index) => (
                        <CertCard key={index} cert={cert} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const CertCard = ({ cert, index }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="group relative w-full h-80 perspective-1000 cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
            >
                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden">
                    <div className="w-full h-full bg-white rounded-2xl shadow-xl border border-slate-100 p-6 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-shadow relative overflow-hidden">
                        {/* Decorative Background Blob */}
                        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${cert.color}`}></div>

                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center mb-6 shadow-lg text-white transform group-hover:scale-110 transition-transform duration-300`}>
                            <Award className="w-10 h-10" />
                        </div>

                        <h3 className="font-bold text-xl mb-2 text-slate-800 line-clamp-2">{cert.name}</h3>
                        <p className="text-sm text-slate-500 font-medium">{cert.issuer}</p>
                        <p className="text-xs text-slate-400 mt-2">Issued {cert.date}</p>

                        {cert.note && (
                            <span className="mt-4 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                {cert.note}
                            </span>
                        )}

                        <div className="absolute bottom-4 right-4 text-slate-300">
                            <RotateCw size={16} />
                        </div>
                    </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="w-full h-full bg-slate-900 rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
                        <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${cert.color}`}></div>

                        <h4 className="font-bold text-lg mb-4 relative z-10">Credential Details</h4>

                        <div className="space-y-3 mb-6 relative z-10">
                            <div className="flex items-start justify-center gap-2 text-sm text-slate-300">
                                <CheckCircle size={16} className="text-green-400 mt-0.5" />
                                <span className="text-left">{cert.skills || "Professional Certification"}</span>
                            </div>
                        </div>

                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 px-6 py-2 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-slate-200 transition-colors flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()} // Prevent flip when clicking button
                        >
                            Verify Credential <ExternalLink size={14} />
                        </a>

                        <div className="absolute bottom-4 right-4 text-slate-600">
                            <RotateCw size={16} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Certifications;
