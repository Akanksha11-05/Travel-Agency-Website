import { useEffect, useState } from "react";

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-4 h-4 bg-cyan-400 rounded-full pointer-events-none z-[9999] blur-[1px]"
      style={{
        transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
        boxShadow: "0 0 20px #22d3ee, 0 0 40px #22d3ee",
      }}
    />
  );
};

export default CursorGlow;