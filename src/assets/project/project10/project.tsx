import React from 'react';
import type { ProjectData } from '@shared/types';
import { project10Data } from './data';

interface ProjectCardProps {
    project: ProjectData;
    onClick: (project: ProjectData) => void;
}

const ProjectCard10: React.FC<ProjectCardProps> = ({ project, onClick }) => {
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
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
            </div>

            <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-slate-700 text-green-400 rounded-full text-xs border border-slate-600">{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard10;
export { project10Data };
