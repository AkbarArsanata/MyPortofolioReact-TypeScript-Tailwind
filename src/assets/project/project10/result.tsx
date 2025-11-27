import React from 'react';
import type { ProjectData } from '@shared/types';

const Result10: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div>
    <h3 className="text-xl font-semibold text-white mb-3">Results</h3>
    <p className="text-slate-300">{project.businessValue || 'No results yet'}</p>
  </div>
);

export default Result10;
