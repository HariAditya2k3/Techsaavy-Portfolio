"use client";
import React from "react";
import { AnimatedTooltip } from "./ui/animated";
const people = [
  {
    id: 1,
    name: "MANOJ KANNA K",
    designation: "TECH LEAD",
    image:
      "/manojkanna.jpg",
  },
  {
    id: 2,
    name: "PADMA SURUTHI S",
    designation: "EVENT HEAD",
    image:
      "/Padma Suruthi S III B.jpg",
  },
  {
    id: 3,
    name: "NANDHEETHA V",
    designation: "ALUMNI NETWORK MANAGER",
    image:
      "/Nandheetha V III IT B.jpg",
  },
  {
    id: 4,
    name: "GOWTHAM M",
    designation: "JOIN ASSOCIATE HEAD",
    image:
      "/Gowtham .jpg",
  
  },
  {
    id: 5,
    name: "LINGESH J",
    designation: "DESIGN LEAD",
    image:
      "/Lingesh J II B.JPG",
  },
];

export function AnimatedTooltipPreview() {
  return (
    <div className="flex flex-row items-center justify-center mb-10 w-full">
      <AnimatedTooltip items={people} />
    </div>
  );
}
