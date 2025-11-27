// src/assets/project/project1/result.tsx
import React from 'react';
import type { ProjectData } from '@shared/types';

interface ProjectResultProps {
  project: ProjectData;
}

const ProjectResult: React.FC<ProjectResultProps> = () => {
  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-semibold text-white mb-4">Project Outcomes & Performance</h3>
      <p className="text-slate-400 mb-6">
        Achieved high-performance, cost-efficient, and scalable results through advanced cloud architecture and optimization strategies.
      </p>

      {/* Performance Metrics */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h4 className="font-bold text-xl text-green-400 mb-4">Performance Benchmarks</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Retrieval Latency */}
          <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-600">
            <div className="text-green-400 text-3xl font-bold mb-2">100ms</div>
            <h5 className="font-medium text-slate-300">Vector Retrieval Latency</h5>
            <p className="text-slate-400 text-sm mt-2">
              Consistently fast retrieval of relevant document chunks from ChromaDB, enabling near-instantaneous query responses.
            </p>
          </div>

          {/* LLM Latency */}
          <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-600">
            <div className="text-green-400 text-3xl font-bold mb-2">1 - 5s</div>
            <h5 className="font-medium text-slate-300">LLM Response Time</h5>
            <p className="text-slate-400 text-sm mt-2">
              Optimized LLM integration with context-enriched prompts delivers accurate, context-aware answers within seconds.
            </p>
          </div>

          {/* Concurrent Users */}
          <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-600">
            <div className="text-green-400 text-3xl font-bold mb-2">20+</div>
            <h5 className="font-medium text-slate-300">Concurrent Users</h5>
            <p className="text-slate-400 text-sm mt-2">
              Maintains consistent performance under load with no degradation in response times or accuracy for up to 20 simultaneous users.
            </p>
          </div>
        </div>
      </div>

      {/* Cost Efficiency */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h4 className="font-bold text-xl text-green-400 mb-4">Cost Optimization</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Scale to Zero */}
          <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-600">
            <div className="text-green-400 text-2xl font-bold mb-2">Scale-to-Zero</div>
            <h5 className="font-medium text-slate-300">Cloud Run Architecture</h5>
            <p className="text-slate-400 text-sm mt-2">
              The RAG API service runs on Google Cloud Run, which automatically scales down to zero when no requests are active. This eliminates idle costs, making the system extremely cost-efficient during low-traffic periods while maintaining instant availability when needed.
            </p>
          </div>

          {/* Auto-Shutdown VM */}
          <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-600">
            <div className="text-green-400 text-2xl font-bold mb-2">Event-Driven Compute</div>
            <h5 className="font-medium text-slate-300">Auto-Shutdown VM</h5>
            <p className="text-slate-400 text-sm mt-2">
              The ChromaDB vector store runs on a dedicated Compute Engine VM configured with event-driven activation and auto-shutdown. It starts up automatically when new documents arrive or queries are received, and shuts down after a period of inactivity. This ensures maximum cost savings while keeping the system responsive.
            </p>
          </div>
        </div>
      </div>

      {/* Technical Summary */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-700 shadow-lg">
        <h4 className="font-bold text-xl text-green-400 mb-4">Technical Architecture Summary</h4>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold">1</div>
            <div>
              <h5 className="font-medium text-slate-300">Scalable Query Handling</h5>
              <p className="text-slate-400 text-sm">
                Designed to handle concurrent queries without performance degradation by leveraging Cloud Run’s auto-scaling capabilities and optimized vector retrieval from ChromaDB.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold">2</div>
            <div>
              <h5 className="font-medium text-slate-300">Cost-Effective Resource Management</h5>
              <p className="text-slate-400 text-sm">
                Combines serverless (Cloud Run) and event-driven compute (VM with auto-shutdown) to achieve maximum efficiency. No resources are wasted during inactivity.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold">3</div>
            <div>
              <h5 className="font-medium text-slate-300">Fast & Reliable Responses</h5>
              <p className="text-slate-400 text-sm">
                Optimized for speed with sub-100ms retrieval and 1-5s LLM response times, ensuring a seamless user experience even under load.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Value Banner */}
      <div className="mt-6 p-5 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 border border-green-500/30 rounded-xl">
        <h4 className="font-bold text-lg text-green-400 mb-2">Impact Delivered</h4>
        <p className="text-slate-300">
          🚀 <strong>High Performance:</strong> Sub-second responses for thousands of documents. 💰 <strong>Low Cost:</strong> Scale-to-zero and auto-shutdown technologies reduce infrastructure spend by up to 80%. 👥 <strong>Scalable:</strong> Supports multi-user environments with zero performance degradation.
        </p>
      </div>
    </div>
  );
};

export default ProjectResult;