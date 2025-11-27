// src/assets/project/project1/data.ts
import type { ProjectData } from '../shared/types'; // Pastikan path ke types benar

export const project1Data: ProjectData = {
    id: 'project1',
    title: 'Event Extraction & RAG Chat Assistant',
    description: 'AI system for automated PDF event extraction and Google Calendar syncing, enhanced with a RAG chatbot for context-aware document reasoning',
    longDescription: 'This project is an AI Document Intelligence system that I developed independently over a 4-month period for BPS Kabupaten Rembang.\n\nThe system automates the processing of thousands documents in PDF format and converts them into structured information for institutional schedule management.\n\nThe first stage applies Named Entity Recognition (NER) to extract key elements such as dates, times, locations, agenda details, and related parties. The extracted information is then formatted into a Google Calendar–friendly output, enabling automatic assignment to Google Calendar without manual input.\n\nEach document is further processed through chunking, embedding, and retrieval. The generated embeddings are stored in a vector database and integrated with a Large Language Model (LLM), allowing the system to perform deeper reasoning, understand temporal context, and provide accurate responses through a RAG (Retrieval-Augmented Generation) chatbot.\n\nThis end-to-end pipeline delivers:\n• Efficient automation of thousands of PDF invitation documents\n• Accurate extraction and transformation into Google Calendar–ready events\n• Intelligent search and context-aware reasoning via LLM integration\n• Improved productivity and streamlined agenda management for BPS Kabupaten Rembang',
    image: 'src/assets/project/project1/images/Project Thumbnail.png',
    images: ['/images/project1-1.jpg', '/images/project1-2.jpg', '/images/project1-3.jpg'],
    category: ['frontend', 'backend', 'mlops', 'ai-ml', 'cloud'],
    date: '2025-08-15',
    featured: true,
    projectStatus: 'Solo Development',
    // Organisasi / Klien (Indonesia / English)
    organization: 'Central Statistics Agency',
    timeline: '4 months',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'D3.js'],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'D3.js', 'API Integration'],
    impactMetrics: [
        { value: '40%', label: 'Faster Insights' },
        { value: '25%', label: 'Cost Reduction' }
    ],
    businessValue: 'Streamlined decision-making process and reduced reporting time.',
    features: [
        'Real-time sales tracking',
        'Customer behavior analysis',
        'Inventory management alerts',
        'Customizable reporting'
    ],
    demo: 'https://demo-project1.com',
    code: 'https://github.com/akbar/project1',
    // Tambahkan baris ini:
    videoUrl: ['https://www.youtube.com/watch?v=hEfl_5Vuc90', 'https://www.youtu.com/watch?v=Qg4_X_kijAs', 'https://www.youtu.com/watch?v=Ix6VMGk5tto'],
    order: 2
};