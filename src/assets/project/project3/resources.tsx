import React from 'react';
import type { ProjectData } from '@shared/types';

interface ProjectResourcesProps {
    project: ProjectData;
}

const ProjectResources: React.FC<ProjectResourcesProps> = ({ project }) => {
    return (
        <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-white mb-4">Project Resources & Technologies</h3>
            <p className="text-slate-400 mb-6">
                Comprehensive list of technologies, platforms, and tools used throughout the project lifecycle.
            </p>

            {/* Backend Technologies */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Backend</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Python</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">TensorFlow</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">MLflow</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Kubernetes</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Docker</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Jenkins</span>
                </div>
            </div>

            {/* Cloud Technologies */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Cloud Infrastructure</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">AWS</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">EC2</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">EKS</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">S3</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Lambda</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Elastic Load Balancer</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">CloudWatch</span>
                </div>
            </div>

            {/* Tools & Development */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Development Tools & Components</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Git</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">GitHub</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Jupyter Notebook</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">VS Code</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">REST API</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">JSON</span>
                </div>
            </div>

            {/* Project Information */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Project Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
                    <div>
                        <p><span className="text-slate-400">Category:</span> {project.category}</p>
                        <p><span className="text-slate-400">Date:</span> {new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <div>
                        <p><span className="text-slate-400">Status:</span> {project.projectStatus || 'N/A'}</p>
                        <p><span className="text-slate-400">Timeline:</span> {project.timeline || 'N/A'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectResources;