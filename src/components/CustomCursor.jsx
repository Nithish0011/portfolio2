import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [click, setClick] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile/touch - only check user agent, not pointer type
    const checkMobile = () => {
      setIsMobile(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        )
      );
    };

    checkMobile();

    // Don't run cursor on mobile
    if (isMobile) return;

    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const mouseDown = () => {
      setClick(true);
      setTimeout(() => setClick(false), 150);
    };

    // Use event delegation for better performance and dynamic elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest("a, button, input, textarea, select, [role='button']")) {
        setHover(true);
      } else {
        setHover(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", mouseDown);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", mouseDown);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <div
      className={`custom-cursor ${hover ? "cursor-hover" : ""} ${
        click ? "cursor-click" : ""
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div className="cursor-outer">
        <div className="cursor-inner"></div>
      </div>
    </div>
  );
};

export default CustomCursor;
