import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
// import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import spectrum from "/assets/Events/apis.jpeg"
import StartupWorkshop from "/assets/Events/StartupWorkshop.jpg"
import AIWorkshop from "/assets/Events/AIWorkshop.jpg"
import Hackathon from "/assets/Events/Hackathon.jpg"
import Trade from "/assets/Events/tradevortex.png"
import TradeRuleBook from "/assets/Events/TradeVortex.pdf"
import lowc from "/assets/Events/lowc.jpeg"
const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  // const { user } = useAuth() || {};

  const events = [
    {
      title: "API & Databases",
      type: "workshop",
      date: "Mar 28, 2025",
      description: "hands-on working with API's and DB's",
      categories: ["requirements 1", "requirements 2", "requirements 3"],
      details: {
        venue: "MRIT",
        time: "10:10 AM - 12:50 PM",
        prize: "To Be Revealed Soon",
        teamSize: "1-4 members",
      },
      rulebookLink: "https://drive.google.com/drive/folders/1HjNUSyh1WqEV9kBBSodn7lJXke0BaGCA",
      registrationLink: "https://unstop.com/p/spectrum-sprint-roboweek-30-nit-hamirpur-1386660",
      image: spectrum,
    },
    {
      title: "Git,No-Code/Low-Code Development",
      type: "workshop",
      date: "Mar 28, 2025",
      description: "Basic coding practice",
      categories: ["requirements 1", "requirements 2", "requirements 3"],
      details: {
        venue: "MLRIT",
        time: "10:10 AM - 12:50 PM",
        prize: "To Be Revealed Soon",
        teamSize: "1-4 members",
      },
      rulebookLink: "https://drive.google.com/drive/folders/1WEZN5u2NeMCgfxDnXiseWZcExQbcxbRM",
      registrationLink: "https://unstop.com/competitions/mecha-mayhem-roboweek-30-nit-hamirpur-1387699",
      image: lowc,
    },

    {
      title: "Hackathon",
      type: "Hackathon",
      date: "29 March, 2025",
      description: "24-hour coding marathon to solve real-world problems",
      categories: ["Coding", "Problem Solving"],
      details: {
        venue: "MLRIT",
        time: "9:30 AM - 12:00 PM",
        prize: "To Be Announced",
        teamSize: "2-4 members",
      },
      rulebookLink: "https://drive.google.com/file/d/1_PLHCiWBHkv0EsEHyrqaVp28El1oKYV8/view?usp=sharing",
      registrationLink: "https://unstop.com/hackathons/hackathon-roboweek-30-nit-hamirpur-1387760",
      image: Hackathon,
    },
    // {
    //   title: "Git, GitHub & Version Control",
    //   type: "workshop",
    //   date: "Mar 28, 2025",
    //   description: "Get Ready to learn open-source!",
    //   categories: ["requirements 1", "requirements 2", "requirements 3"],
    //   details: {
    //     venue: "MLRIT",
    //     time: "1:30 PM - 4:00 PM",
    //     prize: "To Be Revealed Soon",
    //     teamSize: "1-4 member",
    //   },
    //   rulebookLink: TradeRuleBook,
    //   registrationLink: "https://community.stockgro.club/form/02c6782e-efef-4acb-a2e2-0c63f1967525",
    //   image: Trade,
    // },
    // {
    //   title: "Competition-1",
    //   type: "competition",
    //   date: "Mar 28, 2025",
    //   description: "To Be Revealed Soon",
    //   categories: ["requirements 1", "requirements 2", "requirements 3"],
    //   details: {
    //     venue: "MLRIT",
    //     time: "10:10 AM - 12:50 PM",
    //     prize: "To Be Revealed Soon",
    //     teamSize: "1-4 members",
    //   },
    //   rulebookLink: "https://drive.google.com/drive/folders/1BxCL5Tadqcz3WvZwQ1zL1KL5UeTfo2ih",
    //   registrationLink: "https://unstop.com/p/pathfinder-roboweek-30-nit-hamirpur-1386628",
    //   image: "To Be Revealed Soon",
    // },
    // {
    //   title: "Competiton-2",
    //   type: "competition",
    //   date: "Mar 28, 2025",
    //   description: "To Be Revealed Soon",
    //   categories: ["requirements 1", "requirements 2", "requirements 3"],
    //   details: {
    //     venue: "MLRIT",
    //     time: "1:30 PM - 4:00 PM",
    //     prize: "To Be Revealed Soon",
    //     teamSize: "1-4 members",
    //   },
    //   rulebookLink: "https://drive.google.com/drive/folders/1_aFeMecD8tPNR3tOXLIyzeLQKYKs17GL",
    //   registrationLink: "https://unstop.com/competitions/bowl-the-bot-roboweek-30-nit-hamirpur-1386663",
    //   image: "To Be Revealed Soon",
    // },
  ];
  
    
  const categories = [
    { id: 'workshop', label: 'Workshops' },
    { id: 'Hackathon', label: 'Hackathons' },
    // { id: 'competition', label: 'Competitions' },
  ];

  const filteredEvents = selectedCategory === 'all'
    ? events
    : events.filter(event => event.type === selectedCategory);

  const handleRegister = (event) => {
    window.open(`${event.registrationLink}`, '_blank')
    // alert(`Successfully registered for ${event.title}`);
  };
const EventImageOrPlaceholder = ({ event }) => {
    // if (event.type === "Hackathon") {
    //   return (
    //     <div className="w-3/4 h-48 mx-auto flex items-center justify-center border-2 border-dashed border-pink-500/50 rounded-xl bg-pink-500/10">
    //       <div className="text-center px-4">
    //         <p className="text-pink-400 text-xl font-bold mb-2"></p>
    //         <p className="text-pink-400 font-semibold">Will be revealed soon</p>
    //       </div>
    //     </div>
    //   );
    // }
    
    return event.image === "To Be Revealed Soon" ? (
      <div className="w-3/4 h-48 mx-auto flex items-center justify-center border-2 border-dashed border-pink-500/50 rounded-xl bg-pink-500/10">
        <div className="text-center px-4">
          <p className="text-pink-400 text-xl font-bold mb-2">To Be Revealed Soon</p>
        </div>
      </div>
    ) : event.image ? (
      <img 
        src={event.image} 
        alt={event.title} 
        className="w-3/4 h-auto object-cover object-top mx-auto"
      />
    ) : null;
  };
  
  return (
    <div className="relative z-[100] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 font-squidFont">
            Events at <span className="text-pink-400">Init-Saga</span>
          </h1>

        </motion.div>

        {/* Category Filter */}
        <div className="z-[1000] flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category.id
                  ? 'bg-pink-500 text-white'
                  : 'bg-pink-500/10 text-pink-400 hover:bg-pink-500/20'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              onClick={() => setSelectedEvent(event)}
              className="backdrop-blur-lg bg-black/20 rounded-xl border border-pink-500/30 overflow-hidden hover:border-pink-500 transition-all duration-300 cursor-pointer p-4"
            >
              <EventImageOrPlaceholder event={event} />
              <div className="p-4">
                <h3 className="text-xl font-bold text-pink-400 mb-2">{event.title}</h3>
                <p className="text-gray-300 mb-4">{event.description}</p>
                <div className="flex justify-between items-center">
                  <div className="text-pink-400">{event.date}</div>
                  <div className="text-pink-400">{event.details.time}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Details Modal */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[500] p-4"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-black/90 border border-pink-500/30 rounded-xl p-6 max-w-[95vw] max-h-[90vh] overflow-y-auto"
              >
                {selectedEvent.image && (
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}

                    className="w-full h-72 object-contain rounded-xl mb-6"

                  />
                )}
                <h2 className="text-2xl font-bold text-pink-400 mb-3">{selectedEvent.title}</h2>
                <div className="space-y-4 text-sm sm:text-base">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-300">
                    <p><span className="text-pink-400">Date:</span> {selectedEvent.date}</p>
                    <p><span className="text-pink-400">Time:</span> {selectedEvent.details.time}</p>
                    <p><span className="text-pink-400">Venue:</span> {selectedEvent.details.venue}</p>
                    {selectedEvent.details.prize && (
                      <p><span className="text-pink-400">Prize:</span> {selectedEvent.details.prize}</p>
                    )}
                  </div>

                  {selectedEvent.details.requirements && (
                    <div className="mt-3">
                      <h3 className="text-lg font-semibold text-pink-400 mb-1">Requirements</h3>
                      <ul className="list-disc pl-4 text-gray-300">
                        {selectedEvent.details.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedEvent.details.rules && (
                    <div className="mt-3">
                      <h3 className="text-lg font-semibold text-pink-400 mb-1">Rules</h3>
                      <ul className="list-disc pl-4 text-gray-300">
                        {selectedEvent.details.rules.map((rule, index) => (
                          <li key={index}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* {selectedEvent.rulebookLink && selectedEvent.type !== 'workshop' && (
                    <div className="mt-3">
                      <a
                        href={selectedEvent.rulebookLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-400 underline"
                      >
                        RuleBook
                      </a>
                    </div>
                  )} */}

                  <div className="flex justify-end gap-3 mt-6">
                    <Button
                      onClick={() => setSelectedEvent(null)}
                      text="Close"
                      textSize="text-base sm:text-lg"
                      iconLink={<i className="ri-close-line"></i>}
                    />
                    {/* <Button
                      onClick={() => handleRegister(selectedEvent)}
                      text="Register"
                      textSize="text-base sm:text-lg"
                      iconLink={<i className="ri-user-add-line"></i>}
                    /> */}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Events;