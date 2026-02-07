import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import idCardImg from "../assets/NithishIDcard.png";
import { FaMapMarkerAlt, FaBriefcase, FaGraduationCap } from "react-icons/fa";

// Helper function to calculate total experience
const calculateTotalExperience = (startDate) => {
  const start = new Date(startDate);
  const now = new Date();
  
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (years === 0) {
    return `${months}+ ${months === 1 ? 'Month' : 'Months'} Experience`;
  } else if (months === 0) {
    return `${years}+ ${years === 1 ? 'Year' : 'Years'} Experience`;
  } else {
    return `${years}+ ${years === 1 ? 'Year' : 'Years'} Experience`;
  }
};

// Helper function to calculate experience duration for timeline
const calculateExperience = (startDate) => {
  const start = new Date(startDate);
  const now = new Date();
  
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (years === 0) {
    return `${months} ${months === 1 ? 'month' : 'months'}`;
  } else if (months === 0) {
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  } else {
    return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
  }
};

const Experience = () => {
  // Your career start date (when you started your first job)
  const careerStartDate = "2025-02-01"; // Change to your actual start date (YYYY-MM-DD)
  
  // Hanging animation logic
  const rotation = useMotionValue(0);
  const swing = useSpring(rotation, {
    stiffness: 40,
    damping: 10,
    mass: 1,
  });

  useEffect(() => {
    let frame;
    let t = 0;

    // Idle sway (like air movement)
    const idle = () => {
      t += 0.05;
      rotation.set(Math.sin(t) * 2);
      frame = requestAnimationFrame(idle);
    };

    idle();
    return () => cancelAnimationFrame(frame);
  }, [rotation]);

  // Mouse = wind force
  const handleMouseMove = (e) => {
    const center = window.innerWidth / 2;
    const delta = (e.clientX - center) / center;
    rotation.set(delta * 15);
  };
  
  const experiences = [
    {
      role: "Software Engineer",
      company: "Bizcloud Experts",
      startDate: "2025-02-01", // Change to your real joining date (YYYY-MM-DD)
      isCurrent: true,
    },
    {
      role: "Intern",
      company: "BlueStocks",
      period: "2 Months",
      isCurrent: false,
    },
  ];

  return (
    <div className="h-full w-full flex items-center justify-center overflow-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-8 sm:mb-12 text-center">
          Experience
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* ID Card */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:sticky lg:top-8 flex justify-center"
            onMouseMove={handleMouseMove}
          >
            {/* HANGER */}
            <div className="relative flex flex-col items-center">
              {/* STRING */}
              <div className="w-[2px] h-24 bg-gradient-to-b from-neutral-400 to-neutral-600 opacity-70" />
              
              {/* ID CARD */}
              <motion.div
                style={{ rotate: swing }}
                className="origin-top"
              >
                <div className="bg-gradient-to-br from-bg via-bg to-accent/5 border border-accent/20 rounded-2xl p-6 sm:p-8 shadow-2xl max-w-md mx-auto">
              {/* Header Strip */}
              <div className="bg-accent h-2 rounded-full mb-4 sm:mb-6"></div>
              
              {/* Photo - Circular */}
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-accent/30 overflow-hidden shadow-lg">
                  <img 
                    src={idCardImg} 
                    alt="Nithish" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Info */}
              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-serif text-white mb-2">
                  Nithish
                </h3>
                <p className="text-accent text-xs sm:text-sm font-medium mb-1">
                  Software Engineer
                </p>
                
                
                {/* Details */}
                <div className="space-y-2 sm:space-y-3 text-left bg-bg/50 rounded-lg p-3 sm:p-4 border border-muted/10">
                  <div className="flex items-center gap-2 sm:gap-3 text-muted text-xs sm:text-sm">
                    <FaMapMarkerAlt className="text-accent flex-shrink-0" />
                    <span>Hyderabad, India</span>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 text-muted text-xs sm:text-sm">
                    <FaBriefcase className="text-accent flex-shrink-0" />
                    <span>{calculateTotalExperience(careerStartDate)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 text-muted text-xs sm:text-sm">
                    <FaGraduationCap className="text-accent flex-shrink-0" />
                    <span>MCA</span>
                  </div>
                </div>
              </div>
              
              {/* Footer */}
              <div className="border-t border-accent/20 pt-3 sm:pt-4 text-center">
                <p className="text-[10px] sm:text-xs text-muted">
                  Employee ID: DEV-{new Date().getFullYear()}-001
                </p>
                <p className="text-[10px] sm:text-xs text-muted/60 mt-1">
                  Valid Till: Dec {new Date().getFullYear() + 1}
                </p>
              </div>
            </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 sm:space-y-10"
          >
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="border-l-2 border-accent pl-4 sm:pl-6 relative"
              >
                {/* Dot indicator */}
                <span className="absolute -left-[7px] top-1 w-3 h-3 bg-accent rounded-full"></span>
                
                <h3 className="text-base sm:text-lg md:text-xl font-serif mb-1">
                  {exp.role}
                </h3>
                
                <p className="text-muted text-xs sm:text-sm">{exp.company}</p>
                
                <p className="text-muted text-[10px] sm:text-xs mt-1">
                  {exp.isCurrent
                    ? `${new Date(exp.startDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        year: 'numeric' 
                      })} – Present · ${calculateExperience(exp.startDate)}`
                    : exp.period}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
