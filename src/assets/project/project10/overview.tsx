import React from 'react';
import type { ProjectData } from '@shared/types';

const Overview10: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div>
    <h3 className="text-xl font-semibold text-white mb-3">Overview</h3>
    <p className="text-slate-300">{project.longDescription || project.description}</p>
  </div>
);

export default Overview10;
