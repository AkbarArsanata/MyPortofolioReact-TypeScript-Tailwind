// src/assets/certificates/certificatesData.tsx

// Definisikan tipe untuk sertifikat
export interface Certificate {
    id: string; // ID unik untuk setiap sertifikat
    title: string; // Nama sertifikat
    issuer: string; // Penerbit sertifikat (digunakan sebagai badge)
    date: string; // Tanggal (format bebas, nanti diformat di komponen)
    category: 'frontend' | 'backend' | 'ai-ml' | 'deployment' | 'monitoring' | 'cloud' | 'data' | 'other'; // Kategori Baru
    description?: string; // Deskripsi opsional
    duration?: string; // Durasi opsional
    pdfUrl: string; // Path ke file PDF (relatif terhadap public folder)
    thumbnailUrl: string; // Path ke file thumbnail (relatif terhadap public folder) - Ditambahkan
    // badgeColor?: string; // Warna badge opsional (jika ingin warna custom)
}

// --- Fungsi Pembantu untuk Membuat thumbnailUrl ---
const createThumbnailUrl = (pdfUrl: string): string => {
    // Ambil nama file dari pdfUrl (bagian setelah / terakhir)
    const filename = pdfUrl.split('/').pop();
    if (!filename || !filename.toLowerCase().endsWith('.pdf')) {
        console.warn(`Invalid pdfUrl for thumbnail generation: ${pdfUrl}`);
        // Kembalikan path placeholder jika pdfUrl tidak valid
        return '/path/to/your/placeholder-image.png'; // Ganti dengan path placeholder kamu
    }
    // Hapus ekstensi .pdf
    const nameWithoutExt = filename.slice(0, -4);
    // Bangun path thumbnail di folder certificates_data_thumb
    return `/certificates_data_thumb/${nameWithoutExt}.png`; // Ganti .png jika kamu gunakan .jpg
};

// Data sertifikat
export const certificatesData: Certificate[] = [
    // AI/ML
    {
        id: "cert-1-ai",
        title: "Foundations of Artificial Intelligence",
        issuer: "Dicoding",
        date: "2024-01-15",
        category: "ai-ml",
        description: "Introduced to the core concepts and principles of Artificial Intelligence.",
        duration: "10 hours",
        pdfUrl: "/certificates_data/Belajar Dasar AI.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Dasar AI.pdf"), // Ditambahkan
    },
    {
        id: "cert-2-ai",
        title: "Machine Learning for Beginners",
        issuer: "Dicoding",
        date: "2024-02-20",
        category: "ai-ml",
        description: "Introduced to the basics of machine learning, covering common algorithms.",
        duration: "75 hours",
        pdfUrl: "/certificates_data/Belajar Machine Learning untuk Pemula.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Machine Learning untuk Pemula.pdf"), // Ditambahkan
    },
    {
        id: "cert-3-ai",
        title: "Machine Learning Development Pro",
        issuer: "Dicoding",
        date: "2024-03-10",
        category: "ai-ml",
        description: "Developed practical skills in building and deploying machine learning models for real-world scenarios.",
        duration: "90 hours",
        pdfUrl: "/certificates_data/Belajar Pengembangan Machine Learning.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Pengembangan Machine Learning.pdf"), // Ditambahkan
    },
    {
        id: "cert-4-ai",
        title: "Applied Machine Learning Specialist",
        issuer: "Dicoding",
        date: "2024-04-05",
        category: "ai-ml",
        description: "Applied advanced machine learning techniques to solve practical problems, demonstrating proficiency in real-world implementations.",
        duration: "40 hours",
        pdfUrl: "/certificates_data/Machine Learning Terapan.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Machine Learning Terapan.pdf"), // Ditambahkan
    },
    {
        id: "cert-5-ai",
        title: "Binary Classification Techniques",
        issuer: "DQLab",
        date: "2024-05-25",
        category: "ai-ml",
        description: "Mastered binary classification algorithms and their application in predictive modeling.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Binary Classification.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Binary Classification.pdf"), // Ditambahkan
    },
    {
        id: "cert-6-ai",
        title: "CART Decision Tree Implementation",
        issuer: "DQLab",
        date: "2024-06-18",
        category: "ai-ml",
        description: "Implemented Decision Tree models using the CART algorithm, gaining practical experience in classification and regression.",
        duration: "1 hours",
        pdfUrl: "/certificates_data/Implementasi Decision Tree dengan CART .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Implementasi Decision Tree dengan CART .pdf"), // Ditambahkan
    },
    {
        id: "cert-7-ai",
        title: "Random Forest Decision Tree Mastery",
        issuer: "DQLab",
        date: "2024-07-12",
        category: "ai-ml",
        description: "Applied Random Forest algorithms to build robust decision tree models for improved predictive accuracy.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/Implementasi Decision Tree dengan Random Forest.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Implementasi Decision Tree dengan Random Forest.pdf"), // Ditambahkan
    },
    {
        id: "cert-8-ai",
        title: "Python for AI Applications",
        issuer: "DQLab",
        date: "2024-08-01",
        category: "ai-ml",
        description: "Explored the synergy of Python and AI, learning to leverage Python for artificial intelligence projects.",
        duration: "3 hours",
        pdfUrl: "/certificates_data/Guide to Learn Python With AI.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Guide to Learn Python With AI.pdf"), // Ditambahkan
    },
    {
        id: "cert-9-ai",
        title: "Python K-Means Clustering",
        issuer: "DQLab",
        date: "2024-08-15",
        category: "ai-ml",
        description: "Implemented the K-Means clustering algorithm in Python for effective data segmentation and pattern recognition.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Machine Learning Algoritma K-Means dengan Python .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Machine Learning Algoritma K-Means dengan Python .pdf"), // Ditambahkan
    },
    {
        id: "cert-10-ai",
        title: "Python Machine Learning Primer",
        issuer: "DQLab",
        date: "2024-09-01",
        category: "ai-ml",
        description: "Introduced to the fundamentals of machine learning with Python, covering key algorithms and applications.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Machine Learning With Python for Beginner.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Machine Learning With Python for Beginner.pdf"), // Ditambahkan
    },
    {
        id: "cert-11-ai",
        title: "Python Linear Regression Models",
        issuer: "DQLab",
        date: "2024-09-20",
        category: "ai-ml",
        description: "Explored and implemented Linear Regression models in Python for predictive analytics.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Mengenal Model Regresi Linear Pada Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Mengenal Model Regresi Linear Pada Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-12-ai",
        title: "CART Algorithm Key Metrics",
        issuer: "DQLab",
        date: "2024-10-05",
        category: "ai-ml",
        description: "Understood and applied crucial metrics for evaluating the performance of CART algorithms in machine learning.",
        duration: "6 hours",
        pdfUrl: "/certificates_data/Metrik Penting pada Algoritma CART.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Metrik Penting pada Algoritma CART.pdf"), // Ditambahkan
    },
    {
        id: "cert-13-ai",
        title: "Random Forest Algorithm Metrics",
        issuer: "DQLab",
        date: "2024-10-18",
        category: "ai-ml",
        description: "Gained insights into important metrics for assessing the effectiveness of Random Forest models.",
        duration: "3 hours",
        pdfUrl: "/certificates_data/Metrik Penting pada Algoritma Random Forest .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Metrik Penting pada Algoritma Random Forest .pdf"), // Ditambahkan
    },
    {
        id: "cert-14-ai",
        title: "K-Means Clustering Statistical Metrics",
        issuer: "DQLab",
        date: "2024-11-02",
        category: "ai-ml",
        description: "Explored key statistical metrics for evaluating and optimizing K-Means clustering algorithms.",
        duration: "3 hours",
        pdfUrl: "/certificates_data/Metrik Statistik Penting pada Algoritma Clustering K-Means.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Metrik Statistik Penting pada Algoritma Clustering K-Means.pdf"), // Ditambahkan
    },
    {
        id: "cert-15-ai",
        title: "Multiclass Classification with Python",
        issuer: "DQLab",
        date: "2024-11-15",
        category: "ai-ml",
        description: "Implemented Multiclass Classification using Multinomial Naive Bayes and k-Nearest Neighbors algorithms.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Multiclass Classification dengan Algoritma Multinomial Naive Bayes dan kNearest Neighbors.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Multiclass Classification dengan Algoritma Multinomial Naive Bayes dan kNearest Neighbors.pdf"), // Ditambahkan
    },
    {
        id: "cert-16-ai",
        title: "Python Machine Learning Introduction",
        issuer: "DQLab",
        date: "2024-11-28",
        category: "ai-ml",
        description: "Received an essential introduction to machine learning principles and their implementation using Python.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Pengantar Machine Learning dengan Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Pengantar Machine Learning dengan Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-17-ai",
        title: "ML Training & Testing Sets Explained",
        issuer: "DQLab",
        date: "2024-12-10",
        category: "ai-ml",
        description: "Understood the crucial concepts of training and testing sets in machine learning for model evaluation.",
        duration: "6 hours",
        pdfUrl: "/certificates_data/Training Set dan Testing Set pada Machine Learning .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Training Set dan Testing Set pada Machine Learning .pdf"), // Ditambahkan
    },
    {
        id: "cert-18-ai",
        title: "Generative AI with Copilot in Bing",
        issuer: "Microsoft",
        date: "2024-12-20",
        category: "ai-ml",
        description: "Explored the capabilities of generative AI and its practical applications using Copilot in Bing.",
        duration: "3 hours",
        pdfUrl: "/certificates_data/Explore generative AI with Copilot in Bing.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Explore generative AI with Copilot in Bing.pdf"), // Ditambahkan
    },
    {
        id: "cert-19-ai",
        title: "Generative AI Fundamentals",
        issuer: "Microsoft",
        date: "2025-01-05",
        category: "ai-ml",
        description: "Acquired foundational knowledge in generative AI, understanding its core concepts and potential.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Fundamental generative AI.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Fundamental generative AI.pdf"), // Ditambahkan
    },
    {
        id: "cert-20-ai",
        title: "AI Engineering Masterclass",
        issuer: "Udemy",
        date: "2025-01-20",
        category: "ai-ml",
        description: "Achieved expert-level proficiency in AI engineering, covering end-to-end AI system development.",
        duration: "31 hours",
        pdfUrl: "/certificates_data/AI Engineering Masterclass From Zero to AI Hero.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/AI Engineering Masterclass From Zero to AI Hero.pdf"), // Ditambahkan
    },
    {
        id: "cert-21-ai",
        title: "AI Foundations for Decision Makers",
        issuer: "Udemy",
        date: "2025-02-01",
        category: "ai-ml",
        description: "Equipped with essential AI knowledge, from basics to Large Language Models (LLMs), for informed decision-making.",
        duration: "6.5 hours",
        pdfUrl: "/certificates_data/AI Foundations for Decision Makers From Zero to LLMs.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/AI Foundations for Decision Makers From Zero to LLMs.pdf"), // Ditambahkan
    },
    {
        id: "cert-22-ai",
        title: "Generative AI Master: NLP & Transformers",
        issuer: "Udemy",
        date: "2025-02-15",
        category: "ai-ml",
        description: "Mastered advanced Generative AI techniques, including NLP and Transformers, for cutting-edge AI solutions.",
        duration: "41 hours",
        pdfUrl: "/certificates_data/Generative AI Masters 2025 NLP, Transformers & Gen AI.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Generative AI Masters 2025 NLP, Transformers & Gen AI.pdf"), // Ditambahkan
    },
    {
        id: "cert-23-ai",
        title: "RAG in Azure with OpenAI & ChatGPT",
        issuer: "Udemy",
        date: "2025-02-28",
        category: "ai-ml",
        description: "Implemented Retrieval-Augmented Generation (RAG) in Azure using OpenAI and ChatGPT LLM models for advanced AI applications.",
        duration: "1 hours",
        pdfUrl: "/certificates_data/RAG in Azure with OpenAI and ChatGPT LLM model.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/RAG in Azure with OpenAI and ChatGPT LLM model.pdf"), // Ditambahkan
    },

    // Data
    {
        id: "cert-1-data",
        title: "Python Data Analysis Expert",
        issuer: "Dicoding",
        date: "2024-03-10",
        category: "data",
        description: "Mastered data analysis techniques using Python.",
        duration: "32 hours",
        pdfUrl: "/certificates_data/Belajar Analisis Data dengan Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Analisis Data dengan Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-2-data",
        title: "Data Science Fundamentals",
        issuer: "Dicoding",
        date: "2024-03-25",
        category: "data",
        description: "Gained a solid understanding of fundamental data science concepts, from data collection to basic modeling.",
        duration: "11 hours",
        pdfUrl: "/certificates_data/Belajar Dasar Data Science.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Dasar Data Science.pdf"), // Ditambahkan
    },
    {
        id: "cert-3-data",
        title: "Essential Data Visualization",
        issuer: "Dicoding",
        date: "2024-04-10",
        category: "data",
        description: "Developed skills in creating impactful and insightful data visualizations to communicate complex information effectively.",
        duration: "16 hours",
        pdfUrl: "/certificates_data/Belajar Dasar Visualisasi Data.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Dasar Visualisasi Data.pdf"), // Ditambahkan
    },
    {
        id: "cert-4-data",
        title: "Fundamental Data Processing",
        issuer: "Dicoding",
        date: "2024-05-01",
        category: "data",
        description: "Acquired foundational knowledge in data processing techniques, essential for preparing data for analysis and modeling.",
        duration: "60 hours",
        pdfUrl: "/certificates_data/Belajar Fundamental Pemrosesan Data.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Fundamental Pemrosesan Data.pdf"), // Ditambahkan
    },
    {
        id: "cert-5-data",
        title: "SQL Database Fundamentals",
        issuer: "Dicoding",
        date: "2024-04-05",
        category: "data",
        description: "Acquired foundational skills in SQL for effective database management and data querying.",
        duration: "11 hours",
        pdfUrl: "/certificates_data/SQL.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/SQL.pdf"), // Ditambahkan
    },
    {
        id: "cert-6-data",
        title: "Dibimbing Data Science Mastery",
        issuer: "Dibimbing",
        date: "2024-06-01",
        category: "data",
        description: "Completed a comprehensive Data Science Bootcamp, gaining hands-on experience in various data science methodologies and tools.",
        duration: "2 weeks",
        pdfUrl: "/certificates_data/Data Science Bootcamp.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Science Bootcamp.pdf"), // Ditambahkan
    },
    {
        id: "cert-7-data",
        title: "Pandas Data Manipulation Part 1",
        issuer: "DQLab",
        date: "2024-06-15",
        category: "data",
        description: "Gained foundational skills in data manipulation using Pandas, covering essential techniques for data preprocessing.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Data Manipulation with Pandas - Part 1 .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Manipulation with Pandas - Part 1 .pdf"), // Ditambahkan
    },
    {
        id: "cert-8-data",
        title: "Pandas Data Manipulation Part 2",
        issuer: "DQLab",
        date: "2024-06-25",
        category: "data",
        description: "Advanced data manipulation techniques with Pandas, enabling complex data transformations and analysis.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Data Manipulation with Pandas - Part 2 .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Manipulation with Pandas - Part 2 .pdf"), // Ditambahkan
    },
    {
        id: "cert-9-data",
        title: "Python Data Quality Essentials",
        issuer: "DQLab",
        date: "2024-07-05",
        category: "data",
        description: "Learned to assess and improve data quality using Python, ensuring reliable data for analysis.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/Data Quality with Python for Beginner.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Quality with Python for Beginner.pdf"), // Ditambahkan
    },
    {
        id: "cert-10-data",
        title: "DQLab Data Science Core",
        issuer: "DQLab",
        date: "2024-07-15",
        category: "data",
        description: "Solidified foundational data science knowledge through practical exercises and real-world case studies.",
        duration: "11 hours",
        pdfUrl: "/certificates_data/Data Science Fundamentals.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Science Fundamentals.pdf"), // Ditambahkan
    },
    {
        id: "cert-11-data",
        title: "Plotnine Data Visualization Master",
        issuer: "DQLab",
        date: "2024-07-25",
        category: "data",
        description: "Proficient in creating sophisticated and aesthetically pleasing data visualizations using the Plotnine library.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Data Visualization using Plotnine .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Visualization using Plotnine .pdf"), // Ditambahkan
    },
    {
        id: "cert-12-data",
        title: "Matplotlib Visualization Part 1",
        issuer: "DQLab",
        date: "2024-08-05",
        category: "data",
        description: "Introduced to data visualization with Matplotlib, covering basic plotting techniques in Python.",
        duration: "13 hours",
        pdfUrl: "/certificates_data/Data Visualization with Python Matplotlib for Beginner - Part 1 .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Visualization with Python Matplotlib for Beginner - Part 1 .pdf"), // Ditambahkan
    },
    {
        id: "cert-13-data",
        title: "Matplotlib Visualization Part 2",
        issuer: "DQLab",
        date: "2024-08-15",
        category: "data",
        description: "Enhanced Matplotlib skills, creating more complex and customized data visualizations with Python.",
        duration: "12 hours",
        pdfUrl: "/certificates_data/Data Visualization with Python Matplotlib for Beginner - Part 2.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Visualization with Python Matplotlib for Beginner - Part 2.pdf"), // Ditambahkan
    },
    {
        id: "cert-14-data",
        title: "Python Data Wrangling Expert",
        issuer: "DQLab",
        date: "2024-08-25",
        category: "data",
        description: "Mastered the art of data wrangling in Python, transforming raw data into a usable format for analysis.",
        duration: "9 hours",
        pdfUrl: "/certificates_data/Data Wrangling Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Wrangling Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-15-data",
        title: "Python EDA for Beginners",
        issuer: "DQLab",
        date: "2024-09-05",
        category: "data",
        description: "Learned fundamental Exploratory Data Analysis (EDA) techniques using Python to uncover insights from data.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Exploratory Data Analysis with Python for Beginner.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Exploratory Data Analysis with Python for Beginner.pdf"), // Ditambahkan
    },
    {
        id: "cert-16-data",
        title: "Python Data Visualization Foundations",
        issuer: "DQLab",
        date: "2024-09-15",
        category: "data",
        description: "Built a strong foundation in data visualization using Python, enabling clear and effective data storytelling.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Fundamental Data Visualization with Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Fundamental Data Visualization with Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-17-data",
        title: "SQL Fundamentals for Data",
        issuer: "DQLab",
        date: "2024-09-25",
        category: "data",
        description: "Developed essential SQL skills for managing and querying databases, crucial for any data professional.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/Fundamental SQL.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Fundamental SQL.pdf"), // Ditambahkan
    },
    {
        id: "cert-18-data",
        title: "Statistical Data Types Explained",
        issuer: "DQLab",
        date: "2024-10-05",
        category: "data",
        description: "Gained a clear understanding of various data types in statistics and their implications for analysis.",
        duration: "11 hours",
        pdfUrl: "/certificates_data/Jenis Data pada Statistik.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Jenis Data pada Statistik.pdf"), // Ditambahkan
    },
    {
        id: "cert-19-data",
        title: "Normal Distribution with Python",
        issuer: "DQLab",
        date: "2024-10-15",
        category: "data",
        description: "Understood and applied the concept of Normal Distribution using Python for statistical analysis.",
        duration: "13 hours",
        pdfUrl: "/certificates_data/Mengenal Distribusi Normal dengan Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Mengenal Distribusi Normal dengan Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-20-data",
        title: "Statistical Data Visualization",
        issuer: "DQLab",
        date: "2024-10-25",
        category: "data",
        description: "Developed skills in visualizing statistical data to effectively communicate trends and insights.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Mengenal Visualisasi Data Statistik.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Mengenal Visualisasi Data Statistik.pdf"), // Ditambahkan
    },
    {
        id: "cert-21-data",
        title: "Python REGEX for Text Data",
        issuer: "DQLab",
        date: "2024-11-05",
        category: "data",
        description: "Mastered the use of Regular Expressions (REGEX) in Python for processing and analyzing unstructured text data.",
        duration: "13 hours",
        pdfUrl: "/certificates_data/Mengolah Data Teks Unstructured dengan REGEX pada Python .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Mengolah Data Teks Unstructured dengan REGEX pada Python .pdf"), // Ditambahkan
    },
    {
        id: "cert-22-data",
        title: "Python Data Storytelling & Visualization",
        issuer: "DQLab",
        date: "2024-11-15",
        category: "data",
        description: "Learned to craft compelling data narratives through effective visualization techniques using Python.",
        duration: "10 hours",
        pdfUrl: "/certificates_data/Pengantar Storytelling dengan Visualisasi menggunakan Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Pengantar Storytelling dengan Visualisasi menggunakan Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-23-data",
        title: "Data Scientist in Retail Insights",
        issuer: "DQLab",
        date: "2024-11-25",
        category: "data",
        description: "Gained an understanding of the Data Scientist role through a practical retail case study, applying data to business problems.",
        duration: "8 hours",
        pdfUrl: "/certificates_data/Perkenalan Data Scientist dengan Cerita Kasus Retail .pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Perkenalan Data Scientist dengan Cerita Kasus Retail .pdf"), // Ditambahkan
    },
    {
        id: "cert-24-data",
        title: "Population and Sampling Methods",
        issuer: "DQLab",
        date: "2024-12-05",
        category: "data",
        description: "Understood the concepts of population and sampling in statistics, crucial for accurate data analysis.",
        duration: "9 hours",
        pdfUrl: "/certificates_data/Populasi dan Sampel.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Populasi dan Sampel.pdf"), // Ditambahkan
    },
    {
        id: "cert-25-data",
        title: "Python for Data Pros: Beginner Part 1",
        issuer: "DQLab",
        date: "2024-12-15",
        category: "data",
        description: "Introduced to Python for data professionals, covering foundational concepts and tools for data handling.",
        duration: "6 hours",
        pdfUrl: "/certificates_data/Python for Data Professional Beginner - Part 1.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Python for Data Professional Beginner - Part 1.pdf"), // Ditambahkan
    },
    {
        id: "cert-26-data",
        title: "Python for Data Pros: Beginner Part 2",
        issuer: "DQLab",
        date: "2024-12-25",
        category: "data",
        description: "Continued learning Python for data professionals, expanding on fundamental concepts and practical applications.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/Python for Data Professional Beginner - Part 2.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Python for Data Professional Beginner - Part 2.pdf"), // Ditambahkan
    },
    {
        id: "cert-27-data",
        title: "Python for Data Pros: Beginner Part 3",
        issuer: "DQLab",
        date: "2025-01-05",
        category: "data",
        description: "Completed the beginner series on Python for data professionals, solidifying skills in data manipulation and analysis.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Python for Data Professional Beginner - Part 3.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Python for Data Professional Beginner - Part 3.pdf"), // Ditambahkan
    },
    {
        id: "cert-28-data",
        title: "Python Fundamentals for Data Science",
        issuer: "DQLab",
        date: "2025-01-15",
        category: "data",
        description: "Built a strong foundation in Python programming, specifically tailored for data science applications.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Python Fundamental For Data Science.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Python Fundamental For Data Science.pdf"), // Ditambahkan
    },
    {
        id: "cert-29-data",
        title: "R Programming Fundamentals",
        issuer: "DQLab",
        date: "2025-01-25",
        category: "data",
        description: "Mastered the fundamental concepts of R programming for statistical computing and data analysis.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/R Fundamental.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/R Fundamental.pdf"), // Ditambahkan
    },
    {
        id: "cert-30-data",
        title: "Python Statistics for Data Science Part 1",
        issuer: "DQLab",
        date: "2025-02-05",
        category: "data",
        description: "Introduced to statistical analysis using Python for data science, covering descriptive statistics.",
        duration: "7 hours",
        pdfUrl: "/certificates_data/Statistic using Python for Data Science - Part 1.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Statistic using Python for Data Science - Part 1.pdf"), // Ditambahkan
    },
    {
        id: "cert-31-data",
        title: "Python Statistics for Data Science Part 2",
        issuer: "DQLab",
        date: "2025-02-15",
        category: "data",
        description: "Advanced statistical analysis with Python for data science, including inferential statistics and hypothesis testing.",
        duration: "4 hours",
        pdfUrl: "/certificates_data/Statistic using Python for Data Science - Part 2.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Statistic using Python for Data Science - Part 2.pdf"), // Ditambahkan
    },
    {
        id: "cert-32-data",
        title: "Measures of Central Tendency",
        issuer: "DQLab",
        date: "2025-02-25",
        category: "data",
        description: "Gained a comprehensive understanding of measures of central tendency in data analysis.",
        duration: "5 hours",
        pdfUrl: "/certificates_data/Ukuran Data Pemusatan.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Ukuran Data Pemusatan.pdf"), // Ditambahkan
    },
    {
        id: "cert-33-data",
        title: "Measures of Data Variation",
        issuer: "DQLab",
        date: "2025-03-05",
        category: "data",
        description: "Explored and applied various measures of data variation to understand data spread and distribution.",
        duration: "13 hours",
        pdfUrl: "/certificates_data/Ukuran Data Variasi.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Ukuran Data Variasi.pdf"), // Ditambahkan
    },
    {
        id: "cert-34-data",
        title: "Power BI Development Starter",
        issuer: "Microsoft",
        date: "2025-03-15",
        category: "data",
        description: "Initiated journey in Power BI, learning to build interactive dashboards and reports for business intelligence.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Get started building with power BI.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Get started building with power BI.pdf"), // Ditambahkan
    },

    // DevOps (disebut sebagai Deployment)
    {
        id: "cert-1-deployment",
        title: "Machine Learning Opeartions(MLOPS)",
        issuer: "Dicoding",
        date: "2024-05-25",
        category: "deployment",
        description: "Mastered MLOps principles for scalable ML systems.",
        duration: "90 hours",
        pdfUrl: "/certificates_data/Machine Learning Operations(MLOPS).pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Machine Learning Operations(MLOPS).pdf"), // Ditambahkan
    },
    {
        id: "cert-2-deployment",
        title: "Building Machine Learning Systems",
        issuer: "Dicoding",
        date: "2024-06-10",
        category: "deployment",
        description: "Trained in building effective machine learning systems with automation and scalability.",
        duration: "80 hours",
        pdfUrl: "/certificates_data/Membangun Sistem Machine Learning.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Membangun Sistem Machine Learning.pdf"), // Ditambahkan
    },

    // Software Development (disebut sebagai Frontend/Backend)
    {
        id: "cert-1-frontend",
        title: "Software Development Fundamentals",
        issuer: "Dicoding",
        date: "2024-07-01",
        category: "frontend", // atau 'backend' jika lebih spesifik
        description: "Established a strong base in programming principles, crucial for aspiring software developers and data professionals.",
        duration: "9 hours",
        pdfUrl: "/certificates_data/Memulai Dasar Pemrograman Untuk Menjadi Pengembang Software.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Memulai Dasar Pemrograman Untuk Menjadi Pengembang Software.pdf"), // Ditambahkan
    },
    {
        id: "cert-2-frontend",
        title: "Python Programming Kickstart",
        issuer: "Dicoding",
        date: "2024-07-15",
        category: "frontend", // atau 'backend'
        description: "Successfully initiated programming journey with Python, covering essential syntax and programming logic.",
        duration: "35 hours",
        pdfUrl: "/certificates_data/Memulai Pemrograman Dengan Python.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Memulai Pemrograman Dengan Python.pdf"), // Ditambahkan
    },
    {
        id: "cert-3-frontend",
        title: "Programming Logic 101",
        issuer: "Dicoding",
        date: "2024-07-25",
        category: "frontend", // atau 'backend'
        description: "Understood the core principles of programming logic, fostering effective problem-solving skills in a coding context.",
        duration: "6 hours",
        pdfUrl: "/certificates_data/Pengenalan ke Logika Pemrograman (Programming Logic 101).pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Pengenalan ke Logika Pemrograman (Programming Logic 101).pdf"), // Ditambahkan
    },
    {
        id: "cert-4-frontend",
        title: "Git & GitHub Version Control Professional",
        issuer: "Dicoding",
        date: "2024-06-18",
        category: "frontend", // atau 'backend' atau 'deployment'
        description: "Proficient in using Git and GitHub for version control, collaborative development, and project management.",
        duration: "15 hours",
        pdfUrl: "/certificates_data/Belajar Dasar Git dengan GitHub.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Belajar Dasar Git dengan GitHub.pdf"), // Ditambahkan
    },
    {
        id: "cert-1-cloud",
        title: "Alibaba Cloud Data Professional",
        issuer: "Alibaba",
        date: "2024-08-05",
        category: "cloud",
        description: "Validated proficiency in Alibaba Cloud services, demonstrating expertise in cloud-based data solutions and infrastructure.",
        duration: "2 hours",
        pdfUrl: "/certificates_data/Alibaba Cloud Certification.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Alibaba Cloud Certification.pdf"), // Ditambahkan
    },

    // Competition (disebut sebagai 'other' karena tidak termasuk dalam kategori utama)
    {
        id: "cert-1-other",
        title: "Data Slayer Challenge",
        issuer: "Telkom University",
        date: "2024-07-12",
        category: "other",
        description: "Conquered complex data challenges in the competition.",
        duration: "1 months",
        pdfUrl: "/certificates_data/Data Slayer Competition.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Data Slayer Competition.pdf"), // Ditambahkan
    },
    {
        id: "cert-2-other",
        title: "Datavidia Analytics Competitor",
        issuer: "ITB University",
        date: "2024-08-20",
        category: "other",
        description: "Highlighting strong data visualization and storytelling abilities.",
        duration: "3 weeks",
        pdfUrl: "/certificates_data/Datavidia Competition.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Datavidia Competition.pdf"), // Ditambahkan
    },
    {
        id: "cert-3-other",
        title: "Gelar Rasa Competition Data Insights",
        issuer: "Competition",
        date: "2024-09-10",
        category: "other",
        description: "demonstrating the ability to extract meaningful conclusions from data.",
        duration: "2 weeks",
        pdfUrl: "/certificates_data/Gelar Rasa Competition.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Gelar Rasa Competition.pdf"), // Ditambahkan
    },
    {
        id: "cert-4-other",
        title: "Rasio Infographic Competition",
        issuer: "UPN Veteran Jawa Timur",
        date: "2024-10-01",
        category: "other",
        description: "Highlighting strong quantitative analysis and data-driven decision-making skills.",
        duration: "3 weeks",
        pdfUrl: "/certificates_data/Rasio Competition.pdf",
        thumbnailUrl: createThumbnailUrl("/certificates_data/Rasio Competition.pdf"), // Ditambahkan
    },
    // Tambahkan sertifikat lainnya di sini sesuai kategori
];

// Ekspor kategori untuk digunakan di komponen
export const certificateCategories = [
    { id: 'all', label: 'ALL' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'ai-ml', label: 'AI/ML' },
    { id: 'deployment', label: 'Deployment' },
    { id: 'monitoring', label: 'Monitoring' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'data', label: 'Data' },
    { id: 'other', label: 'Other' }, // Kategori untuk hal-hal di luar 7 utama
];