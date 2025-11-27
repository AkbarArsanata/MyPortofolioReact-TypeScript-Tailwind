// src/assets/project/project1/overview.tsx
import React, { useEffect, useRef, useState } from 'react';
import type { ProjectData } from '@shared/types';

interface ProjectOverviewProps {
    project: ProjectData;
}

const ProjectOverview: React.FC<ProjectOverviewProps> = ({ project }) => {
    // Normalize video input to an array of strings
    const videos: string[] = Array.isArray(project.videoUrl)
        ? project.videoUrl as string[]
        : project.videoUrl
            ? [String(project.videoUrl)]
            : [];

    const [index, setIndex] = useState(0);
    const [autoplay, setAutoplay] = useState(true);
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);

    useEffect(() => {
        if (index >= videos.length) setIndex(0);
    }, [videos.length, index]);

    const extractYouTubeId = (url: string) => {
        // Support various YouTube URL formats
        try {
            const ytShort = /youtu\.be\/([-_A-Za-z0-9]+)/i;
            const ytWatch = /v=([-_A-Za-z0-9]+)/i;
            const ytEmbed = /embed\/([-_A-Za-z0-9]+)/i;

            let m = url.match(ytEmbed) || url.match(ytWatch) || url.match(ytShort);
            if (m && m[1]) return m[1];

            // fallback: try parsing query params
            const u = new URL(url, window.location.origin);
            return u.searchParams.get('v') || '';
        } catch (e) {
            return '';
        }
    };

    const toEmbedUrl = (url: string) => {
        const id = extractYouTubeId(url);
        if (id) return `https://www.youtube.com/embed/${id}`;
        // If it's already an embed or another provider, return as-is
        return url;
    };

    const goPrev = () => setIndex((i) => (videos.length ? (i - 1 + videos.length) % videos.length : 0));
    const goNext = () => setIndex((i) => (videos.length ? (i + 1) % videos.length : 0));

    // YouTube Player integration to detect end of video and auto-advance
    const playerRef = useRef<any | null>(null);
    const playerContainerId = `yt-player-${project.id || 'project'}`;

    // Load YouTube IFrame API once
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const w = window as any;
        if (w.YT && w.YT.Player) return; // already loaded
        // create script
        if (!document.getElementById('youtube-iframe-api')) {
            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            tag.id = 'youtube-iframe-api';
            document.body.appendChild(tag);
        }
    }, []);

    // Initialize or update player when current video is a YouTube id
    useEffect(() => {
        const id = extractYouTubeId(videos[index] || '');
        const w = window as any;

        const cleanupPlayer = () => {
            try {
                if (playerRef.current && playerRef.current.destroy) {
                    playerRef.current.destroy();
                }
            } catch (e) {
                // ignore
            }
            playerRef.current = null;
        };

        if (!id) {
            // not a YouTube video -> destroy any existing player
            cleanupPlayer();
            return;
        }

        const createPlayer = () => {
            if (!w.YT || !w.YT.Player) return;
            cleanupPlayer();
            playerRef.current = new w.YT.Player(playerContainerId, {
                height: '100%',
                width: '100%',
                videoId: id,
                playerVars: {
                    autoplay: autoplay ? 1 : 0,
                    controls: 1,
                    rel: 0,
                    modestbranding: 1,
                    mute: 1,
                    playsinline: 1,
                },
                events: {
                    onReady: (event: any) => {
                        if (autoplay) {
                            try { event.target.mute(); } catch (e) { }
                            try { event.target.playVideo(); } catch (e) { }
                        }
                    },
                    onStateChange: () => {
                        // Intentionally do not auto-advance when video ends.
                    }
                }
            });
        };

        if (w.YT && w.YT.Player) {
            createPlayer();
        } else {
            // wait until API ready
            (w as any).onYouTubeIframeAPIReady = () => createPlayer();
        }

        return () => {
            // destroy player only if it was created for this component
            cleanupPlayer();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, videos]);

    // No interval-based auto-advance: autoplay only controls auto-play of the current video,
    // but we do not automatically swipe to the next video on a timer.

    // Keyboard navigation
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [videos.length]);

    // Touch / swipe handlers
    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchEndX.current = null;
        // stop autoplay while touching
        setAutoplay(false);
    };

    const onTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) {
            setAutoplay(true);
            return;
        }
        const dx = touchStartX.current - touchEndX.current;
        const threshold = 50; // px
        if (dx > threshold) {
            // swiped left -> next
            goNext();
        } else if (dx < -threshold) {
            // swiped right -> prev
            goPrev();
        }
        setAutoplay(true);
        touchStartX.current = null;
        touchEndX.current = null;
    };

    return (
        <div className="space-y-6">
            {/* Embed Video Carousel - Tampil di paling atas */}
            {videos && videos.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-3">Project Demo</h3>

                    <div className="relative w-full" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
                        <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 */}
                            {(() => {
                                const ytId = extractYouTubeId(videos[index] || '');
                                if (ytId) {
                                    // YouTube Player container - player will be created by the IFrame API
                                    return <div id={playerContainerId} className="absolute top-0 left-0 w-full h-full rounded-lg" />;
                                }

                                // fallback for non-YouTube embeds
                                const src =
                                    toEmbedUrl(videos[index]) + (toEmbedUrl(videos[index]).includes('?') ? '&' : '?') + `autoplay=${autoplay ? '1' : '0'}&mute=1&rel=0&showinfo=0`;
                                return (
                                    <iframe
                                        src={src}
                                        title={`Project demo ${index + 1}`}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                                    />
                                );
                            })()}
                        </div>

                        {/* Prev/Next controls */}
                        {videos.length > 1 && (
                            <>
                                <button
                                    onClick={goPrev}
                                    aria-label="Previous video"
                                    className="absolute top-1/2 -translate-y-1/2 left-2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60"
                                >
                                    ‹
                                </button>
                                <button
                                    onClick={goNext}
                                    aria-label="Next video"
                                    className="absolute top-1/2 -translate-y-1/2 right-2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60"
                                >
                                    ›
                                </button>
                            </>
                        )}
                    </div>

                    {/* Thumbnails / indicators */}
                    <div className="mt-3 flex items-center gap-2">
                        {videos.map((v, i) => {
                            const id = extractYouTubeId(v);
                            const thumb = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
                            return (
                                <button
                                    key={i}
                                    onClick={() => setIndex(i)}
                                    aria-label={`Play video ${i + 1}`}
                                    className={`w-24 h-14 overflow-hidden rounded-md ring-2 ${i === index ? 'ring-green-400' : 'ring-transparent'} focus:outline-none`}
                                >
                                    {thumb ? (
                                        <img src={thumb} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-slate-600 flex items-center justify-center text-sm text-slate-200">Video {i + 1}</div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Project Overview Section */}
            <div>
                <h3 className="text-xl font-semibold text-white mb-3">Project Overview</h3>
                <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.longDescription || project.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-700/30 p-4 rounded-lg">
                    <h4 className="font-medium text-green-400 mb-2">Project Details</h4>
                    <ul className="space-y-1 text-slate-300">
                        <li className="flex justify-between">
                            <span className="text-slate-400">Date:</span>
                            <span>{new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="text-slate-400">Category:</span>
                            <span className="capitalize">
                                {Array.isArray(project.category)
                                    ? project.category.join(', ')
                                    : typeof project.category === 'string'
                                        ? String(project.category).replace(/-/g, ' ')
                                        : ''}
                            </span>
                        </li>
                        {project.timeline && (
                            <li className="flex justify-between">
                                <span className="text-slate-400">Timeline:</span>
                                <span>{project.timeline}</span>
                            </li>
                        )}
                        {project.projectStatus && (
                            <li className="flex justify-between">
                                <span className="text-slate-400">Status:</span>
                                <span>{project.projectStatus}</span>
                            </li>
                        )}
                    </ul>
                </div>

                {project.businessValue && (
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                        <h4 className="font-medium text-green-400 mb-2">Business Value</h4>
                        <p className="text-slate-300">{project.businessValue}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectOverview;