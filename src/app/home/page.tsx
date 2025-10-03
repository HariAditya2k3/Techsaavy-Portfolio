'use client';

import "../globals.css";
import { Inter } from "next/font/google";
import { useState, useEffect } from "react";
import Image from "next/image"; // Import Next.js Image

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<null | (typeof events)[0]>(null); // Fixed Type

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const events = [
  
    {
      imgSrc: "/dev-arena.jpg", // Ensure this image is in the public folder
      title: "Dev Arena - 24 Hours Hackathon",
      description: "Registrations Open",
      participants: "2 - 4",
      amount: "₹600",
      date: "October 16, 2025",
      time: "9:00 AM",
      prize: "₹1,00,000 Worth of Prizes",
      venue: "Easwari College of Engineering",


      registrationLink: "https://dev-arena-one.vercel.app/",
      isClosed: false, // New property to indicate closed registration
    },
  ];

  return (
    <div className={`${inter.className} min-h-screen bg-black text-white flex items-center justify-center p-4`}>
      <div className="max-w-md w-full">
        {events.map((event, index) => (
          <div
            key={index}
            className={`relative border-2 border-red-600 rounded-lg overflow-hidden transition-all duration-500 transform 
              hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,0,0.8)] cursor-pointer bg-gray-900 p-4 
              ${event.isClosed ? "opacity-50 cursor-not-allowed" : ""}`} // Apply fade effect
            onClick={() => !event.isClosed && setSelectedEvent(event)} // Prevent modal opening for closed event
          >
            <div className="w-full aspect-[4/5] flex items-center justify-center">
              <Image
                src={event.imgSrc}
                alt={event.title}
                width={300}
                height={375}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="font-bold text-lg text-red-500">{event.title}</h3>
              <p className="text-gray-300">{event.description}</p>
              <p className="text-sm text-gray-400 mt-2">
                {event.date} | {event.time}
              </p>
              <button
                className={`mt-4 px-6 py-2 text-white rounded-lg transition-all ${
                  event.isClosed ? "bg-gray-500 cursor-not-allowed opacity-50" : "bg-red-600 hover:bg-red-700"
                }`}
                disabled={event.isClosed} // Disable button for closed event
              >
                {event.isClosed ? "Registrations Closed" : "Register Now"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Event Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 p-4">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg max-w-lg w-full border border-red-600">
            <h2 className="text-red-500 text-2xl font-bold">{selectedEvent.title}</h2>
            <p className="text-gray-300 mt-2">{selectedEvent.description}</p>

            <div className="text-sm text-gray-400 mt-4 space-y-2">
              <p>
                <strong>Date:</strong> {selectedEvent.date} | <strong>Time:</strong> {selectedEvent.time}
              </p>
              <p>
                <strong>Participants:</strong> {selectedEvent.participants} | <strong>Fee:</strong> {selectedEvent.amount}
              </p>
              <p>
                <strong>Prize:</strong> {selectedEvent.prize} | <strong>Venue:</strong> {selectedEvent.venue}
              </p>
            </div>

           <div className="flex justify-between mt-6">
  <button
    className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all"
    onClick={() => setSelectedEvent(null)}
  >
    Cancel
  </button>

  {selectedEvent?.registrationLink ? (
    <a href={selectedEvent.registrationLink} target="_blank" rel="noopener noreferrer">
      <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all">
        Register Here
      </button>
    </a>
  ) : (
    <button className="px-6 py-2 bg-gray-500 text-white rounded-lg cursor-not-allowed opacity-50" disabled>
      Registrations Closed
    </button>
  )}
</div>

          </div>
        </div>
      )}
    </div>
  );
}