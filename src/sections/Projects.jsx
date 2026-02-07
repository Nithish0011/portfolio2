import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import TruckAnimation from "../animations/TruckAnimation";

const Projects = () => {
  const projects = [
    { 
      title: "Logistics Management System", 
      desc: "Developed a cloud-based logistics platform with AWS serverless architecture. Implemented automated workflows for shipment tracking and delivery management.",
      tech: ["AWS", "Backend", "API"],
      hasAnimation: true
    },
    { 
      title: "Booking Management Platform", 
      desc: "Built a comprehensive booking and reservation system with React. Created intuitive UI components for scheduling and user management.",
      tech: ["React", "Frontend", "UI/UX"]
    },
    { 
      title: "Document Processing System", 
      desc: "Engineered an intelligent OCR solution for automated document processing. Implemented multi-page scanning and data extraction.",
      tech: ["OCR", "Python", "Automation"]
    },
    { 
      title: "Expense Management Application", 
      desc: "Developed a full-stack expense tracking system. Integrated OCR technology for automatic receipt scanning and bill processing.",
      tech: ["React", "OCR", "Full Stack"]
    },
  ];

  const [showTruckAnimation, setShowTruckAnimation] = useState(false);
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-trigger truck animation when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTruckAnimation(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Track active project based on scroll position
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const cardWidth = 320 + 24; // card width (80 * 4px) + gap (24px)
      const index = Math.round(scrollPosition / cardWidth);
      setActiveIndex(Math.min(index, projects.length - 1));
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [projects.length]);

  const handleTruckAnimationComplete = () => {
    setShowTruckAnimation(false);
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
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

  // Scroll to specific project
  const scrollToProject = (index) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const cardWidth = 320 + 24; // card width + gap
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
  };

  return (
    <div className="h-full w-full flex items-center justify-center overflow-hidden">
      {/* Truck Animation Overlay */}
      <TruckAnimation 
        show={showTruckAnimation} 
        onComplete={handleTruckAnimationComplete}
      />
      
      <div className="w-full px-6 py-12">
        <h2 className="text-3xl md:text-4xl font-serif mb-8 text-center">Projects</h2>
        <p className="text-muted text-center mb-8 text-sm">Drag or scroll to explore</p>
        
        {/* Horizontal Scrolling Container */}
        <div 
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="flex gap-6 overflow-x-auto pb-6 px-4 cursor-grab active:cursor-grabbing scroll-smooth scrollbar-hide"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex-shrink-0 w-80 border border-muted/20 rounded-lg p-6 bg-bg/50 backdrop-blur hover:border-accent transition-all hover:shadow-xl group"
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-xl font-serif text-white group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                {project.hasAnimation && (
                  <button
                    onClick={() => setShowTruckAnimation(true)}
                    className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full hover:bg-accent/30 transition-colors"
                    title="Replay animation"
                  >
                    🚚
                  </button>
                )}
              </div>
              
              <p className="text-muted text-sm mb-4 leading-relaxed">
                {project.desc}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIdx) => (
                  <span 
                    key={techIdx}
                    className="px-3 py-1 text-xs border border-accent/30 rounded-full text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator - Interactive Dots */}
        <div className="flex justify-center gap-3 mt-6">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToProject(idx)}
              className={`transition-all duration-300 rounded-full ${
                activeIndex === idx 
                  ? 'w-8 h-2 bg-accent' 
                  : 'w-2 h-2 bg-muted/30 hover:bg-muted/50'
              }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
