"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

export default function ContactCards() {
  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-16">
      {[{
        icon: "/icons/addresssvg.svg",
        title: "Address",
        desc: "Company Regd. Add",
        text: "B-210, Ground Floor, Veer Complex, Green Field Colony, Faridabad",
        bg: "bg-darkBlue",
      }, {
        icon: "/icons/Phone.svg",
        title: "Phone Number",
        desc: "Enquiry: 9818646026",
        text: "Customer support: 7827124622",
        bg: "bg-blue",
      }, {
        icon: "/icons/emailsvg.svg",
        title: "Email",
        desc: "mahesh.solanki@gmail.com",
        text: "info@itsolutionconsultancy.com",
        bg: "bg-darkBlue md:bg-blue",
      }, {
        icon: "/icons/timingsvg.svg",
        title: "Timings",
        desc: "Monday to Saturday: 9 AM - 6 PM",
        text: "",
        bg: "bg-blue md:bg-darkBlue",
      }].map((card, index) => (
        <motion.div
          key={index}
          custom={index}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          className={`rounded-xl text-white p-6 flex flex-col items-center text-center shadow-lg transform transition-transform duration-300 ease-in-out hover:scale-105 ${card.bg}`}
        >
          <Image src={card.icon} alt={card.title} width={50} height={50} />
          <h2 className="text-2xl font-semibold mt-3">{card.title}</h2>
          <p className="mt-2">{card.desc}</p>
          {card.text && <p className="mt-1">{card.text}</p>}
        </motion.div>
      ))}
    </div>
  );
}
