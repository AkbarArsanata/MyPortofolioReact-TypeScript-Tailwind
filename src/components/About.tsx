// src/components/About.tsx (Versi Terbaik & Performant — Fokus pada Pengalaman Visual & Pengguna)
import { useState, useEffect, useRef } from 'react';

// Import gambar secara eksplisit
import recommendationSystem from '../assets/project/project1/Recommendation_System.png';
import fallClassification from '../assets/project/project1/Recommendation_System.png';

// Tipe untuk proyek
interface Project {
    src: string;
    title: string;
    desc: string;
    tech: string[];
}

export default function About() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const projects: Project[] = [
        {
            src: recommendationSystem,
            title: "Movie Recommendation System",
            desc: "Personalized content suggestions using collaborative filtering & deep learning",
            tech: [
                "Python", "TensorFlow", "Pandas", "Flask", "Scikit-learn", "Docker", "FastAPI",
                "Redis", "PostgreSQL", "Apache Kafka", "MLflow", "Jupyter", "Celery", "RabbitMQ",
                "MongoDB", "Elasticsearch", "Airflow", "Terraform", "AWS S3", "GCP BigQuery"
            ]
        },
        {
            src: fallClassification,
            title: "Fall Detection AI",
            desc: "Real-time human posture analysis for elderly safety monitoring",
            tech: [
                "Python", "OpenCV", "YOLO", "FastAPI", "Docker", "TensorRT", "PyTorch", "Flask",
                "ONNX", "CUDA", "Kubernetes", "Prometheus", "Grafana", "Nginx", "JWT",
                "SQLAlchemy", "SQLite", "Redis", "OpenTelemetry"
            ]
        }
    ];

    // Animasi fade-in saat scroll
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

    // Loop otomatis slideshow
    useEffect(() => {
        if (isHovering || !isVisible) return;

        const timer = setInterval(() => {
            setCurrentImageIndex(prev => (prev + 1) % projects.length);
        }, 4000); // 4 detik per slide

        return () => clearInterval(timer);
    }, [isHovering, isVisible, projects.length]);

    const handleImageClick = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleDotClick = (index: number) => {
        setCurrentImageIndex(index);
    };

    return (
        <section
            id="about"
            ref={sectionRef}
            className={`py-20 md:py-28 bg-linear-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            {/* Background Pattern — Lebih dinamis */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,rgba(100,116,139,0.1)_1px,transparent_1px),radial-gradient(circle_at_80%_70%,rgba(148,163,184,0.1)_1px,transparent_1px)] bg-size-[200px_200px,150px_150px]"></div>

            {/* Spotlight Effect — Lebih halus */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40vh] bg-linear-to-b from-blue-500/10 via-transparent to-transparent blur-3xl"></div>
                <div className="absolute inset-0 bg-linear-to-br from-slate-900/70 via-transparent to-gray-900/70"></div>
            </div>

            {/* Konten Utama */}
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Badge Intro */}
                    <div className="inline-flex items-center gap-3 mb-8 px-5 py-3 bg-slate-800/60 backdrop-blur-sm rounded-full border border-slate-600 text-slate-300 text-sm font-medium shadow-lg">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span>AI/ML Engineer & Fullstack Developer</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Teks Konten */}
                        <div className="space-y-8">
                            <div className="inline-block mb-6 py-2.5 px-6 bg-slate-800/60 backdrop-blur-sm rounded-2xl text-green-400 font-semibold text-base shadow-sm border border-slate-700">
                                Hello, I'm Akbar
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                <span className="bg-linear-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    Building Intelligent
                                </span>
                                <br />
                                <span className="text-white">Systems That Learn & Adapt</span>
                            </h1>

                            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                                Based in Semarang, Indonesia. I specialize in developing end-to-end AI/ML solutions
                                that bridge the gap between complex algorithms and real-world applications. With
                                <span className="text-green-400 font-semibold"> 1+ years</span> of experience, I create systems
                                that <span className="text-blue-400 font-semibold">analyze</span>,
                                <span className="text-purple-400 font-semibold"> understand</span>, and
                                <span className="text-green-400 font-semibold"> generate</span> actionable insights.
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="#projects"
                                    className="px-8 py-4 bg-linear-to-r from-green-500/20 to-blue-500/20 text-green-400 font-semibold rounded-xl transition-all duration-300 shadow-sm border border-green-500/30 hover:bg-linear-to-r hover:from-green-500/40 hover:to-blue-500/40 hover:text-white hover:shadow-lg cursor-pointer"
                                >
                                    Explore My Work
                                </a>
                                <a
                                    href="#contact"
                                    className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm border border-slate-600 hover:border-slate-500 hover:shadow-lg hover:scale-[1.02]"
                                >
                                    Let's Connect
                                </a>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-700/30">
                                <div className="text-center p-4 bg-slate-800/20 rounded-xl border border-slate-700/20 hover:bg-slate-800/30 transition-all">
                                    <div className="text-2xl font-bold text-green-400">15+</div>
                                    <div className="text-sm text-gray-400">Projects</div>
                                </div>
                                <div className="text-center p-4 bg-slate-800/20 rounded-xl border border-slate-700/20 hover:bg-slate-800/30 transition-all">
                                    <div className="text-2xl font-bold text-blue-400">1+</div>
                                    <div className="text-sm text-gray-400">Years</div>
                                </div>
                                <div className="text-center p-4 bg-slate-800/20 rounded-xl border border-slate-700/20 hover:bg-slate-800/30 transition-all">
                                    <div className="text-2xl font-bold text-purple-400">∞</div>
                                    <div className="text-sm text-gray-400">Learning</div>
                                </div>
                            </div>
                        </div>

                        {/* Showcase Proyek — Lebih Interaktif & UI/UX Terbaik untuk Banyak Tech Stack */}
                        <div className="relative">
                            <div
                                className="relative aspect-square rounded-3xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 p-6 flex items-center justify-center overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500"
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                                onClick={handleImageClick}
                            >
                                {/* Gambar Aktif dengan efek fade */}
                                <div className="absolute inset-0 transition-opacity duration-500">
                                    <img
                                        src={projects[currentImageIndex].src}
                                        alt={projects[currentImageIndex].title}
                                        className="w-full h-full object-cover rounded-2xl"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Overlay saat hover - Lebih Elegan & Rapi */}
                                <div className={`absolute inset-0 bg-linear-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
                                    <div className="flex flex-col h-full justify-between p-8 text-center">
                                        {/* Header */}
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{projects[currentImageIndex].title}</h3>
                                            <p className="text-sm text-gray-300 max-w-md mx-auto">{projects[currentImageIndex].desc}</p>
                                        </div>

                                        {/* Tech Stack - Konsep Baru: Scrollable Card yang Elegant */}
                                        <div className="mt-4">
                                            <h4 className="text-xs uppercase tracking-wider text-slate-400 mb-2">Tech Stack</h4>
                                            {/* Card untuk Tech Stack */}
                                            <div className="mx-auto max-w-[85%] bg-slate-700/40 border border-slate-600 rounded-xl p-3 shadow-inner">
                                                {/* Scrollable List */}
                                                <div className="flex flex-wrap justify-center gap-1.5 max-h-24 overflow-y-auto p-1">
                                                    {projects[currentImageIndex].tech.map((tech, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-2.5 py-1 bg-slate-800/80 text-xs font-medium text-green-400 rounded-md border border-slate-500/30 shadow-sm transition-all hover:bg-slate-700/80"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                                {/* Indikator Overflow: Ikon Informasi */}
                                                {projects[currentImageIndex].tech.length > 5 && (
                                                    <div className="flex justify-center mt-1">
                                                        <div className="flex items-center gap-1 text-xs text-slate-400">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                                            </svg>
                                                            <span>Scroll untuk lihat semua</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* CTA Button */}
                                        <div className="px-6 py-3 bg-linear-to-r from-green-500/90 to-blue-500/90 text-white font-semibold rounded-xl shadow-lg mt-6 inline-block max-w-[70%]">
                                            View Project Details →
                                        </div>
                                    </div>
                                </div>

                                {/* Indikator Dot dengan animasi */}
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                    {projects.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDotClick(index);
                                            }}
                                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentImageIndex
                                                ? 'bg-green-400 scale-150 shadow-lg shadow-green-400/50'
                                                : 'bg-slate-600 hover:bg-slate-400'
                                                }`}
                                            aria-label={`Go to project ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Keterangan tambahan */}
                            <div className="mt-6 flex justify-center">
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <span>Click to explore projects</span>
                                    <div className="flex gap-1">
                                        {projects.map((_, index) => (
                                            <div
                                                key={index}
                                                className={`w-1 h-1 rounded-full transition-all ${index === currentImageIndex ? 'bg-green-400 w-3' : 'bg-slate-600'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}