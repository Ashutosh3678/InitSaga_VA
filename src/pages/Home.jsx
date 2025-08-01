import { motion } from 'framer-motion';
import Button from '../components/Button';
import CountdownTimer from '../components/Timer';
import About from './AboutUs';
import Sponsors from './Sponsors';
import Contact from '../components/contact';
import ChatWindow from '../components/ChatWindow';
import { RiChatSmile2Line } from 'react-icons/ri';
import { useState } from 'react';
import RoboweekLogo from '/assets/1.jpg'; 
import Win from './Winning';
// import Prizes from '../components/Prizes';

const Home = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
 
    const toggleChat = () => {
      setIsChatOpen(!isChatOpen);
    };

    const theme = {
      themeOfEvent: "Rise of the Machines"
    };

    return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <div className="hero">
        <section className='relative w-full lg:min-h-screen min-h-[70vh] flex flex-col justify-center items-center '>
          <img src={RoboweekLogo} alt="" className=' lg:absolute lg:top-[25px] lg:right-[30px] absolute  top-2 p-1 backdrop-blur-sm w-[100px] border border-white/20 rounded-full  lg:scale-100  lg:w-[150px] '/>
          <div className='flex flex-col justify-center items-center space-y-8 gap-205'>
            <h1 className='relative z-[100] text-white/80 font-squidFont lg:text-[8vw] mt-32 lg:mt-20 lg:leading-[8vw] leading-[14vw] text-[14vw] text-center  '>INIT-SAGA</h1>
            <h2 className='font-squidFont text-white hidden lg:block text-2xl lg:text-3xl'>- - - A Two Day Hackathon - - -</h2>
            <h2 className='font-squidFont text-white lg:hidden text-2xl lg:text-3xl'>A Two Day Hackathon</h2>
            <CountdownTimer />
            <div className="mt-5"></div>
            <Button 
              text="Register Now"
              textSize="text-2xl"
              iconLink={<i className="ri-arrow-right-line"></i>}
              onClick={() => window.open('https://lu.ma/5dsj56pr', '_blank')}
              ariaLabel="Register Now button"
            />
          </div>
        </section>
      </div>
      {/* Features Section */}
      <section className="py-12 z-1000">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="relative z-1000 text-3xl font-bold text-center mb-12 text-pink-400 font-squidFont"><span className='text-white'>WHY JOIN</span> INIT-SAGA?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "LEARN & INNOVATE",
                description: "Get hands-on experience with real-world problem solving abilities"
              },
              {
                title: "NETWORK",
                description: "Connect with industry experts and like-minded innovators"
              },
              {
                title: "WIN PRIZES",
                description: "A prize pool of ₹20,000 & many more exciting rewards awaits you! "
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="backdrop-blur-lg bg-black/40 p-6 rounded-xl border border-pink-500 shadow-lg hover:border-pink-400 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-4 text-pink-400 font-squidFont">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <About />  
      {/* Hackathon Domains Section */}
      <section className="pt-0 pb-12 z-1000">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="relative z-1000 text-3xl font-bold text-center mb-12 text-pink-400 font-squidFont">
            <span className='text-white'>Hackathon</span> Domains
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "TRAVEL and TOURISM",
                description: "Innovate solutions to enhance travel experiences and promote sustainable tourism."
              },
              {
                title: "EDUCATION and LEARNING",
                description: "Build tools to revolutionize learning and make education more accessible."
              },
              {
                title: "HEALTHCARE and WELL-BEING",
                description: "Create tech to improve healthcare delivery and support well-being for all."
              },
              {
                title: "AGRICULTURE and FOOD TECH",
                description: "Tackle hunger and climate challenges with tech-driven ideas."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="backdrop-blur-lg bg-black/40 p-6 rounded-xl border border-pink-500 shadow-lg hover:border-pink-400 transition-all duration-300 flex flex-col justify-between h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-4 text-pink-400 font-squidFont">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="relative z-1000 text-5xl font-bold text-center mb-12 text-pink-400 font-squidFont">
            <span className="text-white">EVENT</span> ROADMAP
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-pink-400/50"></div>
            {[
              { event: "Day 1: Hackathon Begins + Workshops", time: "9:20 AM – 4:00 PM" },
              {
                event: "9:20 – 10:10 | Check-In & Seating Arrangement",
                details: [
                  "Domains: Travel & Tourism, Education & Learning, Healthcare & Well-being, Agriculture & Food Tech"
                ]
              },
              {
                event: "10:10 – 12:50 | Hackathon: First Phase",
                details: []
              },
              {
                event: "  Workshops",
                details: [
                  "W1: API & Databases",
                  "W2: Git, No-Code/Low-Code Development",
                  // "Competition-1 (Will be disclosed on the event day)"
                ]
              },
              {
                event: "10:10 – 12:50 |  Workshop-1",
                details: [
                  "W1: API & Databases",
                  // "W2: Git, No-Code/Low-Code Development",
                  // "Competition-1 (Will be disclosed on the event day)"
                ]
              },
              { event: "12:50 – 1:30 | Lunch Break" },
              {
                event: "1:30 – 4:00 | Hackathon: Second Phase",
                details: [
                  "Project development continues.",
                  "Progress monitoring by mentors."
                ]
              },
              {
                event: "1:30 – 4:00 | Workshop-2",
                details: [
                  // "W3: Git, GitHub & Version Control",
                  // "C2: Competition-2 (Will be disclosed on the event day)"
                  "W2: Git, No-Code/Low-Code Development",
                ]
              },
              { event: "Day 2: Hackathon Finalization & Closing Ceremony", time: "9:30 AM – 4:00 PM" },
              {
                event: "9:30 – 12:00 | Hackathon: Final Phase",
                details: [
                  "Final project development & debugging.",
                  "Project deployment."
                ]
              },
              { event: "12:00 – 12:40 | Lunch Break" },
              { event: "12:50 – 2:30 | Jury Evaluation", details: [] },
              { event: "2:30 – 4:00 | Closing Ceremony & Awards" },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center mb-20 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pl-8" : "md:pr-8"}`}>
                  <div className="backdrop-blur-md bg-pink-400/10 p-8 rounded-2xl border border-pink-500 shadow-xl text-left">
                    <p className="text-2xl text-white tracking-wider">
                      <span className="block font-bold text-3xl text-white">{item.event}</span>
                      {item.details ? (
                        <ul className="text-pink-300 mt-4 text-lg space-y-2">
                          {item.details.map((detail, i) => (
                            <li key={i} className="flex items-center gap-2">{detail}</li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-pink-300 text-xl">{item.time}</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="w-2/12 flex justify-center items-center">
                  <div className="w-10 h-10 bg-pink-400 rounded-full border-4 border-black relative z-10 shadow-md" />
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>


        <section className='relative w-full min-h-[10vh] flex flex-col justify-center items-center '>
          <div className='flex flex-col justify-center items-center py-10'>
            <Button 
              text="Register Now"
              textSize="text-2xl"
              iconLink={<i className="ri-arrow-right-line"></i>}
              onClick={() => window.open('https://lu.ma/5dsj56pr', '_blank')}
              ariaLabel="Register Now button"
            />
          </div>
        </section>
    
      {/* <Win /> */}
      {/* <Prizes /> */}
      <Sponsors />
      <Contact />

      {/* Chat Window */}
      <ChatWindow isOpen={isChatOpen} onClose={toggleChat} />
    </div>
  );
};

export default Home;