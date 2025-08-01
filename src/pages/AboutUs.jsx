import React, { useState } from "react";
import { motion } from "framer-motion";
import ImageCarousel from "../components/OpeningImageCarousel";
import ChatWindow from "../components/ChatWindow";
import { RiChatSmile2Line } from "react-icons/ri";


const Mission =
  " INIT SAGA is an exciting tech event designed to equip students with industry-relevant skills, foster innovation, and provide hands-on experience in real-world problem-solving. Inspired by the Python __init__ method, which signifies the beginning of an object’s journey.";

const intro = "Teams must earn at least three badges by attending workshops and participating in competitions.";
const objectives = [
  "Encourage Innovation & Problem-Solving",
  "Hands-on Learning & Skill Development",
  "Promote Collaboration & Teamwork",
  "Encourage Competitive Spirit & Engagement"
];
const criteria = [
  "W1 (No-Code/Low-Code Development) – Earn a badge by completing hands-on tasks.",
  "W2 (API & Databases) – Earn a badge by passing a quiz",
  "W3 (Git, GitHub & Version Control) – Earn a badge by passing a quiz",
  "C1 (Logical & Aptitude Competition) – Earn a badge based on performance.",
  "C2 (UI/UX Design Competition) – Earn a badge based on performance"
];

const About = () => {
  
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <div className="z-1000 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:px-6 lg:px-8">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 relative z-10"
        >
          <h1 className="text-5xl sm:text-5xl md:text-6xl font-bold text-white mb-4 font-squidFont">
            About <span className="text-pink-400 font-bold">INIT_SAGA</span>
          </h1>
        </motion.div>

        {/* Mission and Objectives Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch mb-20">
          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="backdrop-blur-lg bg-black/20 p-8 rounded-xl border border-pink-500/100 shadow-lg hover:border-pink-500 transition-all duration-300 h-full"
          >
            <h2 className="text-3xl font-bold text-pink-400 mb-6 font-squidFont">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">{Mission}</p>
          </motion.div>

          {/* Objectives Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="backdrop-blur-lg bg-black/20 p-8 rounded-xl border border-pink-500/100 shadow-lg hover:border-pink-500 transition-all duration-300 h-full"
          >
            <h3 className="text-2xl font-bold text-pink-400 mb-4 font-squidFont">Key Objectives</h3>
            <ul className="space-y-4 text-gray-300">
              {objectives.map((obj, index) => (
                <li key={index} className="flex items-center">
                  <span className="mr-3 text-pink-400">&#8226;</span> {obj}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Chatbot Button */}
    </div>
  );
};

export default About;