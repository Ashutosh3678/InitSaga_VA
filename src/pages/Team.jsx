import { motion } from 'framer-motion';
import teamData from '../../public/data/test.json';  

const Team = () => {
  return (
    <div className="min-h-screen py-20 z-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-center mb-16 backdrop-blur-lg bg-black/10 p-8 rounded-2xl border border-pink-500/50"
        >
          <h1 className="text-6xl font-squidFont font-bold text-white mb-4">Our <span className="text-pink-400">Team</span></h1>
          <p className="text-xl text-gray-300">Meet the minds behind Init_Saga</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.1, delay: 0.2 }}
              viewport={{ once: true }}
              className="group h-[400px] [perspective:1000px]"
            >
              <div className="relative h-full w-full backdrop-blur-lg bg-black/10 rounded-2xl overflow-hidden border border-pink-500/50 p-6 flex flex-col items-center justify-center text-center">
                <img
                  src={member.ProfilePicture}
                  alt={member.Name}
                  className="w-full h-3/4 object-contain rounded-2xl p-5 object-center"
                />
                <h3 className="text-lg font-bold text-white mt-4">{member.Name.toUpperCase()}</h3>
                <div className="text-pink-400 font-semibold mb-2">{member.Post.toUpperCase()}</div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
