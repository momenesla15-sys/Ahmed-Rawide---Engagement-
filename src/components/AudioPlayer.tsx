import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music, Pause } from 'lucide-react';
import musicFile from '../assets/audio/alf-leila-we-leila.mp3';

interface AudioPlayerProps {
  autoStart?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  autoStart = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // محاولة تشغيل الموسيقى تلقائيًا عند فتح الصفحة
  useEffect(() => {
    if (!autoStart || !audioRef.current) return;

    const audio = audioRef.current;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        console.log('Autoplay blocked by browser');
      });
  }, [autoStart]);

  // تشغيل / إيقاف الموسيقى
  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Audio playback failed:', error);
      }
    }
  };

  // كتم / تشغيل الصوت
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!audioRef.current) return;

    const newMutedState = !isMuted;

    audioRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  return (
    <>
      {/* Wedding Music */}
      <audio
        ref={audioRef}
        src={musicFile}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Fixed Music Button */}
      <div
        className={`fixed bottom-5 right-5 z-50 group flex items-center space-x-1 px-2 py-2 rounded-full bg-white/95 backdrop-blur-md gold-border luxury-card-shadow text-[#3d2b1f] transition-all duration-300 hover:scale-105 ${
          isPlaying ? 'ring-2 ring-[#c5a059]/40' : ''
        }`}
      >
        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          title={isPlaying ? 'Pause Song' : 'Play Song'}
          className="flex items-center justify-center focus:outline-none"
        >
          <div
            className={`p-1 rounded-full transition-colors ${
              isPlaying
                ? 'bg-[#c5a059] text-white animate-pulse'
                : 'bg-[#e6dfd3] text-[#5c4335]'
            }`}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Music className="w-3.5 h-3.5" />
            )}
          </div>
        </button>

        {/* Mute */}
        {isPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            title={isMuted ? 'Unmute' : 'Mute'}
            className="flex items-center justify-center p-1 hover:text-[#c5a059] text-[#5c4335] transition-colors focus:outline-none border-l border-[#c5a059]/20"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        )}
      </div>
    </>
  );
};