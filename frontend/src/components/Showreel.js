import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

const Showreel = () => {
  const showreelRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      },
      { threshold: 0.1 }
    );

    if (showreelRef.current) {
      observer.observe(showreelRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoClick = () => {
    toggleVideo();
  };

  return (
    <section 
      id="showreel" 
      ref={showreelRef}
      className="py-20 lg:py-32 bg-white dark:bg-gray-900 opacity-0 transition-all duration-1000"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Showreel Terbaru
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Saksikan highlight karya-karya terbaik kami dalam satu video yang menginspirasi
          </p>
        </div>
        
        <div className="relative max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer" onClick={handleVideoClick}>
            {/* Video placeholder with thumbnail */}
            <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
              <img 
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Showreel thumbnail"
                className="w-full h-full object-cover"
              />
              
              {/* Play/Pause overlay */}
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors duration-300">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {isPlaying ? (
                    <Pause size={32} className="text-white ml-1" />
                  ) : (
                    <Play size={32} className="text-white ml-1" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Hidden video element for future implementation */}
            <video 
              ref={videoRef}
              className="hidden w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              {/* Video source will be added when available */}
              <source src="" type="video/mp4" />
            </video>
          </div>
          
          {/* Video info */}
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              Creativa Showreel 2024
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Koleksi karya visual terbaik kami sepanjang tahun
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showreel;