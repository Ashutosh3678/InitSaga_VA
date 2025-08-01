import { motion } from "framer-motion";
import Button from "../components/Button";

const Faq = () => {
  const faqItems = [
    {
      question: "Who can participate in INIT_SAGA?",
      answer:
        "INIT_SAGA is open to all students. Participants must register using their official student email IDs.",
    },
    {
      question: "Individual participation or team only?",
      answer:
        "You can participate individually or in a team of 3-4 members. If you register as an individual, we will assign you to a team.",
    },
    {
      question: "What are the hackathon domains?",
      answer:
        "The hackathon covers four domains: Travel & Tourism, Education & Learning, Healthcare & Well-being, Agriculture & Food Tech.",
    },


    {
      question: "What is the structure of the event?",
      answer:
        "It's a 2-Day Hackathon, with simultaneous informative workshops & competitions.",
    },
    {
      question: "What tools and technologies can I use?",
      answer:
        "Participants can use any programming languages, frameworks, or tools. AI-generated code is allowed, but you must understand its implementation.",
    },
    {
      question: " Are there any participation prerequisites?",
      answer:
        "No prior experience required, you'll get to know how things are done during workshops.",
    },
    {
      question: "What are the prizes?",
      answer:
        "Prize Pool of ₹20,000 with many more exciting rewards.",
    },
    {
      question: " What is the event duration?",
      answer:
        "Event is during the college hours i.e, from 09:20 AM to 04:00PM",
    },
  ];

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 backdrop-blur-lg bg-black/20 p-6 rounded-3xl border border-pink-500/30"
        >
          <h1 className="relative z-10 text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-blue-300 mb-4 font-squidFont">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about INIT_SAGA
          </p>
        </motion.div> */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="backdrop-blur-lg bg-black/20 rounded-3xl p-5 border border-pink-500/30 mb-12"
        >
          <div className="flex items-center justify-center mb-8">
            <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>
            <h2 className="text-2xl font-bold text-white px-4 font-squidFont">
              FAQs
            </h2>
            <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqItems.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)",
                }}
                className="backdrop-blur-lg bg-black/30 group relative overflow-hidden rounded-xl p-4 border border-pink-500/20 flex flex-col justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h3 className="text-lg font-semibold text-white mb-0 font-squidFont">
                  {faq.question}
                </h3>
                <p className="text-gray-300 text-sm mt-1">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="backdrop-blur-lg bg-black/20 relative overflow-hidden rounded-3xl p-10 border border-pink-500/20"
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="flex flex-col items-center text-center gap-4">
            <h2 className="text-2xl font-bold text-white font-squidFont">
              Still Have Questions?
            </h2>
            <p className="text-md text-gray-300 max-w-2xl">
              Reach out to us for more details about INIT_SAGA.
            </p>

            {/* <a href="/home#contact">
              <Button
                text="Contact Us"
                textSize="text-lg"
                iconLink={<i className="ri-mail-line text-xl"></i>}
              />
            </a> */}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Faq;
