import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import CustomCursor from "./components/CustomCursor";
import Chatbot from "./components/Chatbot";

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [showContact, setShowContact] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const sections = {
    hero: <Hero onContactClick={() => setShowContact(true)} />,
    skills: <Skills />,
    experience: <Experience />,
    projects: <Projects />,
    certifications: <Certifications />,
  };

  const menuItems = [
    { value: "hero", label: "Home" },
    { value: "skills", label: "Skills" },
    { value: "experience", label: "Experience" },
    { value: "projects", label: "Projects" },
    { value: "certifications", label: "Certifications" },
  ];

  const handleMenuSelect = (value) => {
    setActiveSection(value);
    setIsDropdownOpen(false);
  };

  const currentLabel = menuItems.find(item => item.value === activeSection)?.label || "Home";

  return (
    <div className="h-screen w-screen overflow-hidden animated-dark-bg">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Chatbot */}
      <Chatbot />
      
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-bg/80 backdrop-blur border-b border-muted/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-8 py-4">
          <button 
            onClick={() => setActiveSection("hero")}
            className="text-xl font-serif hover:text-accent transition-colors"
          >
            Nithish
          </button>
          
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-sm text-muted">
            {["skills", "experience", "projects", "certifications"].map(item => (
              <li key={item}>
                <button
                  onClick={() => setActiveSection(item)}
                  className={`hover:text-white transition-colors uppercase ${
                    activeSection === item ? "text-accent" : ""
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          <div className="md:hidden relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-bg/50 text-white border border-muted/20 rounded-lg px-4 py-2 text-sm hover:border-accent/50 transition-colors"
            >
              <span>{currentLabel}</span>
              <motion.div
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <FiChevronDown className="text-lg" />
              </motion.div>
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  
                  {/* Dropdown Content */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-bg/95 backdrop-blur-lg border border-muted/20 rounded-lg shadow-xl overflow-hidden z-50"
                  >
                    {menuItems.map((item, index) => (
                      <motion.button
                        key={item.value}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleMenuSelect(item.value)}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                          activeSection === item.value
                            ? "bg-accent/10 text-accent border-l-2 border-accent"
                            : "text-muted hover:bg-muted/10 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </motion.button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="h-full w-full pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            {sections[activeSection]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContact(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            />
            
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-[101] flex items-center justify-center p-6 pointer-events-none"
            >
              <div 
                className="bg-bg border border-muted/20 rounded-2xl p-8 max-w-md w-full relative pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowContact(false);
                  }}
                  className="modal-close-btn absolute top-4 right-4 text-muted hover:text-white text-2xl transition-colors"
                  aria-label="Close contact modal"
                >
                  ✕
                </button>
                <Contact />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
