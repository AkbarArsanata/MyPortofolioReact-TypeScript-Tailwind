import React from 'react';
import type { ProjectData } from '@shared/types';

interface ProjectDetailProps {
  project: ProjectData;
}

const ProjectDetail: React.FC<ProjectDetailProps> = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white mb-3">ML Model Deployment Architecture</h3>
      <p className="text-slate-400 mb-6">
        Scalable platform with CI/CD pipelines, A/B testing, and performance monitoring for ML models.
      </p>

      {/* Step 1 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">1</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">Model Training & Versioning</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Models are trained using TensorFlow and versioned with MLflow. Each model version is stored with metadata including training metrics, parameters, and dependencies.
            </p>
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">2</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">CI/CD Pipeline Integration</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Jenkins pipeline automates model testing, validation, and deployment. New model versions are deployed to staging for validation before production rollout.
            </p>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">3</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">A/B Testing Framework</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Built-in A/B testing allows comparison of multiple model versions. Traffic is split between models, and performance metrics are tracked to determine optimal model.
            </p>
          </div>
        </div>
      </div>

      {/* Step 4 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">4</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">Production Deployment</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Models are deployed as microservices in Kubernetes clusters. Each model runs in a containerized environment with auto-scaling based on request load.
            </p>
          </div>
        </div>
      </div>

      {/* Step 5 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">5</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">Performance Monitoring</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Real-time monitoring tracks model performance, prediction latency, and accuracy drift. Alerts are triggered when metrics fall below thresholds.
            </p>
          </div>
        </div>
      </div>

      {/* Step 6 */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">6</div>
          <div className="flex-1">
            <h4 className="font-medium text-green-400 mb-2">Model Rollback & Updates</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Automated rollback mechanism reverts to previous model version if performance degrades. New versions can be deployed with zero downtime using blue-green deployment.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Banner */}
      <div className="mt-8 p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg">
        <p className="text-green-400 font-medium">
          🚀 <strong>End-to-End ML Pipeline:</strong> From model training → versioning → CI/CD → A/B testing → deployment → monitoring → rollback - all optimized for reliability and performance.
        </p>
      </div>
    </div>
  );
};

export default ProjectDetail;