import React from 'react';
import type { ProjectData } from '@shared/types';

const Detail10: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div>
    <h3 className="text-xl font-semibold text-white mb-3">Details</h3>
    <p className="text-slate-300">Technologies: {project.technologies.join(', ')}</p>
  </div>
);

export default Detail10;
