import React, { useState } from "react";
import { motion } from "framer-motion";
import ImageCarousel from "../components/OpeningImageCarousel";
import ChatWindow from "../components/ChatWindow";
import { RiChatSmile2Line } from "react-icons/ri";

const Mission =
  " INIT SAGA is an exciting tech event designed to equip students with industry-relevant skills, foster innovation, and provide hands-on experience in real-world problem-solving. Inspired by the Python __init__ method, which signifies the beginning of an object’s journey.";

const intro =
  "Participants can earn badges through workshops and competitions:";
const intro1 = "To qualify for the jury round, participants must earn at least 3 badges from any combination of workshops and competitions.";
const outro = "The final score will determine the top-ranking projects";
const objectives = [
  "Encourage Innovation & Problem-Solving",
  "Hands-on Learning & Skill Development",
  "Promote Collaboration & Teamwork",
  "Encourage Competitive Spirit & Engagement",
];
const criteria = [
  "Workshop 1: Low-Code/No-Code (Quiz-Based) → Score above the 50th percentile in the quiz.",
  "Workshop 2: API & Database Integration (Hands-on Challenge) → Successfully complete the challenge.",
  "Workshop 3: GitHub (Quiz-Based) → Score above the 50th percentile in the quiz.",
  "Competition Badge 1 → Earned based on competition performance.",
  "Competition Badge 2 → Earned based on competition performance.",
];

const evaluation = [
  "Innovation & Creativity – 6 points",
  "Technical Implementation – 6 points",
  "Functionality & Execution – 6 points",
  "User Experience & Design – 5 points",
  "Presentation & Explanation – 4 points",
  "Impact & Feasibility – 3 points"
];

const Win = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <div className="min-h-screen py-20 z-1000 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:px-6 lg:px-8">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
          className="text-center mb-16 relative z-10"
        >
          <h1 className="text-5xl sm:text-5xl md:text-6xl font-bold text-white mb-4 font-squidFont">
            Badges and <span className="text-pink-400 font-bold">Winning</span>
          </h1>
        </motion.div>

        {/* Mission and Objectives Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch mb-20">
          {/* Mission Section */}
          {/* <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="backdrop-blur-lg bg-black/20 p-8 rounded-xl border border-pink-500/100 shadow-lg hover:border-pink-500 transition-all duration-300 h-full"
          >
            <h2 className="text-3xl font-bold text-pink-400 mb-6 font-squidFont">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">{Mission}</p>
          </motion.div> */}

          {/* Objectives Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="backdrop-blur-lg bg-black/20 p-8 rounded-xl border border-pink-500/100 shadow-lg hover:border-pink-500 transition-all duration-300 h-full"
          >
            <h3 className="text-2xl font-bold text-pink-400 mb-4 font-squidFont">
              Earning Badges
            </h3>
            <p className="text-gray-300 leading-relaxed">{intro}</p>
            <br />
            <ul className="space-y-4 text-gray-300">
              {criteria.map((obj, index) => (
                <li key={index} className="flex items-center">
                  <span className="mr-3 text-pink-400">&#8226;</span> {obj}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="backdrop-blur-lg bg-black/20 p-8 rounded-xl border border-pink-500/100 shadow-lg hover:border-pink-500 transition-all duration-300 h-full">
            <h3 className="text-2xl font-bold text-pink-400 mb-4 font-squidFont">
              Qualifying for jury round
            </h3>
            <p className="text-gray-300 leading-relaxed">{intro1}</p>
            <br />
            <ul className="space-y-4 text-gray-300">
              {evaluation.map((obj, index) => (
                <li key={index} className="flex items-center">
                  <span className="mr-3 text-pink-400">&#8226;</span> {obj}
                </li>
              ))}
            </ul>
            <br />
            <p className="text-gray-300 leading-relaxed">{outro}</p>
          </motion.div>
        </div>
      </div>

      {/* Chatbot Button */}
    </div>
  );
};

export default Win;
