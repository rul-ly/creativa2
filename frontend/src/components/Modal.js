import React, { useEffect, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Modal = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const autoplayRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    // Focus modal for accessibility
    if (modalRef.current) {
      modalRef.current.focus();
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, []);

  // Autoplay for image galleries
  useEffect(() => {
    if (project.type === 'image' && project.images && project.images.length > 1 && isAutoplay) {
      autoplayRef.current = setInterval(() => {
        setCurrentImageIndex((prevIndex) => 
          prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
    }
    
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [project, isAutoplay, currentImageIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && project.type === 'image') {
        e.preventDefault();
        navigateImage('prev');
      } else if (e.key === 'ArrowRight' && project.type === 'image') {
        e.preventDefault();
        navigateImage('next');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const navigateImage = (direction) => {
    if (!project.images || project.images.length <= 1) return;
    
    // Stop autoplay when user manually navigates
    setIsAutoplay(false);
    
    if (direction === 'next') {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
      );
    } else {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
      );
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Modal untuk ${project.title}`}
    >
      <div 
        ref={modalRef}
        className="relative max-w-6xl max-h-[90vh] w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden animate-scale-up"
        tabIndex="-1"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
          aria-label="Tutup modal"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="flex flex-col h-full">
          {/* Media content */}
          <div className="flex-1 relative">
            {project.type === 'image' ? (
              <div className="relative h-96 md:h-[500px] lg:h-[600px]">
                <img 
                  src={project.images ? project.images[currentImageIndex] : project.thumbnail}
                  alt={`${project.title} - Gambar ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation for multiple images */}
                {project.images && project.images.length > 1 && (
                  <>
                    {/* Navigation buttons */}
                    <button
                      onClick={() => navigateImage('prev')}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                      aria-label="Gambar sebelumnya"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    
                    <button
                      onClick={() => navigateImage('next')}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                      aria-label="Gambar selanjutnya"
                    >
                      <ChevronRight size={24} />
                    </button>
                    
                    {/* Image counter */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {project.images.length}
                    </div>
                    
                    {/* Autoplay indicator */}
                    {isAutoplay && (
                      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        Auto
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="h-96 md:h-[500px] lg:h-[600px] bg-gray-900 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  <p>Video Player</p>
                  <p className="text-sm text-gray-300 mt-2">{project.title}</p>
                </div>
              </div>
            )}
          </div>
          
          {/* Project info */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 capitalize">
                  {project.category}
                </p>
              </div>
              
              {/* Image dots indicator */}
              {project.type === 'image' && project.images && project.images.length > 1 && (
                <div className="flex space-x-2">
                  {project.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentImageIndex(index);
                        setIsAutoplay(false);
                      }}
                      className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                        index === currentImageIndex
                          ? 'bg-gray-900 dark:bg-white'
                          : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                      }`}
                      aria-label={`Pergi ke gambar ${index + 1}`}
                    >
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {project.description && (
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;