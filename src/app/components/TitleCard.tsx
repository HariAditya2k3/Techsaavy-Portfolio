"use client";

import React, { useState, useEffect } from "react";
import { FloatingNavDemo } from './Navbar';

const TitleCard = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 720);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative min-h-[200px] p-8 rounded-2xl shadow-2xl bg-black">
      <div className="relative z-10">
        <FloatingNavDemo />
      </div>
      
      <div className="flex items-center justify-center mt-8">
        <h1 className="text-4xl md:text-6xl font-bold text-red-600 animate-pulse">
          Register Soon
        </h1>
      </div>
    </div>
  );
};

export default TitleCard;