import { useEffect, useRef, useState, useMemo } from "react";
import Matter from "matter-js";
import { motion, AnimatePresence } from "framer-motion";

const { Composite } = Matter;

const skillCategories = {
  Frontend: [
    "React.js", "JavaScript", "HTML", "CSS", "Tailwind",
    "Framer Motion", "Three.js", "Responsive Design"
  ],
  Backend: [
    "Node.js", "Express", "REST APIs", "Server-side logic",
    "Authentication", "Middleware"
  ],
  Database: [
    "MySQL", "Query Optimization", "Schema Design",
    "Relationships", "Pagination"
  ],
  "Cloud & DevOps": [
    "AWS S3", "Lambda", "API Gateway", "DynamoDB",
    "Serverless", "DMS", "CloudFront", "CI/CD", "AWS SDK", "Terraform"
  ],
  Additional: [
    "OCR Integration", "Real-time Chat", "WordPress Development"
  ]
};

const Skills = () => {
  const sceneRef = useRef(null);
  const engineRef = useRef(null);
  const renderRef = useRef(null);
  const [active, setActive] = useState(null);
  const [hoveredBubble, setHoveredBubble] = useState(null);
  const [, forceUpdate] = useState({});
  const [poppingBubble, setPoppingBubble] = useState(null);
  const [popPosition, setPopPosition] = useState({ x: 0, y: 0 });

  const popSound = useMemo(() => {
    try {
      return new Audio("/pop.mp3");
    } catch {
      console.warn("Pop sound not loaded");
      return null;
    }
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return;

    const {
      Engine,
      Render,
      Runner,
      Bodies,
      Composite,
      Mouse,
      MouseConstraint,
      Events
    } = Matter;

    const engine = Engine.create({
      gravity: { x: 0, y: 0 } // floating effect - no gravity
    });
    engineRef.current = engine;

    const width = sceneRef.current.offsetWidth || Math.min(window.innerWidth - 32, 1200);
    const height = Math.min(window.innerHeight * 0.6, 500);

    const render = Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "transparent",
        pixelRatio: window.devicePixelRatio
      }
    });
    renderRef.current = render;

    // Invisible walls to keep bubbles contained
    const walls = [
      Bodies.rectangle(width / 2, height + 25, width, 50, { isStatic: true, render: { visible: false } }),
      Bodies.rectangle(width / 2, -25, width, 50, { isStatic: true, render: { visible: false } }),
      Bodies.rectangle(-25, height / 2, 50, height, { isStatic: true, render: { visible: false } }),
      Bodies.rectangle(width + 25, height / 2, 50, height, { isStatic: true, render: { visible: false } })
    ];

    Composite.add(engine.world, walls);

    // Create bubbles with gentle initial velocities - responsive sizing
    const bubbleRadius = width < 640 ? 45 : 55; // Smaller bubbles on mobile
    
    Object.keys(skillCategories).forEach((title, i) => {
      const bubble = Bodies.circle(
        100 + (i * (width - 200) / Object.keys(skillCategories).length),
        150 + Math.random() * 200,
        bubbleRadius,
        {
          restitution: 0.8,
          friction: 0,
          frictionAir: 0.005,
          label: title,
          render: {
            fillStyle: "rgba(212, 175, 55, 0.15)",
            strokeStyle: "rgba(212, 175, 55, 0.6)",
            lineWidth: 2
          }
        }
      );

      // Add initial velocity for continuous movement
      Matter.Body.setVelocity(bubble, {
        x: (Math.random() - 0.5) * 3,
        y: (Math.random() - 0.5) * 3
      });

      Composite.add(engine.world, bubble);
    });

    // Mouse interaction for dragging
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Composite.add(engine.world, mouseConstraint);

    // Hover detection
    Events.on(mouseConstraint, "mousemove", (event) => {
      const mousePosition = event.mouse.position;
      const bodies = Composite.allBodies(engine.world);
      
      let foundHover = null;
      bodies.forEach((body) => {
        if (body.label && skillCategories[body.label]) {
          const dx = mousePosition.x - body.position.x;
          const dy = mousePosition.y - body.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < bubbleRadius) {
            foundHover = body.label;
          }
        }
      });
      
      setHoveredBubble(foundHover);
    });

    // Click detection
    render.canvas.addEventListener("click", (e) => {
      const rect = render.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const bodies = Composite.allBodies(engine.world);

      bodies.forEach((body) => {
        if (body.label && skillCategories[body.label]) {
          const dx = mouseX - body.position.x;
          const dy = mouseY - body.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < bubbleRadius) {
            if (popSound) {
              popSound.currentTime = 0;
              popSound.play().catch(() => {});
            }
            setActive(body.label);
          }
        }
      });
    });

    // Add gentle random forces to keep bubbles moving continuously
    Events.on(engine, "beforeUpdate", () => {
      const bodies = Composite.allBodies(engine.world);
      bodies.forEach((body) => {
        if (body.label && skillCategories[body.label]) {
          // Apply random force more frequently to keep movement
          if (Math.random() < 0.05) {
            Matter.Body.applyForce(body, body.position, {
              x: (Math.random() - 0.5) * 0.002,
              y: (Math.random() - 0.5) * 0.002
            });
          }
          
          // Maintain minimum velocity to prevent bubbles from stopping
          const speed = Math.sqrt(body.velocity.x ** 2 + body.velocity.y ** 2);
          if (speed < 0.5) {
            Matter.Body.setVelocity(body, {
              x: body.velocity.x + (Math.random() - 0.5) * 0.5,
              y: body.velocity.y + (Math.random() - 0.5) * 0.5
            });
          }
          
          // Cap maximum velocity to keep it smooth
          if (speed > 4) {
            Matter.Body.setVelocity(body, {
              x: (body.velocity.x / speed) * 4,
              y: (body.velocity.y / speed) * 4
            });
          }
        }
      });
    });

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    // Animation loop to update React component with physics positions
    const animationLoop = setInterval(() => {
      forceUpdate({});
    }, 1000 / 60); // 60 FPS

    // Cleanup
    return () => {
      clearInterval(animationLoop);
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
    };
  }, [popSound]);

  return (
    <>
      <div className="relative min-h-[500px] h-[60vh] max-h-[600px] w-full overflow-hidden px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-2 text-center text-accent pt-4">
          Skills
        </h2>
        <p className="text-center text-muted text-xs sm:text-sm md:text-base mb-4 sm:mb-6">
          Pop the bubbles to explore my skills!
        </p>

        {/* physics canvas - hidden but running */}
        <div 
          ref={sceneRef} 
          className="absolute inset-0 opacity-0 pointer-events-none"
        />

        {/* Glassy transparent bubbles overlay */}
        <div className="absolute inset-0 px-2">
          {engineRef.current && renderRef.current && 
            Composite.allBodies(engineRef.current.world)
              .filter(body => body.label && skillCategories[body.label])
              .map((body) => {
                const bubbleSize = window.innerWidth < 640 ? 90 : 110;
                const bubbleRadius = bubbleSize / 2;
                
                return (
                  <motion.div
                    key={body.label}
                    className="absolute cursor-pointer"
                    style={{
                      left: body.position.x - bubbleRadius,
                      top: body.position.y - bubbleRadius,
                      width: `${bubbleSize}px`,
                      height: `${bubbleSize}px`
                    }}
                    onClick={(e) => {
                      // Get click position for particle effect
                      const rect = e.currentTarget.getBoundingClientRect();
                      setPopPosition({
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2
                      });
                      
                      // Trigger pop animation
                      setPoppingBubble(body.label);
                      
                      // Play sound
                      if (popSound) {
                        popSound.currentTime = 0;
                        popSound.play().catch(() => {});
                      }
                      
                      // Show modal after animation
                      setTimeout(() => {
                        setActive(body.label);
                        setPoppingBubble(null);
                      }, 300);
                    }}
                    whileHover={{ scale: 1.1 }}
                    animate={{
                      scale: poppingBubble === body.label ? 0 : (hoveredBubble === body.label ? 1.05 : 1),
                      opacity: poppingBubble === body.label ? 0 : 1
                    }}
                    transition={{ 
                      type: poppingBubble === body.label ? "spring" : "spring",
                      stiffness: poppingBubble === body.label ? 500 : 300,
                      damping: poppingBubble === body.label ? 25 : 20
                    }}
                    onMouseEnter={() => setHoveredBubble(body.label)}
                    onMouseLeave={() => setHoveredBubble(null)}
                  >
                    {/* Glassy bubble */}
                    <div className="w-full h-full rounded-full relative
                                  bg-gradient-to-br from-accent/10 via-accent/5 to-transparent
                                  backdrop-blur-md
                                  border-2 border-accent/30
                                  shadow-[0_0_30px_rgba(212,175,55,0.2)]
                                  hover:shadow-[0_0_50px_rgba(212,175,55,0.4)]
                                  hover:border-accent/50
                                  transition-all duration-300
                                  flex items-center justify-center">
                      
                      {/* Inner glow */}
                      <div className="absolute inset-2 rounded-full 
                                    bg-gradient-to-br from-accent/5 to-transparent
                                    blur-sm" />
                      
                      {/* Text */}
                      <span className="relative z-10 text-[10px] sm:text-xs md:text-sm font-semibold 
                                     text-accent text-center px-1 sm:px-2
                                     drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        {body.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })
          }
        </div>

        {/* Pop Particle Effect - Fixed positioning for proper centering */}
        <AnimatePresence>
          {poppingBubble && (
            <div
              className="fixed pointer-events-none z-50"
              style={{
                left: popPosition.x,
                top: popPosition.y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {/* Create 8 particles in a circle */}
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8;
                const distance = 50;
                const x = Math.cos((angle * Math.PI) / 180) * distance;
                const y = Math.sin((angle * Math.PI) / 180) * distance;
                
                return (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ 
                      x: x, 
                      y: y, 
                      opacity: 0, 
                      scale: 0 
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      duration: 0.5,
                      ease: "easeOut"
                    }}
                    className="absolute w-3 h-3 bg-accent rounded-full"
                    style={{
                      boxShadow: '0 0 10px rgba(212, 175, 55, 0.8)'
                    }}
                  />
                );
              })}
              
              {/* Center burst ring */}
              <motion.div
                initial={{ scale: 0.5, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute w-20 h-20 border-4 border-accent rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              />
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* popup modal - OUTSIDE the relative container */}
      <AnimatePresence>
        {active && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
              onClick={() => setActive(null)}
            />
            
            {/* Modal */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                         bg-bg/95 backdrop-blur-xl border-2 border-accent/40 
                         rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(212,175,55,0.3)]
                         w-[90vw] max-w-md max-h-[80vh] overflow-hidden
                         flex flex-col z-[101]"
            >
              <h3 className="text-accent text-xl sm:text-2xl mb-4 sm:mb-6 font-serif flex-shrink-0">{active}</h3>

              <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
                {skillCategories[active].map((skill, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-muted text-sm sm:text-base"
                  >
                    • {skill}
                  </motion.p>
                ))}
              </div>

              <button
                onClick={() => setActive(null)}
                className="mt-4 sm:mt-6 px-6 py-2 bg-accent/10 hover:bg-accent/20 
                           text-accent border border-accent/30 rounded-lg
                           transition-all duration-300 font-medium text-sm sm:text-base
                           flex-shrink-0"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Skills;
