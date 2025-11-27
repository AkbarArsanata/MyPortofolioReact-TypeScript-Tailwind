import React from 'react';
import type { ProjectData } from '@shared/types';
import { project2Data } from './data';

interface ProjectCardProps {
    project: ProjectData;
    onClick: (project: ProjectData) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
    return (
        <div
            onClick={() => onClick(project)}
            className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 flex flex-col cursor-pointer hover:shadow-xl hover:shadow-slate-800/30 transition-all duration-300 group relative"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onClick(project)}
        >
            <div className="relative rounded-xl overflow-hidden mb-4">
                <div className="aspect-video bg-linear-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                </div>
                {project.featured && (
                    <div className="absolute top-3 right-3">
                        <span className="bg-linear-to-r from-green-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-green-500/50">
                            Featured
                        </span>
                    </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center">
                        <p className="text-sm mb-1">Click for details</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-2 mb-2">
                {/* If the project status is exactly 'Solo Development', show both the status and organization badges */}
                {project.projectStatus === 'Solo Development' ? (
                    <>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/50 border border-orange-400/30">
                            Solo Development
                        </span>
                        {project.organization && (
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-linear-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-blue-500/50 border border-blue-400/30">
                                {project.organization}
                            </span>
                        )}
                    </>
                ) : (
                    <>
                        {/* Show organization if available */}
                        {project.organization && (
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-600 text-white">
                                {project.organization}
                            </span>
                        )}

                        {/* Show project status badge */}
                        {project.projectStatus ? (
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${project.projectStatus === 'Corporate' ? 'bg-blue-600 text-white'
                                : project.projectStatus === 'Capstone' ? 'bg-purple-600 text-white'
                                    : project.projectStatus === 'Research' ? 'bg-yellow-600 text-white'
                                        : project.projectStatus === 'Community' ? 'bg-green-600 text-white'
                                            : project.projectStatus === 'Prototype' ? 'bg-red-600 text-white'
                                                : project.projectStatus === 'Independent' ? 'bg-indigo-600 text-white'
                                                    : project.projectStatus === 'Collaboration' ? 'bg-pink-600 text-white'
                                                        : 'bg-gray-600 text-white'
                                }`}>
                                {project.projectStatus === 'Capstone' ? 'Capstone Project'
                                    : project.projectStatus === 'Collaboration' ? 'Collaboration Project'
                                        : project.projectStatus === 'Independent' ? 'Independent Project'
                                            : project.projectStatus === 'Community' ? 'Professional Project'
                                                : project.projectStatus}
                            </span>
                        ) : null}
                    </>
                )}
            </div>

            <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                    {project.title}
                </h3>
                <p className="text-slate-400 mb-4 flex-1">
                    {project.description}
                </p>

                {project.impactMetrics && project.impactMetrics.length > 0 && (
                    <div className="mb-3">
                        <p className="text-sm font-semibold text-slate-300 mb-2">Impact:</p>
                        <div className="flex flex-wrap gap-2">
                            {project.impactMetrics.map((metric: any, idx: number) => (
                                <span key={idx} className="px-3 py-1 bg-slate-700/60 text-xs text-green-400 rounded-full font-bold border border-slate-600 whitespace-nowrap">
                                    {metric.value} {metric.label}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                <div>
                    <p className="text-sm font-semibold text-white mb-2">Project Scope:</p>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies && project.technologies.length > 0 ? (
                            project.technologies.map((tech: string, idx: number) => (
                                <span key={idx} className="px-3 py-1 bg-slate-700 text-green-400 rounded-full text-xs border border-slate-600 whitespace-nowrap">
                                    {tech}
                                </span>
                            ))
                        ) : (
                            <span className="px-3 py-1 bg-slate-700/60 text-xs text-slate-400 rounded border border-slate-600">No Tech Stack</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Ekspor default komponen dan data
export default ProjectCard;
export { project2Data };