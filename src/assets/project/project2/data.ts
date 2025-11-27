import type { ProjectData } from '@shared/types';

export const project2Data: ProjectData = {
    id: 'project2',
    title: 'Tomato Disease Detection',
    description: 'AI-powered platform for early detection of tomato plant diseases using leaf images.',
    longDescription: `This project is a capstone initiative focused on enabling early detection of tomato plant diseases through advanced leaf analysis. The application provides a user-friendly interface accessible via multiple methods, including direct scanning, camera capture, or image upload, making it practical for diverse users.

My Role & Responsibilities:
- End-to-End ML Model Development: Led the complete lifecycle of the machine learning model, ensuring its effectiveness and reliability.
- Model Architecture & Experimentation: Designed and tested the Convolutional Neural Network (CNN) architecture using TensorFlow.
- Model Training & Validation: Conducted rigorous training and validation processes to optimize model performance.
- Cloud Deployment: Successfully deployed the trained model using Google Cloud Run, ensuring scalability and robust access.
- Integrated Chatbot Development: Created and fine-tuned a specialized chatbot for the application.

Technical Implementation Details:
Machine Learning Model:
- Framework: TensorFlow
- Architecture: Convolutional Neural Network (CNN)
- Development Phases:
  - Data Collection & Preprocessing: Gathered and prepared a dataset of tomato leaf images, including both healthy and diseased samples, ensuring data quality and consistency.
  - Model Design & Experimentation: Architected and iteratively refined the CNN model to effectively classify different types of tomato diseases.
  - Training & Validation: Trained the model on the prepared dataset and validated its performance using separate test data to ensure accuracy and generalizability.
  - Deployment: Deployed the final model as a scalable service using Google Cloud Run, allowing seamless integration with the web application.

Integrated Chatbot:
- Functionality: Developed a chatbot integrated directly into the application's user interface.
- Customization: Fine-tuned the chatbot using specific data and instructions, enabling it to answer questions that general Large Language Models (LLMs) cannot.
- Specific Capabilities: The chatbot provides accurate information on topics such as the names of the application's creators and detailed, step-by-step tutorials on how to navigate and use the application's features.`,
    image: 'src/assets/project/project2/images/Projet Thumbnail.png',
    images: ['/images/project3-1.jpg', '/images/project3-2.jpg', '/images/project3-3.jpg'],
    category: ['mlops', 'ai-ml', 'cloud'],
    date: '2025-04-10',
    featured: true,
    projectStatus: 'Capstone',
    organization: 'Dicoding Indonesia',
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
    videoUrl: [
        'https://www.youtube.com/watch?v=WBfhNZbr9qs',
        'https://www.youtube.com/watch?v=VrdujnW9A0Q'
    ],
    order: 2
};