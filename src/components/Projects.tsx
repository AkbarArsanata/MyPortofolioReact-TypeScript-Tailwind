// src/components/Projects.tsx
import React, { useState, useMemo } from 'react';
import type { ProjectData } from '@shared/types';

// Define local ProjectTab type because '@shared/types' doesn't export it
type ProjectTab = 'overview' | 'detail' | 'result' | 'resources';

// Impor komponen dan data untuk setiap proyek
import ProjectCard1, { project1Data } from '../assets/project/project1/project';
import Overview1 from '../assets/project/project1/overview';
import Detail1 from '../assets/project/project1/detail';
import Result1 from '../assets/project/project1/result';
import Resources1 from '../assets/project/project1/resources';

import ProjectCard2, { project2Data } from '../assets/project/project2/project';
import Overview2 from '../assets/project/project2/overview';
import Detail2 from '../assets/project/project2/detail';
import Result2 from '../assets/project/project2/result';
import Resources2 from '../assets/project/project2/resources';

import ProjectCard3, { project3Data } from '../assets/project/project3/project';
import Overview3 from '../assets/project/project3/overview';
import Detail3 from '../assets/project/project3/detail';
import Result3 from '../assets/project/project3/result';
import Resources3 from '../assets/project/project3/resources';

import ProjectCard4, { project4Data } from '../assets/project/project4/project';
import Overview4 from '../assets/project/project4/overview';
import Detail4 from '../assets/project/project4/detail';
import Result4 from '../assets/project/project4/result';
import Resources4 from '../assets/project/project4/resources';

import ProjectCard5, { project5Data } from '../assets/project/project5/project';
import Overview5 from '../assets/project/project5/overview';
import Detail5 from '../assets/project/project5/detail';
import Result5 from '../assets/project/project5/result';
import Resources5 from '../assets/project/project5/resources';

import ProjectCard6, { project6Data } from '../assets/project/project6/project';
import Overview6 from '../assets/project/project6/overview';
import Detail6 from '../assets/project/project6/detail';
import Result6 from '../assets/project/project6/result';
import Resources6 from '../assets/project/project6/resources';

import ProjectCard7, { project7Data } from '../assets/project/project7/project';
import Overview7 from '../assets/project/project7/overview';
import Detail7 from '../assets/project/project7/detail';
import Result7 from '../assets/project/project7/result';
import Resources7 from '../assets/project/project7/resources';

import ProjectCard8, { project8Data } from '../assets/project/project8/project';
import Overview8 from '../assets/project/project8/overview';
import Detail8 from '../assets/project/project8/detail';
import Result8 from '../assets/project/project8/result';
import Resources8 from '../assets/project/project8/resources';

import ProjectCard9, { project9Data } from '../assets/project/project9/project';
import Overview9 from '../assets/project/project9/overview';
import Detail9 from '../assets/project/project9/detail';
import Result9 from '../assets/project/project9/result';
import Resources9 from '../assets/project/project9/resources';

import ProjectCard10, { project10Data } from '../assets/project/project10/project';
import Overview10 from '../assets/project/project10/overview';
import Detail10 from '../assets/project/project10/detail';
import Result10 from '../assets/project/project10/result';
import Resources10 from '../assets/project/project10/resources';

// Fungsi untuk mendapatkan komponen tab berdasarkan proyek dan tab
const getTabComponent = (projectId: string, tab: ProjectTab, project: ProjectData) => {
  // Cocokkan ID proyek untuk menentukan komponen tab mana yang digunakan
  if (projectId === 'project1') {
    switch (tab) {
      case 'overview': return <Overview1 project={project} />;
      case 'detail': return <Detail1 project={project} />;
      case 'result': return <Result1 project={project} />;
      case 'resources': return <Resources1 project={project} />;
      default: return <Overview1 project={project} />;
    }
  } else if (projectId === 'project2') {
    switch (tab) {
      case 'overview': return <Overview2 project={project} />;
      case 'detail': return <Detail2 project={project} />;
      case 'result': return <Result2 project={project} />;
      case 'resources': return <Resources2 project={project} />;
      default: return <Overview2 project={project} />;
    }
  } else if (projectId === 'project3') {
    switch (tab) {
      case 'overview': return <Overview3 project={project} />;
      case 'detail': return <Detail3 project={project} />;
      case 'result': return <Result3 project={project} />;
      case 'resources': return <Resources3 project={project} />;
      default: return <Overview3 project={project} />;
    }
  } else if (projectId === 'project4') {
    switch (tab) {
      case 'overview': return <Overview4 project={project} />;
      case 'detail': return <Detail4 project={project} />;
      case 'result': return <Result4 project={project} />;
      case 'resources': return <Resources4 project={project} />;
      default: return <Overview4 project={project} />;
    }
  } else if (projectId === 'project5') {
    switch (tab) {
      case 'overview': return <Overview5 project={project} />;
      case 'detail': return <Detail5 project={project} />;
      case 'result': return <Result5 project={project} />;
      case 'resources': return <Resources5 project={project} />;
      default: return <Overview5 project={project} />;
    }
  } else if (projectId === 'project6') {
    switch (tab) {
      case 'overview': return <Overview6 project={project} />;
      case 'detail': return <Detail6 project={project} />;
      case 'result': return <Result6 project={project} />;
      case 'resources': return <Resources6 project={project} />;
      default: return <Overview6 project={project} />;
    }
  } else if (projectId === 'project7') {
    switch (tab) {
      case 'overview': return <Overview7 project={project} />;
      case 'detail': return <Detail7 project={project} />;
      case 'result': return <Result7 project={project} />;
      case 'resources': return <Resources7 project={project} />;
      default: return <Overview7 project={project} />;
    }
  } else if (projectId === 'project8') {
    switch (tab) {
      case 'overview': return <Overview8 project={project} />;
      case 'detail': return <Detail8 project={project} />;
      case 'result': return <Result8 project={project} />;
      case 'resources': return <Resources8 project={project} />;
      default: return <Overview8 project={project} />;
    }
  } else if (projectId === 'project9') {
    switch (tab) {
      case 'overview': return <Overview9 project={project} />;
      case 'detail': return <Detail9 project={project} />;
      case 'result': return <Result9 project={project} />;
      case 'resources': return <Resources9 project={project} />;
      default: return <Overview9 project={project} />;
    }
  } else if (projectId === 'project10') {
    switch (tab) {
      case 'overview': return <Overview10 project={project} />;
      case 'detail': return <Detail10 project={project} />;
      case 'result': return <Result10 project={project} />;
      case 'resources': return <Resources10 project={project} />;
      default: return <Overview10 project={project} />;
    }
  }
  return <div>Tab not found</div>; // Fallback jika tidak ditemukan
};

const Projects: React.FC = () => {
  // Kumpulkan semua data proyek
  const allProjects: ProjectData[] = [
    project1Data,
    project2Data,
    project3Data,
    project4Data,
    project5Data,
    project6Data,
    project7Data,
    project8Data,
    project9Data,
    project10Data,
  ];

  const [currentFilter, setCurrentFilter] = useState<string>('all');
  const [shownCount, setShownCount] = useState<number>(3);

  // State untuk modal
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ProjectTab>('overview'); // State untuk tab aktif

  const initialCount = 3;
  const loadMoreCount = 3;

  // Urutkan semua proyek berdasarkan order (jika ada), lalu featured, lalu tanggal, lalu ID
  const allProjectsSorted = useMemo(() => {
    return [...allProjects].sort((a, b) => {
      // Urutkan berdasarkan properti order jika ada
      if (a.order !== undefined && b.order !== undefined) {
        return a.order - b.order;
      }
      if (a.order !== undefined) return -1; // a lebih dulu
      if (b.order !== undefined) return 1; // b lebih dulu

      // Jika tidak ada order, gunakan logika lama
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (dateA > dateB) return -1;
      if (dateA < dateB) return 1;

      return b.id.localeCompare(a.id);
    });
  }, [allProjects]);

  // Filter dan urutkan berdasarkan currentFilter
  const filteredAndSortedProjects = useMemo(() => {
    let results = allProjectsSorted;
    if (currentFilter !== 'all') {
      // Normalize project.category to array (support string or array)
      const matchesFilter = (proj: ProjectData) => {
        const cats = Array.isArray(proj.category) ? proj.category : [proj.category];
        if (currentFilter === 'mlops') {
          return cats.some(c => ['deployment', 'monitoring', 'mlops'].includes(c));
        }
        return cats.includes(currentFilter);
      };
      results = results.filter(matchesFilter);
    }
    // Urutkan lagi: Order (jika ada), lalu Featured, lalu tanggal (baru dulu), lalu ID
    results.sort((a, b) => {
      // Urutkan berdasarkan properti order jika ada
      if (a.order !== undefined && b.order !== undefined) {
        return a.order - b.order;
      }
      if (a.order !== undefined) return -1; // a lebih dulu
      if (b.order !== undefined) return 1; // b lebih dulu

      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (dateA > dateB) return -1;
      if (dateA < dateB) return 1;

      // Jika tanggal sama, urutkan ID descending (mengikuti urutan awal)
      return b.id.localeCompare(a.id);
    });
    return results;
  }, [allProjectsSorted, currentFilter]);

  const displayedProjects = filteredAndSortedProjects.slice(0, shownCount);

  const showMoreButton = filteredAndSortedProjects.length > shownCount;
  const showLessButton = shownCount > initialCount;

  const handleShowMore = () => {
    console.log("Show More diklik! Nilai sebelum:", shownCount);
    setShownCount(prev => prev + loadMoreCount);
  };

  const handleShowLess = () => {
    console.log("Show Less diklik! Reset ke:", initialCount);
    setShownCount(initialCount);
  };

  // Fungsi untuk menangani klik proyek dan membuka modal
  const handleProjectClick = (project: ProjectData) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    setActiveTab('overview'); // Reset tab ke overview saat modal dibuka
    document.body.style.overflow = 'hidden'; // Mencegah scroll saat modal terbuka
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = ''; // Kembalikan scroll
    }, 300); // Delay untuk animasi
  };

  // Fungsi untuk navigasi modal (next/prev)
  const navigateModalProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = allProjectsSorted.findIndex(p => p.id === selectedProject.id);
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % allProjectsSorted.length;
    } else {
      newIndex = (currentIndex - 1 + allProjectsSorted.length) % allProjectsSorted.length;
    }
    setSelectedProject(allProjectsSorted[newIndex]);
    setActiveTab('overview'); // Reset tab saat navigasi proyek
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allProjects.length };
    allProjects.forEach(project => {
      const cats = Array.isArray(project.category) ? project.category : [project.category];
      cats.forEach(cat => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
    });
    // Aggregate deployment + monitoring into mlops (preserve existing mlops tag too)
    counts['mlops'] = (counts['deployment'] || 0) + (counts['monitoring'] || 0) + (counts['mlops'] || 0);
    return counts;
  }, [allProjects]);

  const categories = [
    { id: 'all', label: 'ALL' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'ai-ml', label: 'AI/ML' },
    { id: 'mlops', label: 'MLOps' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'data', label: 'Data' },
  ];


  // --- Komponen Modal ---
  const ProjectModal: React.FC<{ project: ProjectData }> = ({ project }) => {
    // Use the primary image (first image if multiple) — carousel removed

    return (
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-100 flex items-center justify-center p-4"
        onClick={handleCloseModal}
      >
        <div
          className="bg-slate-800/90 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()} // Mencegah close saat klik di dalam modal
        >
          {/* Header Modal */}
          <div className="p-6 border-b border-slate-700 bg-slate-800/90">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                <p className="mt-1 text-slate-400">{project.description}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <i className="far fa-calendar-alt"></i>
                    {new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  {/* If the project status is exactly 'Solo Development', show the organization as a small badge
                      and skip the regular organization text to avoid duplication. Otherwise show the
                      organization text and the appropriate status tag (unless filtered out). */}
                  {project.projectStatus === 'Solo Development' && project.organization ? (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-600 text-white">{project.organization}</span>
                  ) : (
                    project.organization && (
                      <span className="flex items-center gap-1">
                        <i className="fas fa-building"></i>
                        <span className="text-slate-300">{project.organization}</span>
                      </span>
                    )
                  )}

                  {project.projectStatus && project.projectStatus !== 'Solo Development for BPS' && project.projectStatus !== 'Solo Development' && (
                    <span className={`flex items-center gap-1 ${project.projectStatus === 'Corporate' ? 'text-blue-400' :
                      project.projectStatus === 'Capstone' ? 'text-purple-400' :
                        project.projectStatus === 'Research' ? 'text-yellow-400' :
                          project.projectStatus === 'Community' ? 'text-green-400' :
                            project.projectStatus === 'Prototype' ? 'text-red-400' :
                              project.projectStatus === 'Independent' ? 'text-indigo-400' :
                                project.projectStatus === 'Collaboration' ? 'text-pink-400' : 'text-gray-400'
                      }`}>
                      <i className="fas fa-tag"></i>
                      {project.projectStatus === 'Capstone' ? 'Capstone Project'
                        : project.projectStatus === 'Collaboration' ? 'Collaboration Project'
                          : project.projectStatus === 'Independent' ? 'Independent Project'
                            : project.projectStatus === 'Community' ? 'Professional Project'
                              : project.projectStatus}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                className="bg-red-600 hover:bg-red-700 text-white rounded-full p-3 transition-transform duration-200 shadow-lg hover:shadow-xl transform hover:scale-110 hover:rotate-6 active:scale-95 cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400"
                aria-label="Close modal (Esc)"
                title="Close (Esc)"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 18L18 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-700 bg-slate-800/80">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-medium transition-colors ${activeTab === 'overview' ? 'text-green-400 border-b-2 border-green-400' : 'text-slate-400 hover:text-white'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('detail')}
              className={`px-6 py-3 font-medium transition-colors ${activeTab === 'detail' ? 'text-green-400 border-b-2 border-green-400' : 'text-slate-400 hover:text-white'}`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab('result')}
              className={`px-6 py-3 font-medium transition-colors ${activeTab === 'result' ? 'text-green-400 border-b-2 border-green-400' : 'text-slate-400 hover:text-white'}`}
            >
              Results
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-6 py-3 font-medium transition-colors ${activeTab === 'resources' ? 'text-green-400 border-b-2 border-green-400' : 'text-slate-400 hover:text-white'}`}
            >
              Resources
            </button>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-800/80">
            {/* Primary image (carousel removed) */}

            {/* Render konten tab dinamis */}
            {getTabComponent(project.id, activeTab, project)}
          </div>

          {/* Actions & Navigation */}
          <div className="p-6 border-t border-slate-700 bg-slate-800/90 flex justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={() => navigateModalProject('prev')}
                className="p-2 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors"
                aria-label="Previous project"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                onClick={() => navigateModalProject('next')}
                className="p-2 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors"
                aria-label="Next project"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
            <div className="flex gap-3">
              {(project.demo || project.liveUrl) && (
                <a
                  href={project.demo || project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-linear-to-r from-green-500/80 to-blue-500/80 text-white font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <i className="fas fa-external-link-alt"></i> Launch Demo
                </a>
              )}
              {(project.code || project.repoUrl) && (
                <a
                  href={project.code || project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-700 text-slate-300 font-medium rounded-lg hover:bg-slate-600 transition-colors flex items-center gap-2"
                >
                  <i className="fab fa-github"></i> View Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-linear-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,rgba(100,116,139,0.1)_1px,transparent_1px),radial-gradient(circle_at_80%_70%,rgba(148,163,184,0.1)_1px,transparent_1px)] bg-size-[200px_200px,150px_150px]"></div>
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              My <span className="bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <div className="mt-4 md:mt-0">
              <span className="inline-block px-4 py-2 bg-slate-800/60 rounded-full text-slate-300 text-sm font-medium border border-slate-700">
                {allProjects.length} Total Projects
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setCurrentFilter(cat.id);
                  setShownCount(initialCount);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${currentFilter === cat.id
                  ? 'bg-slate-800/80 text-green-400 border-green-500/50 shadow-lg shadow-green-500/20'
                  : 'bg-slate-800/40 text-slate-300 border-slate-700 hover:bg-slate-700/50 hover:text-white'
                  }`}
              >
                {cat.label} <span className="text-slate-400">({categoryCounts[cat.id] || 0})</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {displayedProjects.map((project) => {
              // Pilih komponen card luar berdasarkan ID proyek
              if (project.id === 'project1') {
                return <ProjectCard1 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project2') {
                return <ProjectCard2 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project3') {
                return <ProjectCard3 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project4') {
                return <ProjectCard4 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project5') {
                return <ProjectCard5 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project6') {
                return <ProjectCard6 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project7') {
                return <ProjectCard7 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project8') {
                return <ProjectCard8 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project9') {
                return <ProjectCard9 key={project.id} project={project} onClick={handleProjectClick} />;
              } else if (project.id === 'project10') {
                return <ProjectCard10 key={project.id} project={project} onClick={handleProjectClick} />;
              }
              // Fallback ke komponen umum jika tidak ditemukan
              return (
                <div key={project.id} className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 flex flex-col">
                  <p>Card for {project.title} not found</p>
                </div>
              );
            })}
          </div>

          {(showMoreButton || showLessButton) && (
            <div className="flex justify-center gap-4">
              {showMoreButton && (
                <button
                  onClick={handleShowMore}
                  className="px-6 py-3 bg-linear-to-r from-green-500/20 to-blue-500/20 text-green-400 font-semibold rounded-xl transition-all duration-300 shadow-sm border border-green-500/30 hover:bg-linear-to-r hover:from-green-500/40 hover:to-blue-500/40 hover:text-white hover:shadow-lg cursor-pointer"
                  type="button"
                  aria-label="Show more projects"
                >
                  Show More Projects
                </button>
              )}
              {showLessButton && (
                <button
                  onClick={handleShowLess}
                  className="px-6 py-3 bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm border border-slate-600 hover:border-slate-500 hover:shadow-lg cursor-pointer"
                  type="button"
                  aria-label="Show fewer projects"
                >
                  Show Less
                </button>
              )}
            </div>
          )}

          {filteredAndSortedProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-2xl font-bold text-slate-300">No projects found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Render Modal jika isOpen */}
      {isModalOpen && selectedProject && <ProjectModal project={selectedProject} />}
    </section>
  );
};

export default Projects;