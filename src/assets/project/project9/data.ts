import type { ProjectData } from '@shared/types';

export const project9Data: ProjectData = {
    id: 'project9',
    title: 'Internal Tools Suite 9',
    description: 'A set of internal tools for operations and reporting.',
    longDescription: 'Internal suite to help operations with reporting, task automation, and monitoring dashboards.',
    image: '/images/project2-thumb.jpg',
    images: ['/images/project2-1.jpg'],
    category: ['backend'],
    date: '2024-05-01',
    featured: false,
    projectStatus: 'Corporate',
    timeline: '2 months',
    technologies: ['Node.js', 'TypeScript', 'Express', 'Postgres'],
    tags: ['Node.js', 'TypeScript', 'Express', 'Postgres'],
    impactMetrics: [{ value: '30%', label: 'Automation Gains' }],
    businessValue: 'Reduced manual work and faster reporting.',
    features: ['APIs for reporting', 'Background workers', 'Auth'],
    demo: '',
    code: '',
    order: 5
};
