// src/assets/project/project1/resources.tsx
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
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">FastAPI</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">LangChain</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">ChromaDB</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Sentence Transformers</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">all-mpnet-base-v2</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">RecursiveCharacterTextSplitter</span>
                </div>
            </div>

            {/* Cloud Technologies */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Cloud Infrastructure</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Google Cloud Platform (GCP)</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Vertex AI</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Google Calendar API</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Cloud Run</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Compute Engine VM</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Cloud Storage</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Document AI</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">BigQuery</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Cloud Functions</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Dataflow</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Cloud Logging</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Cloud Monitoring</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Dead-Letter Queue</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">IAM</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Secret Manager</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">VPC</span>
                </div>
            </div>

            {/* Frontend Technologies */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Frontend</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">HTML</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">CSS</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">JavaScript</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">React</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">TypeScript</span>
                </div>
            </div>

            {/* Tools & Development */}
            <div className="bg-linear-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="font-bold text-xl text-green-400 mb-4">Development Tools & Components</h4>
                <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Docker</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Postman</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">VS Code</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Git</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">GitHub</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Terraform</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Langflow</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">Google Service Account</span>
                    <span className="px-3 py-1.5 bg-slate-700 text-green-400 rounded-lg border border-slate-600 text-sm whitespace-nowrap">OAuth 2.0</span>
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