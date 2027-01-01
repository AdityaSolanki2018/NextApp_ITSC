"use client";

import { motion } from "framer-motion";
import MapComponent from "@/components/MapComponent";

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="mt-20"
    >
      <MapComponent />
    </motion.div>
  );
}
