import { motion, AnimatePresence } from "framer-motion";
import truckImg from "../assets/truck.png";

// Main Animation Component
const TruckAnimation = ({ show, onComplete }) => {
  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] pointer-events-none"
      >
        {/* Truck Image Animation */}
        <motion.div
          initial={{ x: "100vw" }}
          animate={{ x: "-100vw" }}
          transition={{
            duration: 8,
            ease: "linear",
          }}
          onAnimationComplete={onComplete}
          className="absolute bottom-32 w-64 h-auto"
        >
          <img 
            src={truckImg} 
            alt="Logistics Truck" 
            className="w-full h-auto object-contain transform scale-x-[-1]"
            style={{ filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))" }}
          />
        </motion.div>

        {/* Road/Ground Line */}
        <div className="absolute bottom-28 left-0 right-0 h-1 bg-muted/20"></div>

      
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-accent/90 text-black px-6 py-3 rounded-lg font-medium shadow-lg"
        >
          <span className="text-sm">🚚 Logistics & Shipment Management</span>
        </motion.div>

        {/* Close button */}
        <button
          onClick={onComplete}
          className="absolute top-6 right-6 bg-accent text-black w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity text-xl pointer-events-auto"
          aria-label="Close animation"
        >
          ✕
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default TruckAnimation;
