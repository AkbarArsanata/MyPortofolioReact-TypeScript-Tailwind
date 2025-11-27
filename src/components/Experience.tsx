import React, { useState, useEffect, useRef } from 'react';

interface Job {
    id: number;
    position: string;
    company: string;
    period: string;
    description: string;
    tech?: string[]; // Opsional, bisa ditampilkan di hover card
    logoPath?: string;
    inProgress: boolean;
}

const Experience: React.FC = () => {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [cardPosition, setCardPosition] = useState<{ top: number; left: number; placement: 'top' | 'bottom' | 'left' | 'right' } | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const nodeRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

    // Data pengalaman, urutan terbalik (baru ke lama)
    const experiences: Job[] = [
        {
            id: 1,
            position: "Senior AI/ML Engineer",
            company: "TechNova AI",
            period: "Jan 2025 - Present",
            description: "Leading the development of a multimodal AI system that integrates vision, language, and generative capabilities. Focus on deploying robust, scalable models in production environments.",
            tech: ["Python", "TensorFlow", "PyTorch", "Docker", "Kubernetes", "AWS SageMaker", "MLflow", "FastAPI", "LangChain", "Terraform", "Prometheus", "Grafana"],
            logoPath: "/assets/logos/technova_ai_logo.png",
            inProgress: true
        },
        {
            id: 2,
            position: "Machine Learning Specialist",
            company: "DataCore Solutions",
            period: "Aug 2024 - Dec 2024",
            description: "Developed and deployed a real-time recommendation engine using deep learning, significantly improving user engagement. Involved in the entire MLOps pipeline.",
            tech: ["Python", "Scikit-learn", "XGBoost", "Apache Kafka", "Airflow", "Docker", "FastAPI", "Redis", "PostgreSQL", "MLflow", "Jupyter", "Terraform"],
            logoPath: "/assets/logos/datacore_logo.png",
            inProgress: false
        },
        {
            id: 3,
            position: "Fullstack AI Developer",
            company: "InnovateX Labs",
            period: "Mar 2024 - Jul 2024",
            description: "Built an end-to-end platform for computer vision tasks, including model training, API development, and a React-based dashboard for model management and monitoring.",
            tech: ["Python", "OpenCV", "YOLO", "Flask", "React", "TypeScript", "TensorFlow", "Docker", "FastAPI", "MongoDB", "Redux", "Tailwind CSS"],
            logoPath: "/assets/logos/innovatex_logo.png",
            inProgress: false
        },
        {
            id: 4,
            position: "Data Engineer & ML Ops",
            company: "CloudStream Analytics",
            period: "Sep 2023 - Feb 2024",
            description: "Designed and maintained ETL pipelines for large-scale data processing. Implemented MLOps practices to streamline model deployment and monitoring.",
            tech: ["Python", "Airflow", "Spark", "Kafka", "Docker", "Kubernetes", "MLflow", "AWS", "Terraform", "SQL", "dbt", "Prometheus"],
            logoPath: "/assets/logos/cloudstream_logo.png",
            inProgress: false
        },
        {
            id: 5,
            position: "Computer Vision Engineer",
            company: "VisionTech Innovations",
            period: "Apr 2023 - Aug 2023",
            description: "Developed a real-time object detection system for industrial automation. Involved in model optimization for edge deployment and performance tuning.",
            tech: ["Python", "OpenCV", "YOLO", "PyTorch", "ONNX", "TensorRT", "CUDA", "Flask", "Docker", "FastAPI", "OpenTelemetry", "Nginx"],
            logoPath: "/assets/logos/visiontech_logo.png",
            inProgress: false
        },
        {
            id: 6,
            position: "Backend & AI Integration Engineer",
            company: "FutureGen Systems",
            period: "Oct 2022 - Mar 2023",
            description: "Integrated machine learning models into existing backend services. Built robust APIs for model inference and managed model versioning.",
            tech: ["Python", "FastAPI", "Flask", "Docker", "Redis", "PostgreSQL", "TensorFlow", "Celery", "RabbitMQ", "JWT", "SQLAlchemy", "MLflow"],
            logoPath: "/assets/logos/futuregen_logo.png",
            inProgress: false
        },
        {
            id: 7,
            position: "Frontend Developer",
            company: "DigitalCraft Studios",
            period: "Jun 2022 - Sep 2022",
            description: "Developed responsive and interactive user interfaces for a SaaS product. Collaborated with designers to ensure high-quality UI/UX implementation.",
            tech: ["React", "TypeScript", "Tailwind CSS", "Jest", "Redux", "GraphQL", "Framer Motion", "Webpack", "ESLint", "Prettier"],
            logoPath: "/assets/logos/digitalcraft_logo.png",
            inProgress: false
        },
        {
            id: 8,
            position: "Data Science Intern",
            company: "Insight Analytics",
            period: "Jan 2022 - May 2022",
            description: "Performed data analysis and built predictive models for customer churn. Created data visualizations and presented findings to stakeholders.",
            tech: ["Python", "Pandas", "Matplotlib", "Scikit-learn", "Jupyter", "SQL", "Tableau", "NumPy"],
            logoPath: "/assets/logos/insight_analytics_logo.png",
            inProgress: false
        },
        {
            id: 9,
            position: "Junior Developer",
            company: "Semarang Tech Hub",
            period: "Aug 2021 - Dec 2021",
            description: "Assisted in developing and maintaining internal tools. Gained foundational experience in software development, version control, and agile methodologies.",
            tech: ["JavaScript", "Node.js", "Express", "MongoDB", "Git", "HTML", "CSS", "Postman"],
            logoPath: "/assets/logos/semarang_tech_hub_logo.png",
            inProgress: false
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const calculateCardPosition = (nodeRef: HTMLDivElement) => {
        const nodeRect = nodeRef.getBoundingClientRect();
        const cardWidth = 320;
        const cardHeight = 240; // Sedikit lebih tinggi untuk info tambahan

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const spaceAbove = nodeRect.top;
        const spaceBelow = viewportHeight - nodeRect.bottom;
        const spaceLeft = nodeRect.left;
        const spaceRight = viewportWidth - nodeRect.right;

        // Prioritaskan: bawah, atas, kanan, kiri
        if (spaceBelow > cardHeight) {
            return { top: nodeRect.bottom + 8, left: nodeRect.left + nodeRect.width / 2, placement: 'bottom' as const };
        } else if (spaceAbove > cardHeight) {
            return { top: nodeRect.top - cardHeight - 8, left: nodeRect.left + nodeRect.width / 2, placement: 'top' as const };
        } else if (spaceRight > cardWidth) {
            return { top: nodeRect.top, left: nodeRect.right + 8, placement: 'right' as const };
        } else if (spaceLeft > cardWidth) {
            return { top: nodeRect.top, left: nodeRect.left - cardWidth - 8, placement: 'left' as const };
        } else {
            return { top: nodeRect.bottom + 8, left: nodeRect.left + nodeRect.width / 2, placement: 'bottom' as const };
        }
    };

    const handleMouseEnter = (jobId: number) => {
        const nodeRef = nodeRefs.current[jobId];
        if (nodeRef) {
            setHoveredId(jobId);
            const position = calculateCardPosition(nodeRef);
            setCardPosition(position);
        }
    };

    const handleMouseLeave = () => {
        setHoveredId(null);
        setCardPosition(null);
    };

    return (
        <section
            id="experience"
            ref={sectionRef}
            className={`py-20 md:py-32 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            {/* Latar Belakang Interaktif */}
            <div className="absolute inset-0 bg-[url('/assets/stars.png')] bg-repeat opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-blue-900/10 to-green-900/10"></div>
            {/* Efek Blur Besar */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px]"></div>
            <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[150px]"></div>
            <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-green-500/5 rounded-full blur-[150px] transform -translate-x-1/2 -translate-y-1/2"></div>
            {/* Partikel Animasi (contoh sederhana) */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-slate-500/10 animate-pulse"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 10 + 2}px`,
                        height: `${Math.random() * 10 + 2}px`,
                        animationDuration: `${Math.random() * 3 + 2}s`,
                        animationDelay: `${Math.random() * 2}s`
                    }}
                ></div>
            ))}

            {/* Spotlight Utama */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-transparent to-gray-900/70"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                            My <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Career Journey</span>
                        </h2>
                        <p className="text-gray-400 text-sm max-w-lg mx-auto">Hover over each milestone to explore the path.</p>
                    </div>

                    {/* Wrapper Horizontal Scroll */}
                    <div className="relative pb-16 pt-8 scroll-smooth scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                        {/* Jalur Timeline */}
                        <div className="flex space-x-16 overflow-x-auto pb-4 relative">
                            {/* Garis Timeline Utama */}
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent transform -translate-y-1/2 z-0"></div>
                            {/* Garis Konektivitas Antara Node */}
                            {experiences.map((_, index) => (
                                index > 0 ? (
                                    <React.Fragment key={`line-${index}`}>
                                        <div className="absolute top-1/2 left-0 w-16 h-0.5 bg-slate-600/50 transform -translate-y-1/2 z-0"></div>
                                    </React.Fragment>
                                ) : null
                            ))}

                            {/* Node dan Info Card */}
                            {experiences.map((job, index) => (
                                <div
                                    key={job.id}
                                    className="flex-shrink-0 w-48 flex flex-col items-center relative z-10"
                                    style={{
                                        transform: `translateY(${Math.sin(index * 0.7) * 15}px)`, // Gelombang lebih dramatis
                                    }}
                                    onMouseEnter={() => handleMouseEnter(job.id)}
                                    onMouseLeave={handleMouseLeave}
                                    ref={el => { nodeRefs.current[job.id] = el; }}
                                >
                                    {/* Node Circle */}
                                    <div className={`
                                        w-20 h-20 rounded-full flex items-center justify-center border-4 transition-all duration-300 mb-4
                                        ${job.inProgress
                                            ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_20px_8px_rgba(59,130,246,0.4)]'
                                            : 'bg-green-900/20 border-green-500 shadow-[0_0_20px_8px_rgba(34,197,94,0.4)]'
                                        }
                                        relative overflow-hidden group
                                    `}>
                                        {/* Sorotan Dalam */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                                        {/* Gambar/Logo */}
                                        <img
                                            src={job.logoPath || `https://via.placeholder.com/48/4F46E5/FFFFFF?text=${job.company.charAt(0)}`}
                                            alt={`${job.company} logo`}
                                            className="w-10 h-10 object-contain z-10 transition-transform duration-300 group-hover:scale-110"
                                        />
                                        {/* Efek Glowing Internal */}
                                        <div className={`absolute inset-0 rounded-full animate-pulse-slow ${job.inProgress ? 'bg-blue-500/10' : 'bg-green-500/10'
                                            }`}></div>
                                    </div>

                                    {/* Info Card */}
                                    <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 w-full text-center shadow-md transition-shadow duration-300 group-hover:shadow-lg">
                                        <h3 className="font-semibold text-white text-base truncate">{job.company}</h3>
                                        <p className="text-slate-300 text-sm truncate">{job.position}</p>
                                        <p className="text-xs text-slate-400 mt-1">{job.period}</p>
                                        <span className={`text-xs px-2.5 py-1 rounded-full mt-2 inline-block ${job.inProgress
                                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                            : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                            }`}>
                                            {job.inProgress ? 'In Progress' : 'Done'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Indikator Scroll */}
                        <div className="mt-8 text-center text-xs text-gray-500 flex items-center justify-center space-x-1">
                            <span className="inline-block w-1.5 h-1.5 bg-stone-500 rounded-full animate-pulse"></span>
                            <p className="mx-2">Follow the path</p>
                            <span className="inline-block w-1.5 h-1.5 bg-stone-500 rounded-full animate-pulse"></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover Card Detail */}
            {hoveredId !== null && cardPosition && (
                <div
                    className={`
                        fixed bg-slate-800/95 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50
                        shadow-2xl shadow-blue-500/10 transition-all duration-300
                        opacity-100 scale-100 pointer-events-auto
                        z-50
                        w-80 max-w-[90vw]
                        transform-gpu
                        ${cardPosition.placement === 'top' ? 'origin-bottom' : ''}
                        ${cardPosition.placement === 'bottom' ? 'origin-top' : ''}
                        ${cardPosition.placement === 'left' ? 'origin-right' : ''}
                        ${cardPosition.placement === 'right' ? 'origin-left' : ''}
                    `}
                    style={{
                        top: `${cardPosition.top}px`,
                        left: `${cardPosition.left}px`,
                        transform: `translate(${cardPosition.placement === 'right' || cardPosition.placement === 'left' ? '0, -25%' : '-50%, 0'})`,
                    }}
                >
                    {experiences.map(job => job.id === hoveredId && (
                        <React.Fragment key={job.id}>
                            <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center overflow-hidden border border-slate-600">
                                    <img
                                        src={job.logoPath || `https://via.placeholder.com/48/4F46E5/FFFFFF?text=${job.company.charAt(0)}`}
                                        alt={`${job.company} logo`}
                                        className="w-6 h-6 object-contain"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{job.position}</h3>
                                    <h4 className="text-blue-400 font-medium">{job.company}</h4>
                                    <p className="text-xs text-slate-400 italic mt-0.5">{job.period}</p>
                                    <div className="mt-1.5">
                                        <span className={`inline-block px-2.5 py-1 text-xs rounded-full ${job.inProgress
                                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                            : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                            }`}>
                                            {job.inProgress ? 'In Progress' : 'Done'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-slate-300 text-sm mt-4">{job.description}</p>
                            {job.tech && job.tech.length > 0 && (
                                <div className="mt-3">
                                    <h5 className="text-xs uppercase tracking-wider text-slate-400 mb-1">Tech Stack</h5>
                                    <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                                        {job.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-1 bg-slate-700/60 text-xs text-green-400 rounded-md border border-slate-500/30"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            )}
        </section>
    );
};

export default Experience;