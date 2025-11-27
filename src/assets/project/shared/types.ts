// src/types.ts (contoh lokasi)
export interface ProjectData {
    id: string;
    title: string;
    description: string;
    longDescription?: string;
    image: string;
    images?: string[];
    category: string[];
    date: string;
    featured?: boolean;
    projectStatus?: string;
    timeline?: string;
    technologies: string[];
    tags: string[];
    impactMetrics?: { value: string; label: string }[];
    businessValue?: string;
    features?: string[];
    demo?: string;
    code?: string;
    liveUrl?: string;
    repoUrl?: string;
    // Tambahkan baris ini:
    videoUrl?: string[]; // Properti opsional
    // Nama organisasi/klien (Indonesia / English)
    organization?: string;
    // Properti untuk mengatur urutan tampil proyek
    order?: number;
}

// Tipe untuk tab modal proyek
export type ProjectTab = 'overview' | 'detail' | 'result' | 'resources';