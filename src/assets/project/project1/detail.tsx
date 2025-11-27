// src/assets/project/project1/detail.tsx
import React, { useState } from 'react';
import type { ProjectData } from '@shared/types';

interface ProjectDetailProps {
    project: ProjectData;
}

const ProjectDetail: React.FC<ProjectDetailProps> = () => {
    const [activeTab, setActiveTab] = useState<'calendar' | 'rag'>('calendar');

    return (
        <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="flex border-b border-slate-600">
                <button
                    className={`px-4 py-2 font-medium text-sm relative ${activeTab === 'calendar'
                        ? 'text-green-400 border-b-2 border-green-400'
                        : 'text-slate-400 hover:text-slate-300'
                        }`}
                    onClick={() => setActiveTab('calendar')}
                >
                    Calendar Details
                    {activeTab === 'calendar' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-400"></div>
                    )}
                </button>
                <button
                    className={`px-4 py-2 font-medium text-sm relative ${activeTab === 'rag'
                        ? 'text-green-400 border-b-2 border-green-400'
                        : 'text-slate-400 hover:text-slate-300'
                        }`}
                    onClick={() => setActiveTab('rag')}
                >
                    RAG Details
                    {activeTab === 'rag' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-400"></div>
                    )}
                </button>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
                {activeTab === 'rag' && (
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-white mb-3">RAG System Flow: Document → Knowledge Retrieval</h3>
                        <p className="text-slate-400 mb-6">
                            End-to-end RAG pipeline processing thousands of documents with hybrid chunking, vector embeddings, and cloud-hosted retrieval   fully scalable, context-aware, and optimized for enterprise-grade accuracy.
                        </p>

                        {/* Step 1 - Enhanced Detail */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">1</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">OCR → Hybrid Chunking → Embedding → Vector Storage</h4>

                                    {/* Gambar Tambahan: BigQuery Data Preview & Python Code */}
                                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <h5 className="text-green-400 text-sm mb-2">🔍 Extracted Text in BigQuery</h5>
                                            <img
                                                src="/src/assets/project/project1/images/NER_1.png"
                                                alt="BigQuery OCR Results"
                                                className="w-full rounded-lg border border-slate-600"
                                            />
                                            <p className="text-slate-400 text-xs mt-2">
                                                Raw OCR text and extracted entities stored in BigQuery table <code>ocr_deadline</code>, ready for chunking and embedding.
                                            </p>
                                        </div>

                                    </div>

                                    <p className="text-slate-300 text-sm leading-relaxed mt-4">
                                        The pipeline begins by extracting raw text from scanned documents using Google Document AI OCR. This text is then processed through a <strong>hybrid hierarchical chunking strategy</strong> using LangChain’s <code>RecursiveCharacterTextSplitter</code>. This method creates two levels of chunks:
                                    </p>
                                    <ul className="text-slate-300 text-sm leading-relaxed list-disc pl-6 mt-2 space-y-1">
                                        <li><strong>Parent Chunks</strong>: Large segments (~4000 words) that preserve overall document structure and context.</li>
                                        <li><strong>Child Chunks</strong>: Smaller, focused segments (~300 words) for precise retrieval, overlapping with parents to maintain semantic continuity.</li>
                                    </ul>

                                    <p className="text-slate-300 text-sm leading-relaxed mt-3">
                                        Each child chunk is embedded using the <code>all-mpnet-base-v2</code> model from sentence-transformers, generating 768-dimensional vectors. These vectors, along with metadata (<code>document_id</code>, <code>page_number</code>, <code>parent_id</code>, <code>chunk_type</code>), are stored in <strong>ChromaDB</strong>   a lightweight, persistent vector database optimized for fast similarity search.
                                    </p>

                                    <p className="text-slate-300 text-sm leading-relaxed mt-3">
                                        During query time, the system retrieves top-k relevant child chunks, then enriches them with their corresponding parent context before sending to the LLM. This ensures responses are not only factually accurate but also semantically grounded in the broader document context   critical for complex enterprise queries.
                                    </p>

                                    {/* ✅ GAMBAR HASIL AKHIR   SETELAH CHUNKING & EMBEDDING */}
                                    <div className="mt-6 pt-4 border-t border-slate-600">
                                        <h5 className="text-green-400 text-sm mb-2">✅ Final Output: Vectorized Chunks in ChromaDB</h5>
                                        <img
                                            src="/src/assets/project/project1/images/RAG_ISI_1.png"
                                            alt="Final Vectorized Chunks in ChromaDB"
                                            className="w-full rounded-lg border border-slate-600"
                                        />
                                        <p className="text-slate-400 text-xs mt-2">
                                            This image shows the final state after chunking and embedding: structured vector records in ChromaDB with metadata, ready for real-time retrieval. Each entry contains the embedded vector, original text snippet, and contextual metadata for accurate RAG responses.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">2</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Metadata-Enhanced Retrieval</h4>
                                    <img
                                        src="src\assets\project\project1\images\RAG_Metadata_2.png"
                                        alt="Metadata in ChromaDB"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Metadata fields such as <code>document_id</code>, <code>page</code>, and <code>parent_id</code> are indexed alongside vectors in ChromaDB. This allows the system to perform <strong>filter-based retrieval</strong>  e.g., “only retrieve chunks from document X” or “limit to page Y”. Combined with semantic similarity, this dramatically improves precision, especially when dealing with multi-document corpora or versioned content.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">3</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Vector Database Hosting on VM</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Hosting_Vector_3.png"
                                        alt="ChromaDB on VM"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        ChromaDB is deployed on a dedicated Google Compute Engine VM with SSD storage and sufficient RAM to handle large-scale vector operations. The VM is configured with persistent disk for data durability and auto-backups. Network firewall rules ensure secure access only from authorized services (e.g., Cloud Run app). This setup provides predictable performance and full control over scaling and maintenance.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">4</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Dockerized Application Build</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Build_App.png"
                                        alt="Docker Build"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        The entire RAG application including chunking logic, vector querying, LLM integration, and API endpoints   is containerized using Docker. The <code>Dockerfile</code> installs all dependencies (LangChain, sentence-transformers, ChromaDB client, FastAPI) and copies source code into the image. This ensures consistent behavior across development, testing, and production environments, and simplifies deployment automation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 5 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">5</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">REST API Testing & Validation</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Jadi API.png"
                                        alt="API Testing"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Before deployment, the FastAPI endpoint is rigorously tested using Postman and automated unit tests. Tests cover:
                                        <ul className="list-disc pl-6 mt-1 space-y-1">
                                            <li>Correct query parsing and response formatting</li>
                                            <li>Accurate chunk retrieval under various filters (document_id, page)</li>
                                            <li>LLM response quality with context-enriched prompts</li>
                                            <li>Error handling for malformed queries or unavailable vectors</li>
                                        </ul>
                                        Performance benchmarks ensure sub-second latency even with 10k+ chunks.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 6 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">6</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Cloud Run Deployment & Auto-Scaling</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Jalankan Di cloud run.png"
                                        alt="Deploy to Cloud Run"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        The Docker image is deployed to Google Cloud Run   a serverless platform that automatically scales instances based on traffic. It integrates seamlessly with VPC, IAM, and Secret Manager for secure access to ChromaDB and LLM APIs. With built-in health checks and request logging, Cloud Run ensures high availability, automatic load balancing, and cost efficiency (pay-per-request). The service can handle hundreds of concurrent queries without manual intervention.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Summary Banner */}
                        <div className="mt-8 p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-green-400 font-medium">
                                🚀 <strong>End-to-End RAG Pipeline:</strong> From document OCR → hybrid chunking → vector storage → API → cloud deployment   all optimized for scale, accuracy, and enterprise readiness.
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === 'calendar' && (
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-white mb-3">Automation Flow: Document → Google Calendar</h3>
                        <p className="text-slate-400 mb-6">
                            End-to-end automated pipeline that extracts entities from documents and schedules events in Google Calendar   fully serverless, scalable, and zero-touch.
                        </p>

                        {/* Step 1 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">1</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Document Ingestion & NER Processing</h4>
                                    <img
                                        src="/src/assets/project/project1/images/NER_1.png"
                                        alt="Pipeline Diagram"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Documents uploaded to Cloud Storage trigger an automated pipeline. Each file is processed by Cloud Functions/Dataflow workers, which extract text via Document AI OCR, then send it to Vertex AI for custom Named Entity Recognition (NER). Results are normalized, enriched with metadata, and streamed into BigQuery. Fully parallel, scalable, and monitored via Cloud Logging + Dead-Letter Queue for error resilience.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">2</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Event Mapping & Calendar Sync</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Tambah_Calendar_2.png"
                                        alt="Calendar Event Mapping"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Extracted entities are mapped to Google Calendar JSON structure (summary, location, start/end time). Using service account credentials, the system calls Google Calendar API to auto-create events. Every step is logged (e.g., “Event #546 created”) for traceability. Fully automated, batch-capable, and consistent across thousands of documents.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">3</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Validation & Frontend Embedding</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Integrasi_3.png"
                                        alt="Validation & Embed"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        System validates all events are successfully created. Each event’s public link is generated and ready to be embedded into frontend UI for user visibility. Ensures data integrity and seamless integration with web applications.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">4</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">REST API Testing</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Integrasi_3.png"
                                        alt="API Testing"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        REST endpoints are tested to ensure external systems can query or trigger calendar sync operations. Validates authentication, payload structure, and response consistency for third-party integrations.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 5 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">5</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Deployment & Trigger Setup</h4>
                                    <img
                                        src="/src/assets/project/project1/images/deploy.png"
                                        alt="Deployment Trigger"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Full pipeline is deployed to production. Cloud Storage triggers (e.g., new file upload) automatically initiate Steps 1–4. No manual intervention needed   fully event-driven and scalable.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 6 */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center font-bold text-lg">6</div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-green-400 mb-2">Final Result: Google Calendar Events</h4>
                                    <img
                                        src="/src/assets/project/project1/images/Hasil_4.png"
                                        alt="Google Calendar Result"
                                        className="w-full max-w-md rounded-lg border border-slate-600 my-3"
                                    />
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        All scheduled events appear cleanly in Google Calendar with accurate details (title, time, location, description). Ready for team collaboration, reminders, and integration with other productivity tools.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Summary Banner */}
                        <div className="mt-8 p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-green-400 font-medium">
                                🚀 <strong>End-to-End Automation:</strong> From document upload → NER → Calendar event → Validation → Deployment → Live result   all without human intervention.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetail;