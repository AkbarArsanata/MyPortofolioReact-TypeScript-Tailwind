import type { ProjectData } from '@shared/types';

export const project3Data: ProjectData = {
    id: 'project3',
    title: 'Machine Learning Model Deployment Platform',
    description: 'Scalable platform for deploying and managing ML models with A/B testing and monitoring capabilities',
    longDescription: 'Comprehensive platform for ML model deployment with CI/CD pipelines, A/B testing, and performance monitoring.',
    image: '/images/project3-thumb.jpg',
    images: ['/images/project3-1.jpg', '/images/project3-2.jpg', '/images/project3-3.jpg'],
    category: ['mlops', 'ai-ml', 'cloud'],
    date: '2025-04-10',
    featured: true,
    projectStatus: 'Corporate',
    organization: 'DataCorp',
    timeline: '5 months',
    technologies: ['Python', 'TensorFlow', 'Kubernetes', 'MLflow', 'Docker'],
    tags: ['MLOps', 'Model Deployment', 'A/B Testing', 'Monitoring'],
    impactMetrics: [
        { value: '70%', label: 'Faster Deployment' },
        { value: '50%', label: 'Cost Reduction' }
    ],
    businessValue: 'Accelerated model deployment and improved model performance tracking.',
    features: [
        'Automated model deployment',
        'A/B testing framework',
        'Performance monitoring',
        'Model versioning'
    ],
    demo: 'https://demo-project3.com',
    code: 'https://github.com/akbar/project3',
    videoUrl: ['https://www.youtube.com/watch?v=example3'],
    order: 3
};