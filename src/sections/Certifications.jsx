import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import aiPractitionerImg from "../assets/ai practitioner.jpg";
import cloudPractitionerImg from "../assets/cloudpractiotioner.png";
import developerAssociateImg from "../assets/developer associate.jpg";

const Certifications = () => {
  const certifications = [
    { 
      title: "AWS Certified Cloud Practitioner", 
      issuer: "Amazon Web Services",
      date: "2025",
      image: cloudPractitionerImg,
      credential: "Foundational"
    },
    { 
      title: "AWS Certified Developer - Associate", 
      issuer: "Amazon Web Services",
      date: "2025",
      image: developerAssociateImg,
      credential: "Associate"
    },
    { 
      title: "AWS Certified AI Practitioner", 
      issuer: "Amazon Web Services",
      date: "2025",
      image: aiPractitionerImg,
      credential: "Foundational"
    },
  ];

  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile on mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Track active certification based on scroll position (mobile only)
  useEffect(() => {
    if (!isMobile) return;
    
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const cardWidth = container.offsetWidth;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveIndex(Math.min(index, certifications.length - 1));
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [certifications.length, isMobile]);

  // Mouse drag handlers (mobile only)
  const handleMouseDown = (e) => {
    if (!isMobile) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !isMobile) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    if (!isMobile) return;
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isMobile) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  // Scroll to specific certification (mobile only)
  const scrollToCertification = (index) => {
    if (!isMobile) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const cardWidth = container.offsetWidth;
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
  };

  return (
    <div className="h-full w-full flex items-center justify-center overflow-hidden">
      <div className="w-full py-12">
        <h2 className="text-3xl md:text-4xl font-serif mb-6 text-center px-6">Certifications</h2>
        {isMobile && (
          <p className="text-muted text-center mb-8 text-sm px-6">Drag or swipe to explore</p>
        )}
        
        {/* Desktop: Grid Layout */}
        <div className="hidden md:block max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border border-muted/20 rounded-lg overflow-hidden hover:border-accent transition-all hover:shadow-xl group"
              >
                {/* Certificate Image */}
                <div className="relative h-56 bg-bg overflow-hidden">
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Credential Badge */}
                  <div className="absolute top-3 right-3 bg-accent text-black text-xs px-3 py-1 rounded-full font-medium">
                    {cert.credential}
                  </div>
                </div>
                
                {/* Certificate Info */}
                <div className="p-5 text-center bg-bg/50">
                  <h3 className="text-lg font-serif mb-2 text-white leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-muted text-sm mb-2">{cert.issuer}</p>
                  <p className="text-accent text-sm font-medium">{cert.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <div 
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide cursor-grab active:cursor-grabbing scroll-smooth"
          >
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex-shrink-0 w-full snap-center px-6"
              >
                <div className="max-w-sm mx-auto border border-muted/20 rounded-lg overflow-hidden hover:border-accent transition-all hover:shadow-xl group">
                  {/* Certificate Image */}
                  <div className="relative h-56 sm:h-64 bg-bg overflow-hidden">
                    <img 
                      src={cert.image} 
                      alt={cert.title}
                      className="w-full h-full object-contain p-4 sm:p-6 group-hover:scale-105 transition-transform duration-300"
                      draggable="false"
                    />
                    {/* Credential Badge */}
                    <div className="absolute top-3 right-3 bg-accent text-black text-xs px-3 py-1 rounded-full font-medium">
                      {cert.credential}
                    </div>
                  </div>
                  
                  {/* Certificate Info */}
                  <div className="p-5 text-center bg-bg/50">
                    <h3 className="text-lg sm:text-xl font-serif mb-2 text-white leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-muted text-sm mb-2">{cert.issuer}</p>
                    <p className="text-accent text-sm font-medium">{cert.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Dot Navigation - Mobile Only */}
          <div className="flex justify-center gap-3 mt-8 px-6">
            {certifications.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToCertification(idx)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === idx 
                    ? 'w-8 h-2 bg-accent' 
                    : 'w-2 h-2 bg-muted/30 hover:bg-muted/50'
                }`}
                aria-label={`Go to certification ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
