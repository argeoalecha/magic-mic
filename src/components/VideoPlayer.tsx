import React, { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import type { YouTubeSong } from '@/types';

interface VideoPlayerProps {
  currentSong: YouTubeSong | null;
  onVideoEnd?: () => void;
  onVideoPlay?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  currentSongIndex?: number;
  queueLength?: number;
}

const NoSongState = () => (
  <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center border border-blue-200/30 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-t-3xl"></div>
    <div className="py-16 text-gray-400">
      <div className="text-6xl mb-4">🎤</div>
      <h3 className="text-xl font-medium">Ready to sing?</h3>
      <p>Search for songs and add them to your queue!</p>
    </div>
  </div>
);

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  currentSong,
  onVideoEnd,
  onVideoPlay,
  onNext,
  onPrevious,
  currentSongIndex = 0,
  queueLength = 1
}) => {
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const isFullscreen = isNativeFullscreen || isExpanded;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsNativeFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isExpanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isExpanded]);

  const toggleFullscreen = async () => {
    if (isExpanded) {
      setIsExpanded(false);
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    // iPhone Safari has no element fullscreen, so fill the page instead
    try {
      if (!containerRef.current?.requestFullscreen) throw new Error('Fullscreen unsupported');
      await containerRef.current.requestFullscreen();
    } catch {
      setIsExpanded(true);
    }
  };

  if (!currentSong) {
    return <NoSongState />;
  }

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      controls: 1,
    },
  };

  const isFirstSong = currentSongIndex === 0;
  const isLastSong = currentSongIndex >= queueLength - 1;

  return (
    <div
      ref={containerRef}
      className={`backdrop-blur-sm shadow-2xl text-center border border-blue-200/30 overflow-hidden ${
        isFullscreen ? 'p-4 short:p-2 flex flex-col' : 'bg-white/95 p-8'
      } ${isExpanded ? 'fixed inset-0 z-50 bg-black' : 'relative rounded-3xl'} ${isNativeFullscreen ? 'bg-black/95' : ''}`}
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-t-3xl"></div>

      {/* Fullscreen Button */}
      <button
        onClick={toggleFullscreen}
        className={`absolute bottom-6 right-6 z-20 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-all hover:scale-105 shadow-lg ${
          isFullscreen ? 'short:bottom-auto short:top-4 short:right-4' : ''
        }`}
        title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
      >
        {isFullscreen ? '⏏️ Exit' : '⛶ Fullscreen'}
      </button>

      <div
        className={`bg-gradient-to-r from-blue-500 to-sky-500 text-white p-4 rounded-2xl mb-6 relative overflow-hidden ${
          isFullscreen ? 'short:p-2 short:pr-28 short:mb-2' : ''
        }`}
      >
        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-bl-3xl"></div>
        <div className="flex items-center justify-between relative z-10">
          <button
            onClick={onPrevious}
            disabled={isFirstSong}
            className={`px-4 py-2 rounded-xl font-semibold transition-all ${
              isFirstSong
                ? 'bg-white/20 text-white/40 cursor-not-allowed'
                : 'bg-white/30 text-white hover:bg-white/40 hover:scale-105'
            }`}
          >
            ⏮️ Prev
          </button>
          <div className="text-center flex-1 min-w-0">
            <h3 className={`text-2xl font-bold ${isFullscreen ? 'short:hidden' : ''}`}>🎵 Now Playing</h3>
            <p className={`text-lg mt-2 font-medium ${isFullscreen ? 'short:mt-0 short:px-2 short:truncate' : ''}`}>{currentSong.title}</p>
          </div>
          <button
            onClick={onNext}
            disabled={isLastSong}
            className={`px-4 py-2 rounded-xl font-semibold transition-all ${
              isLastSong
                ? 'bg-white/20 text-white/40 cursor-not-allowed'
                : 'bg-white/30 text-white hover:bg-white/40 hover:scale-105'
            }`}
          >
            Next ⏭️
          </button>
        </div>
      </div>
      <div className={`rounded-2xl overflow-hidden shadow-xl ${isFullscreen ? 'flex-1 min-h-0' : 'aspect-video'}`}>
        <YouTube
          videoId={currentSong.id}
          opts={opts}
          onEnd={onVideoEnd}
          onPlay={onVideoPlay}
          className="w-full h-full"
        />
      </div>
      <div
        className={`mt-6 bg-blue-50 p-4 rounded-2xl border border-blue-200/50 ${
          isFullscreen ? 'pr-32 lg:pr-4 short:hidden' : ''
        }`}
      >
        <p className="text-blue-700 font-medium">
          🎤 Grab your mic and start singing! Use YouTube controls for volume.
        </p>
      </div>
    </div>
  );
};
