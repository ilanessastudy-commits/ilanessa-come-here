import React from 'react';
import { Play } from 'lucide-react';

interface Props {
  videoUrl?: string;
  title?: string;
  className?: string;
}

const VideoPlayer: React.FC<Props> = ({ 
  videoUrl = '', 
  title = 'Видео урок',
  className = '' 
}) => {
  // Check if it's a YouTube URL
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
  };

  const youtubeId = getYouTubeId(videoUrl);

  if (youtubeId) {
    return (
      <div className={`rounded-2xl overflow-hidden border-2 border-primary/30 shadow-card ${className}`}>
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  if (videoUrl) {
    return (
      <div className={`rounded-2xl overflow-hidden border-2 border-primary/30 shadow-card ${className}`}>
        <video
          className="w-full"
          controls
          src={videoUrl}
          poster=""
        >
          Ваш браузер не поддерживает видео.
        </video>
      </div>
    );
  }

  // Placeholder when no video
  return (
    <div className={`rounded-2xl overflow-hidden border-2 border-primary/30 shadow-card bg-card ${className}`}>
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-3 shadow-glow">
            <Play size={28} className="text-primary-foreground ml-1" />
          </div>
          <p className="text-muted-foreground font-medium">{title}</p>
          <p className="text-xs text-muted-foreground/70 mt-1">Видео будет здесь</p>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
