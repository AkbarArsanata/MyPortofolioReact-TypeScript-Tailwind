import React from 'react';
import type { ProjectData } from '@shared/types';

const Resources10: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div>
    <h3 className="text-xl font-semibold text-white mb-3">Resources</h3>
    <p className="text-slate-300">Source: {project.code || 'N/A'}</p>
  </div>
);

export default Resources10;
