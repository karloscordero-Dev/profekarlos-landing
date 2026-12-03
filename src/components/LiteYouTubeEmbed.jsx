import React, { useState } from 'react';
import { Play } from 'lucide-react';

const LiteYouTubeEmbed = ({ videoId, title, className = '' }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className={`relative aspect-video bg-black overflow-hidden ${className}`}>
            {!isPlaying ? (
                <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Reproducir video: ${title}`}
                    className="relative w-full h-full block cursor-pointer group/yt text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-gold"
                >
                    <img
                        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                        srcSet={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg 480w, https://img.youtube.com/vi/${videoId}/maxresdefault.jpg 1280w`}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                            e.currentTarget.srcset = '';
                            e.currentTarget.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/yt:scale-105"
                    />
                    <div className="absolute inset-0 bg-brand-dark/35 group-hover/yt:bg-brand-dark/15 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-accent-gold text-brand-dark flex items-center justify-center shadow-[0_0_30px_rgba(255,215,0,0.35)] group-hover/yt:scale-110 transition-transform duration-300">
                            <Play className="w-7 h-7 md:w-9 md:h-9 fill-current ml-1" />
                        </span>
                    </div>
                </button>
            ) : (
                <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1`}
                    title={title}
                    className="w-full h-full border-none"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                />
            )}
        </div>
    );
};

export default LiteYouTubeEmbed;
